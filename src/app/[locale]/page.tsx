import Image from "next/image";
import { notFound } from "next/navigation";
import { COMPANY } from "@/constants/company";
import { getLandingContent } from "@/constants/landing";
import { Button } from "@/components/button";
import { ContactModalButton } from "@/components/contact-modal-button";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";
import { ServiceCard } from "@/components/service-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { emailHref, phoneHref } from "@/lib/contact";
import { isLocale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";
import { organizationJsonLd, safeJsonLd } from "@/lib/seo";

type HomeProps = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: HomeProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getLandingContent(locale);
  const projects = getProjects(content.projectLabels);

  return (
    <>
      <SiteHeader
        contactModal={content.contactModal}
        header={content.header}
        locale={locale}
        navItems={content.navItems}
      />
      <main id="top" className="aurum-space min-h-screen overflow-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(organizationJsonLd(locale)),
          }}
        />

        <section className="relative">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.07)_1px,transparent_1px)] bg-[size:72px_72px]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pb-28 lg:pt-24">
            <Reveal>
              <div>
                <p className="inline-flex rounded-md border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-sm font-semibold text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.12)]">
                  {content.hero.eyebrow}
                </p>
                <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                  {content.hero.title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                  {content.hero.description}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ContactModalButton modalCopy={content.contactModal}>
                    {content.hero.primaryCta}
                  </ContactModalButton>
                  <Button href="#projects" variant="secondary">
                    {content.hero.secondaryCta}
                  </Button>
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                  {content.heroStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl"
                    >
                      <div className="text-2xl font-semibold text-amber-200">
                        {stat.value}
                      </div>
                      <div className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-400">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="relative">
                <div className="gradient-border p-px">
                  <div className="overflow-hidden rounded-[inherit] bg-slate-950/80">
                    <Image
                      src="/images/aurum-hero.png"
                      alt={content.hero.imageAlt}
                      width={1672}
                      height={941}
                      priority
                      sizes="(min-width: 1024px) 54vw, 100vw"
                      className="h-auto w-full opacity-90 mix-blend-screen"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow={content.sections.about.eyebrow}
                title={content.sections.about.title}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="gradient-border p-px">
                <div className="rounded-[inherit] bg-white/[0.06] p-6 text-lg leading-8 text-slate-300 backdrop-blur-xl sm:p-8">
                  {content.sections.about.description}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow={content.sections.services.eyebrow}
                title={content.sections.services.title}
              />
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.services.map((service, index) => (
                <Reveal key={service.title} delay={index * 0.04}>
                  <ServiceCard service={service} index={index} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow={content.sections.projects.eyebrow}
                title={content.sections.projects.title}
                description={content.sections.projects.description}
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

        <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow={content.sections.contact.eyebrow}
                title={content.sections.contact.title}
                description={content.sections.contact.description}
              />
            </Reveal>

            <Reveal delay={0.08}>
              <div className="gradient-border p-px">
                <div className="grid gap-4 rounded-[inherit] bg-white/[0.06] p-6 backdrop-blur-xl sm:grid-cols-2">
                  <a
                    href={phoneHref(COMPANY.phone)}
                    className="rounded-md border border-white/10 bg-white/[0.04] p-5 transition hover:border-cyan-300/50 hover:bg-cyan-300/10"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {content.contactLabels.phone}
                    </span>
                    <span className="mt-2 block text-base font-semibold text-white">
                      {COMPANY.phone}
                    </span>
                  </a>
                  <a
                    href={emailHref(COMPANY.email)}
                    className="rounded-md border border-white/10 bg-white/[0.04] p-5 transition hover:border-amber-300/50 hover:bg-amber-300/10"
                  >
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {content.contactLabels.email}
                    </span>
                    <span className="mt-2 block text-base font-semibold text-white">
                      {COMPANY.email}
                    </span>
                  </a>
                  <div className="rounded-md border border-white/10 bg-white/[0.04] p-5 sm:col-span-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      {content.contactLabels.address}
                    </span>
                    <span className="mt-2 block text-base font-semibold text-white">
                      {COMPANY.address}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter footer={content.footer} navItems={content.navItems} />
    </>
  );
}
