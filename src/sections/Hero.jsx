import { ArrowUpRight, Download } from "lucide-react";
import { Github, Linkedin } from "lucide-brands";

function Hero() {
  return (
    <section id="home" className="container py-24 md:py-32">
      <div className="grid items-center gap-16 md:grid-cols-[1.5fr_1fr]">
        {/* Introduction */}
        <div>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-green-500" />

            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Available for opportunities
            </p>
          </div>

          <p className="mb-5 text-sm font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
            Frontend Developer
          </p>

          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Building thoughtful digital experiences.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-neutral-600 dark:text-neutral-400 md:text-lg">
            I'm Krishnendu Guria, a frontend-focused MERN stack developer. I
            build responsive websites and web applications with clean interfaces
            and practical functionality.
          </p>

          {/* Action buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-opacity hover:opacity-80"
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
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-800"
            >
              Resume
              <Download size={16} />
            </a>
          </div>

          {/* Social links */}
          <div className="mt-10 flex items-center gap-5">
            <a
              href="https://github.com/its-krishnendu-dev"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-white"
            >
              <Github size={21} strokeWidth={1.7} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-white"
            >
              <Linkedin size={21} strokeWidth={1.7} />
            </a>
          </div>
        </div>

        {/* Profile image placeholder */}
        <div className="flex justify-center md:justify-end">
          <div
            className="flex aspect-4/5 w-full max-w-[320px] items-center justify-center border border-neutral-200 dark:border-neutral-800"
            style={{ backgroundColor: "var(--surface)" }}
          >
            <div className="text-center">
              <p className="text-7xl font-semibold tracking-tighter text-neutral-300 dark:text-neutral-700">
                KG
              </p>

              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-neutral-500">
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
