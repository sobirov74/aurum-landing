import type { Project } from "@/types/landing";

type ProjectCardProps = {
  project: Project;
};

function ProjectCardContent({ project }: ProjectCardProps) {
  return (
    <div className="group gradient-border h-full p-px">
      <div className="flex h-full min-h-40 flex-col justify-between rounded-[inherit] bg-slate-950/70 p-5 backdrop-blur-xl transition duration-300 group-hover:bg-slate-900/90">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
          {project.type}
        </span>
        <h3 className="mt-8 text-lg font-semibold leading-6 text-white">
          {project.name}
        </h3>
      </div>
    </div>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  if (project.href) {
    return (
      <a href={project.href} target="_blank" rel="noreferrer">
        <ProjectCardContent project={project} />
      </a>
    );
  }

  return <ProjectCardContent project={project} />;
}
