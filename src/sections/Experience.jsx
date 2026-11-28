import experience from "../data/experience";
import { ArrowUpRight } from "lucide-react";

function Experience() {
  return (
    <section id="experience" className="container py-20 md:py-28">
      <div className="mb-12">
        <p
          className="mb-3 text-sm font-medium uppercase tracking-[0.2em]"
          style={{ color: "var(--muted)" }}
        >
          Experience
        </p>

        <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Where I've worked.
        </h2>
      </div>

      <div className="space-y-6">
        {experience.map((item) => (
          <article
            key={item.company}
            className="rounded-2xl border p-6 md:p-8"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <div className="flex flex-col justify-between gap-4 md:flex-row">
              <div>
                <p className="mb-3 text-sm" style={{ color: "var(--muted)" }}>
                  {item.type} · {item.duration}
                </p>

                <h3 className="text-2xl font-semibold">{item.role}</h3>

                <p className="mt-2 text-base" style={{ color: "var(--muted)" }}>
                  {item.company}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="https://adyapan.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-fit items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
                >
                  Company Website
                  <ArrowUpRight size={16} />
                </a>

                <a
                  href="https://www.linkedin.com/company/adyapan-edutech-pvt-ltd/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-fit items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
                >
                  LinkedIn
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>

            <p
              className="mt-6 max-w-3xl text-sm leading-7"
              style={{ color: "var(--muted)" }}
            >
              {item.description}
            </p>

            <ul className="mt-5 space-y-3">
              {item.responsibilities.map((responsibility) => (
                <li
                  key={responsibility}
                  className="flex gap-3 text-sm leading-6"
                  style={{ color: "var(--muted)" }}
                >
                  <span>—</span>
                  <span>{responsibility}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
