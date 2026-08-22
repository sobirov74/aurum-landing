import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/button";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { COMPANY, COMPANY_URL } from "@/constants/company";
import { getLandingContent } from "@/constants/landing";
import { getSupportContent } from "@/constants/support";
import { emailHref, phoneHref } from "@/lib/contact";
import {
  DEFAULT_LOCALE,
  isLocale,
  LOCALES,
  type Locale,
} from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { safeJsonLd } from "@/lib/seo";

type SupportPageProps = {
  params: Promise<{ locale: string }>;
};

function supportLanguageAlternates() {
  return Object.fromEntries(
    LOCALES.map((locale) => [locale, `/${locale}/support`]),
  ) as Record<Locale, string>;
}

export async function generateMetadata({
  params,
}: SupportPageProps): Promise<Metadata> {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const content = getSupportContent(localeParam);

  return {
    title: content.metadata.title,
    description: content.metadata.description,
    alternates: {
      canonical: `/${localeParam}/support`,
      languages: {
        ...supportLanguageAlternates(),
        "x-default": `/${DEFAULT_LOCALE}/support`,
      },
    },
    openGraph: {
      title: `${content.metadata.title} | ${COMPANY.name}`,
      description: content.metadata.description,
      url: `/${localeParam}/support`,
      siteName: COMPANY.name,
      type: "website",
    },
    twitter: {
      card: "summary",
      title: `${content.metadata.title} | ${COMPANY.name}`,
      description: content.metadata.description,
    },
  };
}

function supportJsonLd(locale: Locale) {
  const content = getSupportContent(locale);

  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `${COMPANY.name} ${content.metadata.title}`,
    url: `${COMPANY_URL}/${locale}/support`,
    description: content.metadata.description,
    mainEntity: {
      "@type": "Organization",
      name: COMPANY.name,
      url: COMPANY_URL,
      email: COMPANY.email,
      telephone: COMPANY.phone,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: COMPANY.email,
        telephone: COMPANY.phone,
        availableLanguage: ["English", "Russian", "Uzbek"],
      },
    },
  };
}

export default async function SupportPage({ params }: SupportPageProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam;
  const landing = getLandingContent(locale);
  const support = getSupportContent(locale);
  const projects = getProjects(landing.projectLabels);
  const homePath = `/${locale}`;

  return (
    <>
      <SiteHeader
        contactModal={landing.contactModal}
        header={landing.header}
        locale={locale}
        navBasePath={homePath}
        navItems={landing.navItems}
        routePath="/support"
      />
      <main id="top" className="aurum-space min-h-screen overflow-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(supportJsonLd(locale)),
          }}
        />

        <section className="relative">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.07)_1px,transparent_1px)] bg-[size:72px_72px]" />
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
            <div>
              <p className="inline-flex rounded-md border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-sm font-semibold text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.12)]">
                {support.hero.eyebrow}
              </p>
              <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {support.hero.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                {support.hero.description}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={emailHref(COMPANY.email)}>
                  {support.primaryAction}
                </Button>
                <Button href={phoneHref(COMPANY.phone)} variant="secondary">
                  {support.secondaryAction}
                </Button>
              </div>
            </div>

            <div className="gradient-border p-px">
              <div className="rounded-[inherit] bg-white/[0.06] p-6 backdrop-blur-xl sm:p-8">
                <h2 className="text-xl font-semibold text-white">
                  {support.contactHeading}
                </h2>
                <div className="mt-6 grid gap-4">
                  <a
                    href={emailHref(COMPANY.email)}
                    className="rounded-md border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-300/50 hover:bg-cyan-300/10"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {landing.contactLabels.email}
                    </span>
                    <span className="mt-2 block text-base font-semibold text-white">
                      {COMPANY.email}
                    </span>
                  </a>
                  <a
                    href={phoneHref(COMPANY.phone)}
                    className="rounded-md border border-white/10 bg-white/[0.04] p-5 transition hover:border-amber-300/50 hover:bg-amber-300/10"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {landing.contactLabels.phone}
                    </span>
                    <span className="mt-2 block text-base font-semibold text-white">
                      {COMPANY.phone}
                    </span>
                  </a>
                  <div className="rounded-md border border-white/10 bg-white/[0.04] p-5">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {support.responseTimeLabel}
                    </span>
                    <span className="mt-2 block text-base font-semibold text-white">
                      {support.responseTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl sm:p-8">
              <h2 className="text-2xl font-semibold text-white">
                {support.requestHeading}
              </h2>
              <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-x-10">
                {support.supportTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex gap-3 text-base leading-7 text-slate-300"
                  >
                    <span className="mt-3 size-2 shrink-0 rounded-full bg-cyan-300" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="pb-20 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow={support.hero.eyebrow}
                title={support.appHeading}
                description={support.appDescription}
              />
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <Reveal
                  key={project.id}
                  delay={index * 0.06}
                  className={index === 2 ? "md:col-span-2 lg:col-span-1" : undefined}
                >
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter
        footer={landing.footer}
        navBasePath={homePath}
        navItems={landing.navItems}
      />
    </>
  );
}
