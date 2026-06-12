import type { SectionContent } from "@/types/landing";

type SectionTitleProps = SectionContent & {
  className?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  className = "max-w-3xl",
}: SectionTitleProps) {
  return (
    <div className={className}>
      <p className="section-kicker">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-400">
          {description}
        </p>
      ) : null}
    </div>
  );
}
