# Meshtastic Case 產品網站（web/）

Heltec V4 Meshtastic 戶外機殼嘅產品銷售網站。以 **Astro + Tailwind CSS v4** 建立，結構同設定跟隨 GNS-GEO（geo-gns）個底一模一樣，之後可以直接改內容。

> 已上線：https://meshtastic-case.pages.dev/

## 技術棧

- **Astro 5**（靜態網站生成，`/zh/` 同 `/en/` 雙語路由）
- **Tailwind CSS v4**（`@theme` 設計 token：深藍 accent、navy 色板）
- 字體：**Geist**（Google Fonts）＋中文 fallback
- i18n：`src/i18n/zh.ts` / `src/i18n/en.ts` 字典，`useTranslations()` 讀取
- SEO：sitemap、canonical、hreflang、JSON-LD（Organization / Product / FAQ）

## 資料夾結構

```
web/
  public/            # 靜態檔案（assets 圖片、favicon、_redirects、_headers、robots.txt）
  src/
    i18n/            # 中英文內容字典（改內容主要改呢度）
    lib/             # i18n helper、site 設定
    components/
      layout/        # BaseHead / Header / Footer
      ui/            # Button / Section
      product/       # Hero / Highlights / Features / Specs / Compatibility / Source / Faq / Order
    pages/
      index.astro    # 根路徑 302 -> /zh/
      [lang]/index.astro
      [lang]/404.astro
    styles/globals.css   # Tailwind + 設計 token（同 geo-gns 一樣）
  astro.config.mjs
  package.json
```

## 本地開發

```powershell
cd C:\Users\GNS\meshtastic-case\web
npm install
npm run dev        # http://localhost:4321
npm run build      # 產出 dist/（astro check + astro build）
npm run preview    # 預覽 build 結果
```

## 上線步驟（Cloudflare Pages）

**重要：由單檔 HTML 轉咗做 Astro 之後，Cloudflare Pages 嘅 Build 設定要改：**

1. Cloudflare Pages project `meshtastic-case` → **Settings** → **Builds & deployments**
2. 改設定：
   - **Root directory**：`web`
   - **Framework preset**：`Astro`（或 None）
   - **Build command**：`npm run build`
   - **Build output directory**：`dist`
3. Save，再撳 **Retry deployment** / 等下一次 push 自動部署
4. 以後每次 `git push` 上 `main` 就會自動重新部署

## 換內容（最重要）

所有文字內容都喺 `src/i18n/zh.ts` 同 `src/i18n/en.ts`，改完就係改網站內容：

- 改價錢、方案：`order.plans`
- 改 Etsy 連結：`src/lib/site.ts` 入面 `STORE_URL`（而家係 `#order` placeholder）
- 改聯絡電郵：`src/i18n/*.ts` 同 `Footer.astro` 入面嘅 `hello@example.com`
- 改產品圖：換 `public/assets/` 入面啲 PNG（檔名保持一樣）

## 語言切換

- Header 右上角 繁中 / EN 切換（同 geo-gns 一樣，用 URL 路由 `/zh/`、`/en/`）
- 根路徑 `/` 會 302 到 `/zh/`

## 內容來源

- 產品文案：`product_description.txt`
- 產品圖：`public/assets/`（hero、base、lid、full、fit、cover）
- 產品規格（PROJECT_RULES V3.0）：`../PROJECT_RULES.md`