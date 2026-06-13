import type { MetadataRoute } from "next";
import { COMPANY_URL } from "@/constants/company";
import { LOCALES } from "@/lib/i18n";

const LANGUAGE_ALTERNATES = {
  en: `${COMPANY_URL}/en`,
  ru: `${COMPANY_URL}/ru`,
  uz: `${COMPANY_URL}/uz`,
  "x-default": `${COMPANY_URL}/en`,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: `${COMPANY_URL}/${locale}`,
    lastModified: new Date("2026-06-11"),
    changeFrequency: "monthly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages: LANGUAGE_ALTERNATES,
    },
  }));
}
