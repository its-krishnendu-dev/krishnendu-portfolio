import { useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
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
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-500">
                Selected Work
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-(--foreground) sm:text-4xl lg:text-5xl">
                Projects I&apos;ve{" "}
                <span className="text-indigo-500">built.</span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-(--muted) sm:text-base">
                A few projects where I&apos;ve applied my skills to build
                practical web experiences.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Desktop navigation */}
        <Reveal direction="up" delay={0.2}>
          <div className="hidden shrink-0 items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={previousProject}
              aria-label="Previous project"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-indigo-500/30 bg-indigo-500/5 text-indigo-500 transition-all duration-300 hover:border-indigo-500/60 hover:bg-indigo-500/10"
            >
              <ChevronLeft
                size={20}
                className="transition-transform duration-300 group-hover:-translate-x-0.5"
              />
            </button>

            <button
              type="button"
              onClick={nextProject}
              aria-label="Next project"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-indigo-500/30 bg-indigo-500/5 text-indigo-500 transition-all duration-300 hover:border-indigo-500/60 hover:bg-indigo-500/10"
            >
              <ChevronRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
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
              <div
                key={project.title}
                className="w-full min-w-0 shrink-0"
              >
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
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === index
                  ? "w-8 bg-indigo-500"
                  : "w-2 bg-(--border) hover:bg-indigo-500/50"
              }`}
            />
          ))}
        </div>

        <p className="shrink-0 text-xs tabular-nums text-(--muted) sm:text-sm">
          {String(currentIndex + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </p>
      </div>

      {/* Mobile navigation */}
      <div className="mt-6 flex items-center justify-between gap-3 sm:hidden">
        <button
          type="button"
          onClick={previousProject}
          className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-indigo-500/30 px-4 py-2 text-sm text-indigo-500 transition-all duration-300 hover:border-indigo-500/60 hover:bg-indigo-500/10"
        >
          <ChevronLeft
            size={18}
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          />
          Previous
        </button>

        <button
          type="button"
          onClick={nextProject}
          className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-indigo-500/30 px-4 py-2 text-sm text-indigo-500 transition-all duration-300 hover:border-indigo-500/60 hover:bg-indigo-500/10"
        >
          Next
          <ChevronRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </section>
  );
}

export default Projects;