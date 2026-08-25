// ─────────────────────────────────────────────────────────
// 全部網站內容都喺呢度改（zh = 繁體中文）
//
// 以下文案係「示範」，完全照住小米產品頁嘅內容結構寫：
//   1. 首屏：一句 slogan，直接講最強賣點
//   2. 每個賣點：短標題（含具體數字）＋ 場景化描述
//   3. 功能：一句話一個，配具體數字
//   4. 參數表：最後先放數字
//
// 換內容時保持同一結構，直接改文字就得（X100 係示範產品名）。
// ─────────────────────────────────────────────────────────

const zh = {
  site: {
    title: "X100",
    homeTitle: "X100 — 輕薄長續航，旗艦級體驗",
    description: "X100 將旗艦級規格收進輕薄機身：長續航、全天候耐用、專業級表現。",
    ogSiteName: "X100",
    ogImage: "/assets/og.svg",
    ogImageAlt: "X100",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterSite: "",
    keywords: "X100, 長續航, 防水, 旗艦, 輕薄",
  },
  nav: {
    features: "賣點",
    specs: "參數",
    buy: "購買",
    faq: "常見問題",
    contact: "聯絡我們",
    langLabel: "EN",
  },
  hero: {
    eyebrow: "X100 系列 · 全新登場",
    headline: "輕薄長續航，旗艦級體驗",
    subtext: "將旗艦級規格收進輕薄機身：長續航、全天候耐用、專業級表現。每個數字，都經得起考驗。",
    price: "HK$ 1,299",
    priceNote: "建議零售價",
    ctaPrimary: "立即購買",
    ctaSecondary: "了解更多",
    imageAlt: "X100 產品主圖",
    imageHint: "產品圖片放呢度（public/assets/）",
    trust: [
      { label: "原廠品質保證" },
      { label: "免費送貨" },
      { label: "7 日無理由退貨" },
    ],
  },
  showcase: {
    eyebrow: "產品賣點",
    headline: "每個細節，都為你諗好",
    subtext: "三個賣點都係「短標題＋具體數字＋使用場景」嘅寫法，照住呢個格式換你嘅內容。",
    items: [
      {
        title: "輕，係一種態度",
        text: "薄至 8.9mm，輕至 179g。單手拎足成日，都唔會覺得重。",
        imageAlt: "輕薄機身賣點圖",
      },
      {
        title: "續航，以星期計",
        text: "內置 5,100mAh 大電池，配合低功耗晶片，正常使用 14 日先充一次電。",
        imageAlt: "長續航賣點圖",
      },
      {
        title: "防護，全天候",
        text: "IP68 防水防塵，落雨、游水、沙塵環境都照用，唔使就住就住。",
        imageAlt: "全天候防護賣點圖",
      },
    ],
  },
  features: {
    eyebrow: "功能",
    headline: "功能一覽",
    subtext: "一句話一個功能，數字要具體，唔好淨係講「好勁」。",
    cards: [
      { icon: "⚡", title: "旗艦晶片", text: "開 app、過片、打機零等待，快過上代 35%。" },
      { icon: "🔋", title: "長續航", text: "一次充電用足兩星期，仲支援 67W 快充。" },
      { icon: "📷", title: "專業鏡頭", text: "1/1.3″ 大底感光元件，夜景細節更出色。" },
      { icon: "🛡️", title: "全天候防護", text: "IP68 防水防塵，落雨都唔使驚。" },
      { icon: "🖥️", title: "高亮度螢幕", text: "3,200 nits 峰值亮度，烈日下都睇得清。" },
      { icon: "🎧", title: "沉浸音效", text: "雙揚聲器＋空間音效，聲場更寬更真。" },
    ],
  },
  specs: {
    eyebrow: "規格",
    headline: "關鍵參數",
    subtext: "前面講完賣點，呢度先放數字——先講故事、後列參數，就係小米嘅做法。",
    rows: [
      { label: "機身", value: "8.9mm 薄 · 179g" },
      { label: "材質", value: "鋁合金框架" },
      { label: "顏色", value: "鈦灰 / 星空黑 / 冰川白" },
      { label: "電池", value: "5,100mAh · 67W 快充" },
      { label: "防水", value: "IP68" },
      { label: "保養", value: "原廠 1 年保養" },
    ],
  },
  buy: {
    eyebrow: "購買",
    headline: "準備好擁有未？",
    subtext: "揀好版本，直接落單。",
    price: "HK$ 1,299",
    priceNote: "含稅 · 免運費",
    optionsLabel: "選擇版本",
    options: ["標準版", "Pro 版", "旗艦版"],
    ctaPrimary: "立即購買",
    ctaSecondary: "加入購物車",
  },
  faq: {
    eyebrow: "常見問題",
    headline: "常見問題",
    items: [
      { q: "幾時發貨？", a: "現貨即日發，預計 1–3 個工作天送達。" },
      { q: "支唔支援退貨？", a: "支援，7 日內無理由退貨，包裝完整即可。" },
      { q: "有冇保養？", a: "原廠 1 年保養，電池等耗材另計。" },
    ],
  },
  contact: {
    eyebrow: "聯絡我們",
    headline: "有問題想問？",
    subtext: "話俾我哋知你需要啲咩，我哋會盡快回覆。",
    ctaPrimary: "電郵聯絡",
    ctaGhost: "次要按鈕",
    email: "hello@example.com",
  },
  footer: {
    copyright: "© {year} X100。版權所有。",
    tagline: "輕薄長續航，旗艦級體驗。",
  },
  notFound: {
    title: "找不到頁面",
    message: "抱歉，你要搵嘅頁面唔存在。",
    backHome: "返回首頁",
  },
};

export { zh };