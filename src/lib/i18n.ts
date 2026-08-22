export const LOCALES = ["en", "ru", "uz"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ru";

export const LANGUAGE_ALTERNATES = {
  en: "/en",
  ru: "/ru",
  uz: "/uz",
  "x-default": `/${DEFAULT_LOCALE}`,
} as const;

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function assertLocale(value: string): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}
