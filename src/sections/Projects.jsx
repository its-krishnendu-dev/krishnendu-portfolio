import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const previousProject = () => {
    setCurrentIndex((current) =>
      current === 0 ? projects.length - 1 : current - 1,
    );
  };

  const nextProject = () => {
    setCurrentIndex((current) =>
      current === projects.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <section id="projects" className="container py-20 md:py-28">
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p
            className="mb-3 text-sm font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--muted)" }}
          >
            Selected Work
          </p>

          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
            Projects I've built.
          </h2>

          <p
            className="mt-4 max-w-xl text-base leading-7"
            style={{ color: "var(--muted)" }}
          >
            A few projects where I've applied my skills to build practical web
            experiences.
          </p>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={previousProject}
            aria-label="Previous project"
            className="flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-black/5 dark:hover:bg-white/5"
            style={{ borderColor: "var(--border)" }}
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={nextProject}
            aria-label="Next project"
            className="flex h-11 w-11 items-center justify-center rounded-full border transition-colors hover:bg-black/5 dark:hover:bg-white/5"
            style={{ borderColor: "var(--border)" }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {projects.map((project) => (
            <div key={project.title} className="w-full shrink-0">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to project ${index + 1}`}
              className={`h-2 rounded-full transition-all ${
                currentIndex === index ? "w-8" : "w-2"
              }`}
              style={{
                backgroundColor:
                  currentIndex === index
                    ? "var(--foreground)"
                    : "var(--border)",
              }}
            />
          ))}
        </div>

        <p className="text-sm tabular-nums" style={{ color: "var(--muted)" }}>
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </p>
      </div>

      <div className="mt-6 flex justify-between sm:hidden">
        <button
          type="button"
          onClick={previousProject}
          className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
          style={{ borderColor: "var(--border)" }}
        >
          <ChevronLeft size={18} />
          Previous
        </button>

        <button
          type="button"
          onClick={nextProject}
          className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
          style={{ borderColor: "var(--border)" }}
        >
          Next
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}

export default Projects;
