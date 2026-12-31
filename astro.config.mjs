import { defineConfig } from "astro/config";

// Vercel and Cloudflare Pages tell the build its own address; set SITE_URL for your own domain.
const e = process.env;
const site = e.SITE_URL || (e.VERCEL_PROJECT_PRODUCTION_URL && "https://" + e.VERCEL_PROJECT_PRODUCTION_URL) || e.CF_PAGES_URL || undefined;

export default defineConfig({ site, base: e.BASE_PATH || "/" });
