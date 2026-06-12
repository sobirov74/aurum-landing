import type { Service } from "@/types/landing";

type ServiceCardProps = {
  service: Service;
  index: number;
};

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <article className="group gradient-border h-full p-px">
      <div className="h-full rounded-[inherit] bg-white/[0.055] p-6 backdrop-blur-xl transition duration-300 group-hover:bg-white/[0.085]">
        <div className="flex size-10 items-center justify-center rounded-md border border-cyan-300/25 bg-cyan-300/10 text-sm font-semibold text-cyan-100">
          {String(index + 1).padStart(2, "0")}
        </div>
        <h3 className="mt-6 text-lg font-semibold text-white">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          {service.description}
        </p>
      </div>
    </article>
  );
}
