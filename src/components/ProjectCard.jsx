
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

function ProjectCard({ project }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      transition={{
        duration: 0.3,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group grid h-full min-w-0 gap-6 rounded-2xl border p-4 transition-[border-color,box-shadow] duration-300 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/5 sm:gap-8 sm:p-6 md:grid-cols-[1fr_1fr] md:items-center md:p-8"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--surface)",
      }}
    >
      {/* Project image */}
      <div
        className="relative aspect-16/10 min-w-0 overflow-hidden rounded-xl border transition-colors duration-300 group-hover:border-indigo-500/30"
        style={{ borderColor: "var(--border)" }}
      >
        {project.image ? (
          <motion.img
            src={project.image}
            alt={
              project.imageAlt ||
              `${project.title} project preview`
            }
            loading="lazy"
            className="h-full w-full object-cover"
            whileHover={
              shouldReduceMotion ? undefined : { scale: 1.04 }
            }
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ) : (
          <div
            className="flex h-full items-center justify-center"
            style={{
              backgroundColor: "var(--background)",
              color: "var(--muted)",
            }}
          >
            <span className="text-sm">Project Preview</span>
          </div>
        )}
      </div>

      {/* Project details */}
      <div className="flex min-w-0 flex-col">
        {/* Project heading */}
        <div className="mb-4 flex items-start justify-between gap-3 sm:mb-5">
          <div className="min-w-0">
            <p
              className="mb-3 text-[10px] font-medium uppercase tracking-[0.15em] text-indigo-500 sm:text-xs"
            >
              {project.category}
            </p>

            <h3 className="wrap-break-word text-xl font-semibold leading-tight tracking-tight sm:text-2xl lg:text-3xl">
              {project.title}
            </h3>
          </div>

          <ArrowUpRight
            size={20}
            className="shrink-0 text-indigo-500 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-5.5"
          />
        </div>

        {/* Project description */}
        <p
          className="mb-5 text-sm leading-7 sm:mb-6"
          style={{ color: "var(--muted)" }}
        >
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mb-6 flex flex-wrap gap-2 sm:mb-8">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border px-2.5 py-1.5 text-[11px] transition-colors duration-300 group-hover:border-indigo-500/20 sm:px-3 sm:text-xs"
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
          className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 border-t pt-4 sm:pt-5"
          style={{ borderColor: "var(--border)" }}
        >
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-2 text-xs font-medium text-indigo-500 transition-all duration-300 hover:-translate-y-0.5 hover:text-indigo-600 sm:text-sm"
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
              className="inline-flex min-h-10 items-center gap-2 text-xs font-medium text-indigo-500 transition-all duration-300 hover:-translate-y-0.5 hover:text-indigo-600 sm:text-sm"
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
      </div>
    </motion.article>
  );
}

export default ProjectCard;
