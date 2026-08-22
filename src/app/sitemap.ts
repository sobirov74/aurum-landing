import type { MetadataRoute } from "next";
import { COMPANY_URL } from "@/constants/company";
import { DEFAULT_LOCALE, LOCALES } from "@/lib/i18n";

const LANGUAGE_ALTERNATES = {
  en: `${COMPANY_URL}/en`,
  ru: `${COMPANY_URL}/ru`,
  uz: `${COMPANY_URL}/uz`,
  "x-default": `${COMPANY_URL}/${DEFAULT_LOCALE}`,
};

const SUPPORT_LANGUAGE_ALTERNATES = {
  en: `${COMPANY_URL}/en/support`,
  ru: `${COMPANY_URL}/ru/support`,
  uz: `${COMPANY_URL}/uz/support`,
  "x-default": `${COMPANY_URL}/${DEFAULT_LOCALE}/support`,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const homePages = LOCALES.map((locale) => ({
    url: `${COMPANY_URL}/${locale}`,
    lastModified: new Date("2026-06-11"),
    changeFrequency: "monthly" as const,
    priority: locale === DEFAULT_LOCALE ? 1 : 0.9,
    alternates: {
      languages: LANGUAGE_ALTERNATES,
    },
  }));

  const supportPages = LOCALES.map((locale) => ({
    url: `${COMPANY_URL}/${locale}/support`,
    lastModified: new Date("2026-07-04"),
    changeFrequency: "monthly" as const,
    priority: locale === DEFAULT_LOCALE ? 0.8 : 0.7,
    alternates: {
      languages: SUPPORT_LANGUAGE_ALTERNATES,
    },
  }));

  return [...homePages, ...supportPages];
}
