// ─────────────────────────────────────────────────────────
// All website content lives here (en = English)
//
// This copy is a DEMO that follows Xiaomi's product-page
// content structure:
//   1. Hero: one slogan stating the strongest selling point
//   2. Each highlight: short headline (with real numbers) +
//      scene-based description (what it feels like to use it)
//   3. Features: one line each, with concrete numbers
//   4. Specs: numbers go at the end, not the beginning
//
// Keep the same structure and just swap in your product
// (X100 is a demo product name).
// ─────────────────────────────────────────────────────────

const en = {
  site: {
    title: "X100",
    homeTitle: "X100 — Light. Long-lasting. Flagship.",
    description: "X100 packs flagship specs into a slim body: long battery life, all-weather durability, professional performance.",
    ogSiteName: "X100",
    ogImage: "/assets/og.svg",
    ogImageAlt: "X100",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterSite: "",
    keywords: "X100, long battery, waterproof, flagship, slim",
  },
  nav: {
    features: "Features",
    specs: "Specs",
    buy: "Buy",
    faq: "FAQ",
    contact: "Contact",
    langLabel: "中文",
  },
  hero: {
    eyebrow: "X100 Series · New",
    headline: "Light and long-lasting. Flagship in every way.",
    subtext: "Flagship specs in a slim body — long battery life, all-weather durability, and numbers that hold up.",
    price: "HK$ 1,299",
    priceNote: "Suggested retail price",
    ctaPrimary: "Buy now",
    ctaSecondary: "Learn more",
    imageAlt: "X100 hero image",
    imageHint: "Put your product photo here (public/assets/)",
    trust: [
      { label: "Genuine quality" },
      { label: "Free shipping" },
      { label: "7-day returns" },
    ],
  },
  showcase: {
    eyebrow: "Highlights",
    headline: "Every detail, thoughtfully designed",
    subtext: "Each highlight follows the same pattern: short headline, concrete numbers, and a use scenario.",
    items: [
      {
        title: "Lightness, as an attitude",
        text: "Just 8.9mm thin and 179g light. Hold it all day without even noticing.",
        imageAlt: "Slim design highlight",
      },
      {
        title: "Battery life, counted in weeks",
        text: "A 5,100mAh battery with a low-power chip lasts 14 days on a single charge.",
        imageAlt: "Long battery highlight",
      },
      {
        title: "Protection, all day long",
        text: "IP68 water and dust resistant — rain, swimming or sand, no worries.",
        imageAlt: "All-weather protection highlight",
      },
    ],
  },
  features: {
    eyebrow: "Features",
    headline: "Everything you need",
    subtext: "One line per feature, with numbers instead of vague claims.",
    cards: [
      { icon: "⚡", title: "Flagship chip", text: "Open apps, stream and game with zero waiting — 35% faster than the last gen." },
      { icon: "🔋", title: "Long battery", text: "Two weeks on a single charge, with 67W fast charging." },
      { icon: "📷", title: "Pro camera", text: "A 1/1.3\" large sensor for richer low-light detail." },
      { icon: "🛡️", title: "All-weather", text: "IP68 water and dust resistance, rain or shine." },
      { icon: "🖥️", title: "Bright display", text: "3,200 nits peak brightness, readable in direct sunlight." },
      { icon: "🎧", title: "Immersive audio", text: "Dual speakers with spatial audio for a wider, truer soundstage." },
    ],
  },
  specs: {
    eyebrow: "Specs",
    headline: "Key specifications",
    subtext: "Story first, numbers last — that is the Xiaomi way.",
    rows: [
      { label: "Body", value: "8.9mm thin · 179g" },
      { label: "Material", value: "Aluminium frame" },
      { label: "Colour", value: "Titanium Grey / Midnight Black / Glacier White" },
      { label: "Battery", value: "5,100mAh · 67W fast charge" },
      { label: "Water resistance", value: "IP68" },
      { label: "Warranty", value: "1-year manufacturer warranty" },
    ],
  },
  buy: {
    eyebrow: "Buy",
    headline: "Ready to make it yours?",
    subtext: "Pick your variant and order now.",
    price: "HK$ 1,299",
    priceNote: "Tax included · Free shipping",
    optionsLabel: "Choose a variant",
    options: ["Standard", "Pro", "Flagship"],
    ctaPrimary: "Buy now",
    ctaSecondary: "Add to cart",
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Frequently asked questions",
    items: [
      { q: "When will it ship?", a: "In stock and ships same day; delivery in 1–3 working days." },
      { q: "Can I return it?", a: "Yes — 7-day no-questions-asked returns if the packaging is intact." },
      { q: "Is there a warranty?", a: "1-year manufacturer warranty; consumables such as the battery excluded." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    headline: "Have a question?",
    subtext: "Tell us what you need and we will get back to you.",
    ctaPrimary: "Email us",
    ctaGhost: "Secondary action",
    email: "hello@example.com",
  },
  footer: {
    copyright: "© {year} X100. All rights reserved.",
    tagline: "Light. Long-lasting. Flagship.",
  },
  notFound: {
    title: "Page not found",
    message: "Sorry, the page you are looking for does not exist.",
    backHome: "Back to home",
  },
};

export { en };
export type Translations = typeof en;