import { ArrowUpRight, ExternalLink } from "lucide-react";

function ProjectCard({ project }) {
  return (
    <article
      className="group flex h-full min-w-0 flex-col rounded-2xl border p-4 transition-colors sm:p-6 md:p-8"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      {/* Project heading */}
      <div className="mb-5 flex items-start justify-between gap-3 sm:mb-6 sm:gap-4">
        <div className="min-w-0">
          <p
            className="mb-3 text-[10px] font-medium uppercase tracking-[0.15em] sm:text-xs"
            style={{ color: "var(--muted)" }}
          >
            {project.category}
          </p>

          <h3 className="wrap-break-word text-xl font-semibold leading-tight tracking-tight sm:text-2xl">
            {project.title}
          </h3>
        </div>

        <ArrowUpRight
          size={20}
          className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-5.5"
        />
      </div>

      {/* Project description */}
      <p
        className="mb-5 flex-1 text-sm leading-7 sm:mb-6"
        style={{ color: "var(--muted)" }}
      >
        {project.description}
      </p>

      {/* Technologies */}
      <div className="mb-6 flex flex-wrap gap-2 sm:mb-8">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full border px-2.5 py-1.5 text-[11px] sm:px-3 sm:text-xs"
            style={{
              borderColor: "var(--border)",
              color: "var(--muted)",
            }}
          >
            {technology}
          </span>
        ))}
      </div>

      {/* Project links */}
      <div
        className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t pt-4 sm:pt-5"
        style={{ borderColor: "var(--border)" }}
      >
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 text-xs font-medium transition-opacity hover:opacity-60 sm:text-sm"
          >
            Live Demo
            <ExternalLink size={15} />
          </a>
        )}

        {project.githubLink && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-10 items-center gap-2 text-xs font-medium transition-opacity hover:opacity-60 sm:text-sm"
          >
            GitHub
            <ExternalLink size={15} />
          </a>
        )}

        {!project.liveLink && !project.githubLink && (
          <span
            className="text-xs sm:text-sm"
            style={{ color: "var(--muted)" }}
          >
            Project details coming soon
          </span>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
