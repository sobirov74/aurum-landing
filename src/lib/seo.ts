import { COMPANY, COMPANY_URL } from "@/constants/company";
import { getLandingContent } from "@/constants/landing";
import { DEFAULT_LOCALE, type Locale } from "@/lib/i18n";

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
      "Custom software development in Uzbekistan: websites, web platforms, admin panels, CRM systems, Telegram bots, mobile apps, and logistics automation.",
    keywords: [
      "Aurum Dev Group",
      "software development company Uzbekistan",
      "custom software development",
      "web development company Uzbekistan",
      "web application development",
      "corporate website development",
      "admin panel development",
      "CRM software development",
      "custom CRM system",
      "business process automation",
      "Telegram bot development",
      "mobile app development",
      "iOS and Android app development",
      "delivery management software",
      "logistics software development",
      "order management system",
      "courier tracking system",
      "API integration services",
      "analytics dashboard development",
      "digital product development",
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
      "Разработка ПО в Узбекистане: сайты, веб-платформы, админ-панели, CRM-системы, Telegram-боты, мобильные приложения и автоматизация логистики.",
    keywords: [
      "Aurum Dev Group",
      "IT компания Узбекистан",
      "разработка ПО на заказ",
      "веб разработка Узбекистан",
      "разработка веб приложений",
      "создание корпоративных сайтов",
      "разработка админ панели",
      "разработка CRM систем",
      "CRM для бизнеса",
      "автоматизация бизнес процессов",
      "разработка Telegram-ботов",
      "разработка мобильных приложений",
      "разработка приложений iOS и Android",
      "система управления доставкой",
      "разработка логистических систем",
      "система управления заказами",
      "система отслеживания курьеров",
      "интеграция API",
      "разработка аналитических дашбордов",
      "разработка цифровых продуктов",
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
      "O'zbekistonda dasturiy ta'minot yaratish: saytlar, veb-platformalar, admin panellar, CRM, Telegram botlar, mobil ilovalar va logistika avtomatizatsiyasi.",
    keywords: [
      "Aurum Dev Group",
      "IT kompaniya O'zbekiston",
      "buyurtma asosida dasturiy ta'minot",
      "O'zbekistonda veb-sayt ishlab chiqish",
      "veb-ilova ishlab chiqish",
      "korporativ sayt yaratish",
      "admin panel yaratish",
      "CRM tizimi ishlab chiqish",
      "biznes uchun CRM",
      "biznes jarayonlarini avtomatlashtirish",
      "Telegram bot yaratish",
      "mobil ilova ishlab chiqish",
      "iOS va Android ilovalar yaratish",
      "yetkazib berishni boshqarish tizimi",
      "logistika dasturi ishlab chiqish",
      "buyurtmalarni boshqarish tizimi",
      "kuryerlarni kuzatish tizimi",
      "API integratsiyasi",
      "analitik dashboard yaratish",
      "raqamli mahsulot ishlab chiqish",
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
  SEO_CONTENT[DEFAULT_LOCALE].description;

export const SITE_TITLE =
  SEO_CONTENT[DEFAULT_LOCALE].title;

export const SITE_KEYWORDS = SEO_CONTENT[DEFAULT_LOCALE].keywords;

export function getSeoContent(locale: Locale) {
  return SEO_CONTENT[locale];
}

export function organizationJsonLd(locale: Locale) {
  const seo = getSeoContent(locale);
  const landing = getLandingContent(locale);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${COMPANY_URL}/#organization`,
    name: COMPANY.name,
    url: COMPANY_URL,
    description: seo.description,
    keywords: seo.keywords.join(", "),
    email: COMPANY.email,
    telephone: COMPANY.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address,
      addressCountry: "UZ",
    },
    areaServed: {
      "@type": "Country",
      name: "Uzbekistan",
    },
    knowsAbout: seo.knowsAbout,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: landing.sections.services.title,
      itemListElement: landing.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          provider: {
            "@id": `${COMPANY_URL}/#organization`,
          },
        },
      })),
    },
  };
}

export function safeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
