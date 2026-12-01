import Reveal from "../components/Reveal";

function About() {
  return (
    <section
      id="about"
      className="container scroll-mt-20 py-16 sm:py-20 md:py-28"
    >
      <div className="grid gap-8 md:grid-cols-[1fr_1.5fr] md:gap-12 lg:gap-16">
        {/* Section heading */}
        <Reveal direction="left">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-indigo-500 sm:text-sm">
              About Me
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-(--foreground) sm:text-4xl md:text-5xl">
              A little about
              <br className="hidden sm:block" />
              <span className="sm:hidden"> </span>
              <span className="text-indigo-500">what I do.</span>
            </h2>
          </div>
        </Reveal>

        {/* About content */}
        <div className="min-w-0">
          <Reveal direction="up" delay={0.1}>
            <p
              className="text-base leading-7 sm:text-lg sm:leading-8"
              style={{ color: "var(--muted)" }}
            >
              I'm Krishnendu Guria, a frontend-focused MERN stack developer and
              a Computer Science graduate. I enjoy building websites that are
              clean, responsive, and easy to use.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.2}>
            <p
              className="mt-4 text-sm leading-7 sm:mt-5 sm:text-base"
              style={{ color: "var(--muted)" }}
            >
              I work with React, JavaScript, Tailwind CSS, and modern frontend
              tools. I'm also learning backend development with Node.js,
              Express, and MongoDB to build complete web applications.
            </p>
          </Reveal>

          {/* Information cards */}
          <div className="mt-6 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:mt-8 sm:gap-4">
            {/* Education card */}
            <Reveal direction="up" delay={0.25}>
              <div
                className="h-full min-w-0 rounded-xl border border-(--border) p-4 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 sm:p-5"
                style={{
                  backgroundColor: "var(--surface)",
                }}
              >
                <p className="text-2xl font-semibold text-indigo-500 sm:text-3xl">
                  2026
                </p>

                <p
                  className="mt-2 text-sm"
                  style={{ color: "var(--muted)" }}
                >
                  B.Tech CSE Graduate
                </p>

                <a
                  href="https://www.technoindiauniversity.ac.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex max-w-full items-center gap-1 text-xs font-medium text-indigo-500 underline underline-offset-4 transition-colors hover:text-indigo-400 sm:text-sm"
                >
                  <span className="wrap-break-word">
                    Techno India University
                  </span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </Reveal>

            {/* Developer card */}
            <Reveal direction="up" delay={0.35}>
              <div
                className="h-full min-w-0 rounded-xl border border-(--border) p-4 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 sm:p-5"
                style={{
                  backgroundColor: "var(--surface)",
                }}
              >
                <p className="text-2xl font-semibold text-indigo-500 sm:text-3xl">
                  MERN
                </p>

                <p
                  className="mt-2 text-sm"
                  style={{ color: "var(--muted)" }}
                >
                  Stack Developer
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;