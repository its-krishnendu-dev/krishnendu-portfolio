function About() {
  return (
    <section id="about" className="container py-20 md:py-28">
      <div className="grid gap-10 md:grid-cols-[1fr_1.5fr]">
        <div>
          <p
            className="mb-3 text-sm font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--muted)" }}
          >
            About Me
          </p>

          <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
            A little about
            <br />
            what I do.
          </h2>
        </div>

        <div>
          <p className="text-lg leading-8" style={{ color: "var(--muted)" }}>
            I'm Krishnendu Guria, a frontend-focused MERN stack developer and a
            Computer Science graduate. I enjoy building websites that are clean,
            responsive, and easy to use.
          </p>

          <p
            className="mt-5 text-base leading-7"
            style={{ color: "var(--muted)" }}
          >
            I work with React, JavaScript, Tailwind CSS, and modern frontend
            tools. I'm also learning backend development with Node.js, Express,
            and MongoDB to build complete web applications.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div
              className="rounded-xl border p-5"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <p className="text-2xl font-semibold">2026</p>

              <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                B.Tech CSE Graduate
              </p>

              <a
                href="https://www.technoindiauniversity.ac.in/"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4 transition-opacity hover:opacity-70"
              >
                Techno India University ↗
              </a>
            </div>

            <div
              className="rounded-xl border p-5"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <p className="text-2xl font-semibold">MERN</p>
              <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                Stack Developer
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
