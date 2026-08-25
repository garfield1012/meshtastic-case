import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// ── 第一步：將下面網址改成你嘅正式網址（例如 https://your-project.pages.dev）──
const SITE_URL = "https://YOUR-PROJECT.pages.dev";

export default defineConfig({
  site: SITE_URL,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "zh",
        locales: { zh: "zh-HK", en: "en" },
      },
      filter: (page) => {
        if (page.includes("/404/")) return false;
        try {
          return new URL(page).pathname !== "/";
        } catch {
          return false;
        }
      },
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        if (pathname.endsWith("/")) {
          return { ...item, changefreq: "weekly", priority: 0.9, lastmod: item.lastmod ?? new Date().toISOString() };
        }
        return item;
      },
    }),
  ],
  i18n: {
    defaultLocale: "zh",
    locales: ["zh", "en"],
    routing: { prefixDefaultLocale: true },
  },
  server: {
    host: true,
  },
  vite: { plugins: [tailwindcss()] },
});