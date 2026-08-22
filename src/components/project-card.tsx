import Image from "next/image";
import type { Project } from "@/types/landing";

type ProjectCardProps = {
  project: Project;
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">
      <path
        d="M4 12 12 4m0 0H6m6 0v6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative flex h-full min-h-[33rem] flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-950/65 shadow-[0_24px_80px_rgba(2,6,23,0.38)] backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-cyan-300/35 hover:shadow-[0_32px_100px_rgba(8,145,178,0.16)] focus-within:border-cyan-300/35">
      <div
        className={`relative grid h-44 shrink-0 place-items-center overflow-hidden border-b border-white/10 ${project.visualClassName}`}
      >
        <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_20%,rgba(255,255,255,0.09),transparent_65%)] opacity-0 transition duration-700 group-hover:translate-x-8 group-hover:opacity-100" />
        <Image
          src={project.logo}
          alt={project.logoAlt}
          width={project.logoWidth}
          height={project.logoHeight}
          sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 80vw"
          className={
            project.id === "icgl"
              ? "relative h-auto w-52 object-contain transition duration-500 group-hover:scale-[1.04]"
              : "relative size-28 object-contain transition duration-500 group-hover:scale-[1.06]"
          }
        />
        <span className="absolute right-4 top-4 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200 backdrop-blur">
          {project.statusLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
          {project.type}
        </p>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
          {project.name}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.primaryLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={
                index === 0
                  ? "inline-flex h-10 items-center gap-2 rounded-md bg-white px-3.5 text-xs font-semibold text-slate-950 transition hover:bg-cyan-100"
                  : "inline-flex h-10 items-center gap-2 rounded-md border border-white/15 bg-white/[0.04] px-3.5 text-xs font-semibold text-white transition hover:border-cyan-300/45 hover:bg-cyan-300/10"
              }
            >
              {link.label}
              <ArrowIcon />
            </a>
          ))}
        </div>

        {project.mobileApp ? (
          <div className="pt-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4 transition duration-300 group-hover:border-amber-300/25 group-hover:bg-amber-300/[0.055] group-focus-within:border-amber-300/25">
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-amber-300/25 bg-amber-300/10 text-amber-200">
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="size-4"
                    >
                      <rect
                        x="7"
                        y="2.5"
                        width="10"
                        height="19"
                        rx="2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M10 18.5h4"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      {project.mobileAppsLabel}
                    </p>
                    <p className="truncate text-sm font-semibold text-white">
                      {project.mobileApp.name}
                    </p>
                  </div>
                </div>
                <span className="hidden text-xs text-slate-500 transition group-hover:text-amber-200 sm:inline">
                  iOS · Android
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 overflow-hidden pt-3 transition-all duration-300 md:max-h-0 md:translate-y-2 md:pt-0 md:opacity-0 md:group-hover:max-h-14 md:group-hover:translate-y-0 md:group-hover:pt-3 md:group-hover:opacity-100 md:group-focus-within:max-h-14 md:group-focus-within:translate-y-0 md:group-focus-within:pt-3 md:group-focus-within:opacity-100">
                {project.mobileApp.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-white/10 bg-slate-950/60 px-2 text-[11px] font-semibold text-slate-200 transition hover:border-amber-300/40 hover:text-amber-100"
                  >
                    {link.label}
                    <ArrowIcon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </article>
  );
}
