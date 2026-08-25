# Astro Starter — 可複製嘅網站框架（同 GNS-GEO 同底）

一個乾淨、可直接複製嘅 **Astro 5 + Tailwind CSS v4** 雙語網站框架，設計系統同 GNS-GEO（geo-gns）一模一樣：深藍商業風、Geist 字體、navy hero、雙語路由 `/zh/` `/en/`、SEO 齊全。

> 實作參考：`../web/` 就係用呢個框架做嘅 Meshtastic Case 產品網站。

## 點樣複製去新專案

1. **成個資料夾複製**：將 `web-template/` 複製去你新專案位置，例如：
   ```powershell
   Copy-Item -Recurse web-template C:\你的專案\web
   ```
2. **改網址**：`astro.config.mjs` 頂部 `SITE_URL`（例如 `https://your-project.pages.dev`）；`public/robots.txt` 個 sitemap 網址都記得改。
3. **改內容（最重要）**：全部文字喺 `src/i18n/zh.ts` 同 `src/i18n/en.ts`。`site` 改品牌名／SEO 描述；`hero` 改標題；`highlights`/`features` 改賣點；`faq` 改常見問題；`contact` 改聯絡資料。
4. **改連結**：`src/lib/site.ts` 嘅 `APP_URL` / `STORE_URL`；`src/i18n/*.ts` 入面 `contact.email`。
5. **換圖**：`public/assets/` 放你嘅圖（OG 圖 `og.svg` 記得換成正式 1200×630 圖）。
6. **安裝 + 本地睇**：
   ```powershell
   cd C:\你的專案\web
   npm install
   npm run dev
   ```
7. **上線（Cloudflare Pages）**：
   - push 上 GitHub
   - Cloudflare Pages → Create → Import from Git → 揀 repo
   - Build 設定：
     - **Root directory**：`web`
     - **Build command**：`npm run build`
     - **Build output directory**：`dist`
   - Deploy，之後每次 push 自動更新

## 框架結構

```
web/
  astro.config.mjs        # site 網址、i18n、sitemap（改網址就係呢度）
  src/
    i18n/zh.ts, en.ts     # 全部網站內容（改內容主要係呢度）
    lib/i18n.ts           # 語言 helper（zh / en）
    lib/site.ts           # 連結／下單 URL
    components/
      layout/             # BaseHead（SEO head）/ Header / Footer
      ui/                 # Button / Section
      sections/           # Hero / Highlights / Features / Faq / Contact
    pages/
      index.astro         # / -> /zh/ 302
      [lang]/index.astro  # 主頁（雙語）
      [lang]/404.astro
    styles/globals.css    # Tailwind + 設計 token（深藍 accent / navy）
  public/
    assets/               # 圖片（og.svg 係 placeholder）
    favicon/              # favicon.svg（換成你品牌）
    _redirects / _headers / robots.txt
  package.json / tsconfig.json / .gitignore
```

## 加減 section

- 想加新區塊：喺 `src/components/sections/` 加一個 `.astro` 元件 → 喺 `src/pages/[lang]/index.astro` import 同放入 `<main>` → 內容加落 `src/i18n/*.ts`。
- 想加語言（例如簡體）：`src/lib/i18n.ts` 加 `"zh-cn"`、新增 `src/i18n/zh-cn.ts`、`astro.config.mjs` 加 locale，照 geo-gns 做法。

## 設計系統（同 geo-gns 一樣）

- 主色：`#1e40af`（accent）、`#1e3a8a`（dark）、`#3b82f6`（light）
- Navy：`#1a3a80` / `#14306b` / `#0f2557`
- 字體：Geist（Google Fonts）
- 深藍漸變 hero + 網格紋理 + 光暈、深藍 footer、藍色漸變按鈕