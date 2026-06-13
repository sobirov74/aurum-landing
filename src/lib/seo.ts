import { COMPANY, COMPANY_URL } from "@/constants/company";
import type { Locale } from "@/lib/i18n";

type SeoContent = {
  title: string;
  description: string;
  keywords: string[];
  openGraphLocale: string;
  imageAlt: string;
  knowsAbout: string[];
};

const SEO_CONTENT: Record<Locale, SeoContent> = {
  en: {
    title: "Aurum Dev Group — Web, CRM, Bot and Mobile App Development",
    description:
      "Aurum Dev Group builds modern websites, admin panels, CRM systems, Telegram bots, and mobile apps for business automation.",
    keywords: [
      "Aurum Dev Group",
      "web development Uzbekistan",
      "CRM development",
      "Telegram bot development",
      "mobile app development",
      "business automation",
    ],
    openGraphLocale: "en_US",
    imageAlt: "Aurum Dev Group digital product interfaces",
    knowsAbout: [
      "web development",
      "mobile application development",
      "CRM development",
      "Telegram bot development",
      "business automation",
    ],
  },
  ru: {
    title:
      "Aurum Dev Group — разработка сайтов, CRM, ботов и мобильных приложений",
    description:
      "Aurum Dev Group разрабатывает современные сайты, админ-панели, CRM-системы, Telegram-боты и мобильные приложения для автоматизации бизнеса.",
    keywords: [
      "Aurum Dev Group",
      "разработка сайтов Узбекистан",
      "разработка CRM",
      "разработка Telegram ботов",
      "разработка мобильных приложений",
      "автоматизация бизнеса",
    ],
    openGraphLocale: "ru_RU",
    imageAlt: "Интерфейсы цифровых продуктов Aurum Dev Group",
    knowsAbout: [
      "разработка сайтов",
      "разработка мобильных приложений",
      "разработка CRM",
      "разработка Telegram ботов",
      "автоматизация бизнеса",
    ],
  },
  uz: {
    title:
      "Aurum Dev Group — veb, CRM, bot va mobil ilova ishlab chiqish",
    description:
      "Aurum Dev Group biznes avtomatlashtirish uchun zamonaviy saytlar, admin panellar, CRM tizimlari, Telegram botlar va mobil ilovalar yaratadi.",
    keywords: [
      "Aurum Dev Group",
      "O'zbekistonda veb sayt ishlab chiqish",
      "CRM ishlab chiqish",
      "Telegram bot ishlab chiqish",
      "mobil ilova ishlab chiqish",
      "biznes avtomatlashtirish",
    ],
    openGraphLocale: "uz_UZ",
    imageAlt: "Aurum Dev Group raqamli mahsulot interfeyslari",
    knowsAbout: [
      "veb sayt ishlab chiqish",
      "mobil ilova ishlab chiqish",
      "CRM ishlab chiqish",
      "Telegram bot ishlab chiqish",
      "biznes avtomatlashtirish",
    ],
  },
};

export const SITE_DESCRIPTION =
  SEO_CONTENT.en.description;

export const SITE_TITLE =
  SEO_CONTENT.en.title;

export const SITE_KEYWORDS = SEO_CONTENT.en.keywords;

export function getSeoContent(locale: Locale) {
  return SEO_CONTENT[locale];
}

export function organizationJsonLd(locale: Locale) {
  const seo = getSeoContent(locale);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    url: COMPANY_URL,
    email: COMPANY.email,
    telephone: COMPANY.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address,
      addressCountry: "UZ",
    },
    knowsAbout: seo.knowsAbout,
  };
}

export function safeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
