# Astro Starter — 可複製嘅產品網站框架（小米式產品介紹流程）

一個乾淨、可直接複製嘅 **Astro 5 + Tailwind CSS v4** 雙語產品網站框架。底層同 GNS-GEO（geo-gns）一樣：深藍商業風、Geist 字體、navy hero、雙語路由 `/zh/` `/en/`、SEO 齊全；頁面流程參考 **小米商城產品頁**：大圖首屏 + 價格 + 賣點圖文 + 參數表 + 購買區。

> 實作參考：`../web/` 就係用呢個框架做嘅 Meshtastic Case 產品網站（未加小米式 section 前嘅版本）。

## 頁面流程（由上面落）

```
Hero      →  產品大標題 + 價格 + 立即購買 + 產品主圖
Showcase  →  3 張大圖賣點（圖文交替）
Features  →  功能 6 卡
Specs     →  關鍵參數表
Buy       →  價格 + 版本選擇 + 立即購買／加入購物車
FAQ       →  常見問題
Contact   →  電郵聯絡 CTA
```

## 點樣複製去新專案

1. **成個資料夾複製**：將 `web-template/` 複製去你新專案位置，例如：
   ```powershell
   Copy-Item -Recurse web-template C:\你的專案\web
   ```
2. **改網址**：`astro.config.mjs` 頂部 `SITE_URL`（例如 `https://your-project.pages.dev`）；`public/robots.txt` 個 sitemap 網址都記得改。
3. **改內容（最重要）**：全部文字喺 `src/i18n/zh.ts` 同 `src/i18n/en.ts`：
   - `site` → 品牌名／SEO 描述
   - `hero` → 大標題、價格、兩粒 CTA、信任標籤
   - `showcase` → 3 個大圖賣點
   - `features` → 功能 6 卡
   - `specs` → 參數表數字
   - `buy` → 價格、版本選擇、購買按鈕
   - `faq` / `contact` → 常見問題、聯絡資料
4. **改連結**：`src/lib/site.ts` 嘅 `APP_URL` / `STORE_URL`（立即購買／加入購物車會去 `STORE_URL`）；`src/i18n/*.ts` 入面 `contact.email`。
5. **換圖**：
   - Hero 主圖 + Showcase 3 張大圖：圖片放入 `public/assets/`，然後喺對應 section 個 `.astro` 入面將 placeholder `<div>` 換成 `<img src="/assets/你嘅圖.png" alt="..." />`
   - OG 圖 `public/assets/og.svg` 換成正式 1200×630 圖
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
      sections/           # Hero / Showcase / Features / Specs / Buy / Faq / Contact
    pages/
      index.astro         # / -> /zh/ 302
      [lang]/index.astro  # 主頁（雙語）
      [lang]/404.astro
    styles/globals.css    # Tailwind + 設計 token（深藍 accent / navy / 小米橙）
  public/
    assets/               # 圖片（og.svg 係 placeholder）
    favicon/              # favicon.svg（換成你品牌）
    _redirects / _headers / robots.txt
  package.json / tsconfig.json / .gitignore
```

## 加減 section

- 想加新區塊：喺 `src/components/sections/` 加一個 `.astro` 元件 → 喺 `src/pages/[lang]/index.astro` import 同放入 `<main>` → 內容加落 `src/i18n/*.ts`。
- 想移除 section：喺 `index.astro` 刪 import + 唔放落 `<main>` 就得。
- 想加語言（例如簡體）：`src/lib/i18n.ts` 加 `"zh-cn"`、新增 `src/i18n/zh-cn.ts`、`astro.config.mjs` 加 locale，照 geo-gns 做法。

## 設計系統

- 主色：`#1e40af`（accent）、`#1e3a8a`（dark）、`#3b82f6`（light）
- 小米橙（購買 CTA）：`--color-brand-orange: #ff6700`（喺 `src/styles/globals.css`，唔鍾意可以改返藍色）
- Navy：`#1a3a80` / `#14306b` / `#0f2557`
- 字體：Geist（Google Fonts）
- 深藍漸變 hero + 網格紋理 + 光暈、深藍 footer、藍色漸變按鈕