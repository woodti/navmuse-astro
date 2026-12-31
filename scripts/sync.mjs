// Copies a public NavMuse directory into this project:
//   npm run sync -- https://nav.wooddata.cn/s/x-ai
import { mkdir, rm, writeFile } from "node:fs/promises";

const from = process.argv[2]?.replace(/\/+$/, "");
if (!/^https?:\/\/[^/]+\/s\/[a-z0-9-]+$/.test(from ?? "")) {
  console.error("用法：npm run sync -- https://nav.wooddata.cn/s/导航名");
  process.exit(1);
}
const get = async (u) => {
  const r = await fetch(u, { signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`${u} 返回 ${r.status}`);
  return r;
};
const exts = { "image/png": "png", "image/jpeg": "jpg", "image/gif": "gif", "image/webp": "webp", "image/x-icon": "ico" };
const root = new URL("..", import.meta.url), icons = new URL("public/icons/", root);
const site = await (await get(from + "/export.json")).json();
if (!Array.isArray(site.groups)) throw new Error("这不是缪斯导航的数据");

const items = site.groups.flatMap((g) => g.items), files = new Map();
let next = 0, failed = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (next < items.length) {
    const it = items[next++], id = /\/icon\/([0-9a-f]{8,64})$/.exec(it.icon ?? "")?.[1];
    delete it.icon;
    if (!id) continue;
    try {
      const r = await get(new URL("/icon/" + id, from)), ext = exts[r.headers.get("content-type")];
      if (!ext) throw new Error("不支持的图片类型");
      files.set(`${id}.${ext}`, Buffer.from(await r.arrayBuffer()));
      it.icon = `${id}.${ext}`;
    } catch { failed++; }
  }
}));
const cover = await get(from + "/cover.png").then((r) => r.arrayBuffer(), () => null);

// Write only after everything arrived, so a failed sync leaves the old copy alone.
await rm(icons, { recursive: true, force: true });
await mkdir(icons, { recursive: true });
for (const [name, data] of files) await writeFile(new URL(name, icons), data);
if (cover) await writeFile(new URL("public/cover.png", root), Buffer.from(cover));
await writeFile(new URL("src/site.json", root), JSON.stringify(site, null, 2) + "\n");
console.log(`已同步「${site.title}」：${items.length} 条，${files.size} 个图标${failed ? `，${failed} 个图标没下载到` : ""}`);
