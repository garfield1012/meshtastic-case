import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://meshtastic-case.pages.dev",
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "zh",
        locales: { zh: "zh-HK", en: "en" },
      },
      // Exclude the root language-redirect page (302) and the 404 pages.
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