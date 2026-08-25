# Meshtastic Case 產品網站（web/）

呢個資料夾係 **Heltec V4 Meshtastic 戶外機殼** 嘅產品銷售頁，單檔靜態 HTML，內建中英文切換。

## 本地預覽

直接雙擊 `index.html` 用瀏覽器開就得，或者：

```powershell
cd C:\Users\GNS\meshtastic-case\web
start index.html
```

## 上線步驟（Cloudflare Pages，免費）

1. 將呢個 repo push 上 GitHub（private 都得）
2. 開 [Cloudflare Pages](https://dash.cloudflare.com) → **Workers & Pages** → **Create** → **Pages** → **Import from Git**
3. 連接 GitHub，揀 `meshtastic-case` 呢個 repo
4. Build 設定：
   - **Framework preset**：None
   - **Build command**：留空
   - **Build output directory**：`web`
5. 撳 **Save and Deploy**
6. 以後每次 `git push` 上 `main` 就會自動重新部署

部署完會得到一個 `https://<project>.pages.dev` 網址，之後可以喺 Cloudflare 加自己 domain。

## 上線前要改嘅嘢（而家係 placeholder）

喺 `web/index.html` 入面搜尋 `TODO` 同 `YOUR-STORE-URL`：

| 位置 | 而家 | 要改成 |
| --- | --- | --- |
| `og:image`、JSON-LD `offers.url` | `https://YOUR-STORE-URL/...` | 正式網址（如 `https://<project>.pages.dev/`） |
| JSON-LD `offers.price` | `29.90` USD | 實際售價 |
| 訂購按鈕（Etsy） | `#order` | Etsy / eBay listing 網址 |
| 聯絡電郵 | `hello@example.com` | 真實 email |

## 語言切換

- 頁面右上角按鈕切換 中文 / EN
- 支援 `?lang=zh` 同 `?lang=en` 網址參數（方便分享特定語言版本）
- 預設跟瀏覽器語言（zh 開頭 → 中文，否則英文）
- 選擇會記喺 localStorage

## 內容來源

- 產品文案：`product_description.txt`
- 產品圖：`assets/`（hero、base、lid、full、fit、cover）
- 產品規格（PROJECT_RULES V3.0）：`../PROJECT_RULES.md`
