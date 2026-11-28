import { ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="container scroll-mt-20 py-16 sm:py-20 md:py-28 lg:py-32"
    >
      <div className="grid items-center gap-12 md:grid-cols-[1.5fr_1fr] md:gap-10 lg:gap-16">
        {/* Introduction */}
        <div className="min-w-0">
          {/* Availability */}
          <div className="mb-6 flex items-center gap-3 sm:mb-8">
            <span className="h-2 w-2 shrink-0 rounded-full bg-green-500" />

            <p className="text-xs text-neutral-500 sm:text-sm dark:text-neutral-400">
              Available for opportunities
            </p>
          </div>

          {/* Role */}
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 sm:mb-5 sm:text-sm dark:text-neutral-400">
            Frontend Developer
          </p>

          {/* Main heading */}
          <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Building thoughtful digital experiences.
          </h1>

          {/* Description */}
          <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-600 sm:mt-6 sm:text-base sm:leading-8 md:text-lg dark:text-neutral-400">
            I'm Krishnendu Guria, a frontend-focused MERN stack developer. I
            build responsive websites and web applications with clean interfaces
            and practical functionality.
          </p>

          {/* Action buttons */}
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-opacity hover:opacity-80 sm:px-6"
              style={{
                backgroundColor: "var(--foreground)",
                color: "var(--background)",
              }}
            >
              View Projects
              <ArrowUpRight size={16} />
            </a>

            <a
              href="/resume.pdf"
              download
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-neutral-300 px-5 py-3 text-sm font-medium transition-colors hover:bg-neutral-100 sm:px-6 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Resume
              <Download size={16} />
            </a>
          </div>

          {/* Social links */}
          <div className="mt-8 flex items-center gap-5 sm:mt-10">
            <a
              href="https://github.com/its-krishnendu-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-white"
            >
              <FaGithub size={21} strokeWidth={1.7} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-white"
            >
              <FaLinkedin size={21} strokeWidth={1.7} />
            </a>
          </div>
        </div>

        {/* Profile image placeholder */}
        <div className="flex justify-center md:justify-end">
          <div
            className="flex aspect-4/5 w-full max-w-65 items-center justify-center border border-neutral-200 sm:max-w-75 md:max-w-70 lg:max-w-[320px] dark:border-neutral-800"
            style={{ backgroundColor: "var(--surface)" }}
          >
            <div className="text-center">
              <p className="text-6xl font-semibold tracking-tighter text-neutral-300 sm:text-7xl dark:text-neutral-700">
                KG
              </p>

              <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-neutral-500 sm:text-xs">
                Krishnendu Guria
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
