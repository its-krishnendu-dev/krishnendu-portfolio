import { ArrowUpRight, ExternalLink } from "lucide-react";

function ProjectCard({ project }) {
  return (
    <article
      className="group flex h-full flex-col rounded-2xl border p-6 transition-colors md:p-8"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p
            className="mb-3 text-xs font-medium uppercase tracking-[0.15em]"
            style={{ color: "var(--muted)" }}
          >
            {project.category}
          </p>

          <h3 className="text-2xl font-semibold tracking-tight">
            {project.title}
          </h3>
        </div>

        <ArrowUpRight
          size={22}
          className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>

      <p
        className="mb-6 flex-1 text-sm leading-7"
        style={{ color: "var(--muted)" }}
      >
        {project.description}
      </p>

      <div className="mb-8 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-full border px-3 py-1.5 text-xs"
            style={{
              borderColor: "var(--border)",
              color: "var(--muted)",
            }}
          >
            {technology}
          </span>
        ))}
      </div>

      <div
        className="flex flex-wrap items-center gap-5 border-t pt-5"
        style={{ borderColor: "var(--border)" }}
      >
        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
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
            className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
          >
            GitHub
            <ExternalLink size={15} />
          </a>
        )}

        {!project.liveLink && !project.githubLink && (
          <span className="text-sm" style={{ color: "var(--muted)" }}>
            Project details coming soon
          </span>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
