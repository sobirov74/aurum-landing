import { COMPANY, COMPANY_URL } from "@/constants/company";

export const SITE_DESCRIPTION =
  "Aurum Dev Group builds modern websites, admin panels, CRM systems, Telegram bots, and mobile apps for business automation.";

export const SITE_TITLE =
  "Aurum Dev Group — Web, CRM, Bot and Mobile App Development";

export const SITE_KEYWORDS = [
  "Aurum Dev Group",
  "web development Uzbekistan",
  "CRM development",
  "Telegram bot development",
  "mobile app development",
  "business automation",
];

export function organizationJsonLd() {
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
    knowsAbout: [
      "web development",
      "mobile application development",
      "CRM development",
      "Telegram bot development",
      "business automation",
    ],
  };
}

export function safeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
