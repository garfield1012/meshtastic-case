# Meshtastic Case 專案規格總綱 (V2.0)

## 1. 硬體規格與組件配置 (Hardware Specs)
- **主板型號**: Heltec V4 (帶 0.96 吋 OLED 螢幕，微處理器升級版)
- **電池支援**: 18650 鋰電池 holder (標準雙線接頭)
- **天線介面**: SMA 轉接頭 (外殼天線開孔外徑需為 6.5mm)
- **電源/傳輸**: Type-C 介面 (開孔尺寸預留 11mm x 6mm 避空)
- **開關與按鈕**: 預留 Reset / User 按鈕按壓柱開孔 (直徑 3.5mm)
- **固定件規格**: M3 熱熔螺母柱 (內部預留孔徑 4.2mm x 深 5mm) + M3 螺絲 (長度 8mm)

## 2. 3D 外殼設計原則 (OpenSCAD Rules)
- **開發工具**: 必須採用 OpenSCAD 參數化代碼格式 (.scad)
- **結構參數**:
  - 外殼基本壁厚：**2.4mm**
  - 內部組件間隙 (Tolerance)：預留 **0.3mm** 容差，確保列印後順利組裝
  - 散熱設計：底座與側邊預留 **1.5mm 條狀散熱網孔**
- **檔案規範**:
  - 3D 腳本檔案存於 `cad/` 資料夾
  - 主檔案命名為 `cad/case_v4_base.scad`

## 3. 網頁推廣與 GEO 搜尋優化 (Web & GEO Rules)
- **HTML 結構**: 採用語義化 HTML5，遵循 BLUF (答案先行) 結構
- **結構化數據**: 必須包含 JSON-LD Schema (Product 產品類型與 FAQPage 說明)
- **GEO 優化**: 針對 AI 搜尋引擎（Perplexity, ChatGPT, Claude）優化，文字重點清晰、排版結構明確
- **檔案規範**: 網頁原始碼存於 `web/` 資料夾