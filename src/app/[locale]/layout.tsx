import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COMPANY, COMPANY_URL } from "@/constants/company";
import {
  LANGUAGE_ALTERNATES,
  LOCALES,
  isLocale,
  type Locale,
} from "@/lib/i18n";
import { getSeoContent } from "@/lib/seo";
import "../globals.css";

type LocaleLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  en: "en_US",
  ru: "ru_RU",
  uz: "uz_UZ",
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam;
  const seo = getSeoContent(locale);

  return {
    metadataBase: new URL(COMPANY_URL),
    title: {
      default: seo.title,
      template: `%s | ${COMPANY.name}`,
    },
    description: seo.description,
    keywords: seo.keywords,
    applicationName: COMPANY.name,
    authors: [{ name: COMPANY.name }],
    creator: COMPANY.name,
    publisher: COMPANY.name,
    alternates: {
      canonical: `/${locale}`,
      languages: LANGUAGE_ALTERNATES,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: `/${locale}`,
      siteName: COMPANY.name,
      locale: seo.openGraphLocale,
      alternateLocale: LOCALES.filter((item) => item !== locale).map(
        (item) => OPEN_GRAPH_LOCALES[item],
      ),
      type: "website",
      images: [
        {
          url: "/images/aurum-hero.png",
          width: 1672,
          height: 941,
          alt: seo.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: ["/images/aurum-hero.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale} className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
