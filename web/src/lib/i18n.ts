import { zh } from "../i18n/zh";
import { en } from "../i18n/en";

export type Lang = "zh" | "en";

const dicts = { zh, en } as const;
export type Dict = typeof zh;

export function htmlLang(lang: Lang): string {
  return lang === "zh" ? "zh-HK" : "en";
}

export function getAlternateLang(lang: Lang): Lang {
  return lang === "en" ? "zh" : "en";
}

export function useTranslations(lang: Lang): Dict {
  return dicts[lang];
}

export function getStaticPaths() {
  return [{ params: { lang: "zh" } }, { params: { lang: "en" } }];
}