# 缪斯导航 · Astro 静态模板

把一份好链接清单变成一个好看的静态网站，免费部署，不用服务器。在线示例和编辑器：[缪斯导航](https://nav.wooddata.cn/s/x-ai)。

## 三步上线
1. 点右上角 **Use this template** 或 **Fork**，得到你自己的仓库。
2. 换成你的内容（两种方式任选）：
   - 在 [缪斯导航](https://nav.wooddata.cn) 里编好并发布，然后运行 `npm run sync -- https://nav.wooddata.cn/s/你的导航`，内容、头像和分享图会一起下载下来
   - 直接改 `src/site.json`，头像放在 `public/icons/`
3. 在 Vercel 或 Cloudflare Pages 导入仓库。框架选 Astro，构建命令 `npm run build`，输出目录 `dist`。

## 本地运行
需要 Node 22.23.4 或更新版本。

    npm install
    npm run dev

## 设置
| 环境变量 | 作用 |
|---|---|
| `SITE_URL` | 你的网址，如 `https://nav.example.com`。用于分享图和规范链接；Vercel 和 Cloudflare Pages 的默认域名会自动识别 |
| `BASE_PATH` | 部署在子目录时填写，如 `/navmuse-astro` |

`src/site.json` 里：`theme` 可选 `clean`（粉刊）、`night`（夜刊）、`paper`（黄页）；给条目加 `"pick": true` 会放大展示；`kind` 可选 `web`、`x`、`telegram`。

静态版没有登录、点赞、投稿和统计，需要这些请用 [完整版](https://github.com/woodti/navmuse)。

## 协议
代码以 [AGPL-3.0](LICENSE) 开源。如果改了代码，请把页脚的“源码”链接换成你自己的仓库。标题字体思源宋体使用 SIL OFL 1.1，见 `public/static/font/LICENSE`。
