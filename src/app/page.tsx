import Image from "next/image";
import { COMPANY } from "@/constants/company";
import { HERO, HERO_STATS, SECTIONS, SERVICES } from "@/constants/landing";
import { Button } from "@/components/button";
import { ContactModalButton } from "@/components/contact-modal-button";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";
import { ServiceCard } from "@/components/service-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { emailHref, phoneHref } from "@/lib/contact";
import { getProjects } from "@/lib/projects";
import { organizationJsonLd, safeJsonLd } from "@/lib/seo";

const PROJECTS = getProjects();

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top" className="aurum-space min-h-screen overflow-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(organizationJsonLd()),
          }}
        />

        <section className="relative">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(245,158,11,0.07)_1px,transparent_1px)] bg-[size:72px_72px]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:pb-28 lg:pt-24">
            <Reveal>
              <div>
                <p className="inline-flex rounded-md border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-sm font-semibold text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.12)]">
                  {HERO.eyebrow}
                </p>
                <h1 className="mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                  {HERO.title}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                  {HERO.description}
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ContactModalButton>{HERO.primaryCta}</ContactModalButton>
                  <Button href="#projects" variant="secondary">
                    {HERO.secondaryCta}
                  </Button>
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                  {HERO_STATS.map((stat) => (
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
                      alt={`${COMPANY.name} digital product dashboard and mobile app interfaces`}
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
                eyebrow={SECTIONS.about.eyebrow}
                title={SECTIONS.about.title}
              />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="gradient-border p-px">
                <div className="rounded-[inherit] bg-white/[0.06] p-6 text-lg leading-8 text-slate-300 backdrop-blur-xl sm:p-8">
                  {SECTIONS.about.description}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <SectionTitle
                eyebrow={SECTIONS.services.eyebrow}
                title={SECTIONS.services.title}
              />
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service, index) => (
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
                eyebrow={SECTIONS.projects.eyebrow}
                title={SECTIONS.projects.title}
              />
            </Reveal>

            <div className="mt-10 grid gap-4 md:grid-cols-5">
              {PROJECTS.map((project, index) => (
                <Reveal key={project.name} delay={index * 0.04}>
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
                eyebrow={SECTIONS.contact.eyebrow}
                title={SECTIONS.contact.title}
                description={SECTIONS.contact.description}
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
                      Phone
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
                      Email
                    </span>
                    <span className="mt-2 block text-base font-semibold text-white">
                      {COMPANY.email}
                    </span>
                  </a>
                  <div className="rounded-md border border-white/10 bg-white/[0.04] p-5 sm:col-span-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Address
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
      <SiteFooter />
    </>
  );
}
