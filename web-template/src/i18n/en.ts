const en = {
  site: {
    title: "YourBrand",
    homeTitle: "YourBrand — Big headline here",
    description: "One-line description of your product or service for search engines.",
    ogSiteName: "YourBrand",
    ogImage: "/assets/og.svg",
    ogImageAlt: "YourBrand",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    twitterSite: "",
    keywords: "your, keywords, here",
  },
  nav: {
    features: "Features",
    faq: "FAQ",
    contact: "Contact",
    langLabel: "中文",
  },
  hero: {
    eyebrow: "Eyebrow · Category",
    headline: "Big headline goes here",
    subtext: "Supporting paragraph that explains the value proposition in one or two sentences.",
    cta: "Get started",
    secondaryCta: "Learn more",
    stats: [
      { value: "01", label: "Stat label" },
      { value: "02", label: "Stat label" },
      { value: "03", label: "Stat label" },
    ],
  },
  highlights: {
    eyebrow: "Why us",
    headline: "Section headline",
    subtext: "Short supporting text for this section.",
    cards: [
      { icon: "⭐", title: "Highlight 1", text: "Describe the first highlight in one or two lines." },
      { icon: "⭐", title: "Highlight 2", text: "Describe the second highlight in one or two lines." },
      { icon: "⭐", title: "Highlight 3", text: "Describe the third highlight in one or two lines." },
    ],
  },
  features: {
    eyebrow: "Features",
    headline: "Everything you need",
    subtext: "Short introduction to the feature grid below.",
    cards: [
      { icon: "🚀", title: "Feature A", text: "Explain what this feature does." },
      { icon: "🎯", title: "Feature B", text: "Explain what this feature does." },
      { icon: "🛡️", title: "Feature C", text: "Explain what this feature does." },
      { icon: "⚡", title: "Feature D", text: "Explain what this feature does." },
      { icon: "🔧", title: "Feature E", text: "Explain what this feature does." },
      { icon: "🌍", title: "Feature F", text: "Explain what this feature does." },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    headline: "Frequently asked questions",
    items: [
      { q: "Question one?", a: "Answer one. Keep it concise and helpful." },
      { q: "Question two?", a: "Answer two. Keep it concise and helpful." },
      { q: "Question three?", a: "Answer three. Keep it concise and helpful." },
    ],
  },
  contact: {
    eyebrow: "Contact",
    headline: "Ready to start?",
    subtext: "Tell us what you need and we will get back to you.",
    ctaPrimary: "Email us",
    ctaGhost: "Secondary action",
    email: "hello@example.com",
  },
  footer: {
    copyright: "© {year} YourBrand. All rights reserved.",
    tagline: "One-line brand tagline.",
  },
  notFound: {
    title: "Page not found",
    message: "Sorry, the page you are looking for does not exist.",
    backHome: "Back to home",
  },
};

export { en };
export type Translations = typeof en;