# Astro Starter — 可複製嘅產品網站框架（Brutalist 風格）

一個乾淨、可直接複製嘅 **Astro 5 + Tailwind CSS v4** 雙語產品網站框架。**Brutalist（粗獷風）設計**：純黑＋純白＋酸性黃、粗邊框、硬陰影、等寬字體（Space Grotesk + IBM Plex Mono）、全大寫標題。雙語路由 `/zh/` `/en/`、SEO 齊全。

> 實作參考：`../web/` 就係用呢個框架做嘅 Meshtastic Case 產品網站。
> 注意：`src/i18n/*.ts` 入面嘅 X100 內容係**示範文案**（照住產品頁內容結構寫），直接換成你嘅產品資料就得。

## 頁面流程（由上面落）

```
Hero      →  黑色首屏 + slogan + 價格 + 立即購買 + 產品主圖
Showcase  →  3 個大圖賣點（01/02/03，圖文交替）
Features  →  功能 6 卡（黃底）
Specs     →  關鍵參數表
Buy       →  價格 + 版本選擇 + 立即購買／加入購物車（黃色大卡）
FAQ       →  常見問題（黃底）
Contact   →  聯絡 CTA
```

## 產品文案結構（重點）

產品頁嘅內容靠**結構**，照住呢 4 層寫：

1. **首屏 = 一句 slogan**：直接講最強賣點。
   - 例：`輕薄長續航，旗艦級體驗`
2. **每個賣點 = 短標題（含具體數字）＋ 場景化描述**：數字要具體，描述講「你用緊嗰陣點樣」。
   - 例：標題 `續航，以星期計`；描述 `內置 5,100mAh 大電池，正常使用 14 日先充一次電。`
3. **功能 = 一句話一個**，配具體數字。
   - 例：`3,200 nits 峰值亮度，烈日下都睇得清`
4. **參數表放最後**：先講故事，後列數字。

寫法規則：
- 用「你」去講使用場景，唔好用「我們」
- 所有「強、快、靚」都要配一個數字先有效
- 每個賣點只講一件事，唔好一齊塞晒

## 點樣複製去新專案

1. **成個資料夾複製**：將 `web-template/` 複製去你新專案位置，例如：
   ```powershell
   Copy-Item -Recurse web-template C:\你的專案\web
   ```
2. **改網址**：`astro.config.mjs` 頂部 `SITE_URL`（例如 `https://your-project.pages.dev`）；`public/robots.txt` 個 sitemap 網址都記得改。
3. **改內容（最重要）**：全部文字喺 `src/i18n/zh.ts` 同 `src/i18n/en.ts`（X100 只係示範，全部換成你嘅產品）：
   - `site` → 品牌名／SEO 描述
   - `hero` → slogan、價格、兩粒 CTA、信任標籤
   - `showcase` → 3 個賣點（標題＋數字＋場景）
   - `features` → 功能一句話
   - `specs` → 參數表數字
   - `buy` → 價格、版本選擇
   - `faq` / `contact` → 常見問題、聯絡資料
4. **改連結**：`src/lib/site.ts` 嘅 `APP_URL` / `STORE_URL`（立即購買／加入購物車會去 `STORE_URL`）；`src/i18n/*.ts` 入面 `contact.email`。
5. **換圖**：
   - 而家已有示範圖：`public/assets/hero.svg`（首屏）、`showcase-1.svg` 至 `showcase-3.svg`（三個賣點）。放你自己產品相入 `public/assets/`，然後喺 `Hero.astro` / `Showcase.astro` 改 `<img src>` 就得。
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
    styles/globals.css    # Tailwind + 設計 token（黑 / 白 / 酸性黃）
  public/
    assets/               # 圖片（hero.svg + showcase-1..3.svg + og.svg）
    favicon/              # favicon.svg
    _redirects / _headers / robots.txt
  package.json / tsconfig.json / .gitignore
```

## 加減 section

- 想加新區塊：喺 `src/components/sections/` 加一個 `.astro` 元件 → 喺 `src/pages/[lang]/index.astro` import 同放入 `<main>` → 內容加落 `src/i18n/*.ts`。
- 想移除 section：喺 `index.astro` 刪 import + 唔放落 `<main>` 就得。
- 想加語言（例如簡體）：`src/lib/i18n.ts` 加 `"zh-cn"`、新增 `src/i18n/zh-cn.ts`、`astro.config.mjs` 加 locale，照 geo-gns 做法。

## 設計系統（Brutalist）

- 主色：純黑 `#000000`（ink）、純白 `#ffffff`（paper）、酸性黃 `#ffe600`（accent）
- 字體：Space Grotesk（全大寫標題）＋ IBM Plex Mono（label／按鈕）
- 特色：粗邊框（2–4px）、硬陰影（無模糊 offset shadow）、方角、黃色 section 背景
- 想改色：`src/styles/globals.css` 頂部 `@theme` 改 `--color-*` 就得