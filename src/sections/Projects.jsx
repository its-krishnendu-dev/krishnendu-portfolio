import { useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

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
    <section
      id="projects"
      className="container scroll-mt-20 py-16 sm:py-20 md:py-28"
    >
      {/* Section heading and desktop navigation */}
      <div className="mb-8 flex flex-col gap-6 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <Reveal direction="left">
            <SectionHeading
              label="Selected Work"
              title="Projects I've built."
              description="A few projects where I've applied my skills to build practical web experiences."
            />
          </Reveal>
        </div>

        {/* Desktop navigation */}
        <Reveal direction="up" delay={0.2}>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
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
        </Reveal>
      </div>

      {/* Project slider */}
      <Reveal direction="up" delay={0.15}>
        <div className="overflow-hidden">
          <motion.div
            className="flex transition-transform duration-500 ease-in-out motion-reduce:transition-none"
            animate={{
              x: `-${currentIndex * 100}%`,
            }}
            transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {projects.map((project) => (
              <div key={project.title} className="w-full min-w-0 shrink-0">
                <ProjectCard project={project} />
              </div>
            ))}
          </motion.div>
        </div>
      </Reveal>

      {/* Slider dots and project count */}
      <div className="mt-6 flex items-center justify-between gap-4 sm:mt-8">
        <div className="flex flex-wrap items-center gap-2">
          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to project ${index + 1}`}
              aria-current={currentIndex === index ? "true" : undefined}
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

        <p
          className="shrink-0 text-xs tabular-nums sm:text-sm"
          style={{ color: "var(--muted)" }}
        >
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </p>
      </div>

      {/* Mobile navigation */}
      <div className="mt-6 flex items-center justify-between gap-3 sm:hidden">
        <button
          type="button"
          onClick={previousProject}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm"
          style={{ borderColor: "var(--border)" }}
        >
          <ChevronLeft size={18} />
          Previous
        </button>

        <button
          type="button"
          onClick={nextProject}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm"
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
