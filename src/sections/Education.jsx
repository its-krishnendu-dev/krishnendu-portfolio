
import education from "../data/education";
import { ArrowUpRight } from "lucide-react";

function Education() {
  return (
    <section id="education" className="container py-20 md:py-28">
      <div className="mb-12">
        <p
          className="mb-3 text-sm font-medium uppercase tracking-[0.2em]"
          style={{ color: "var(--muted)" }}
        >
          Education
        </p>

        <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Academic background.
        </h2>
      </div>

      <div className="space-y-4">
        {education.map((item, index) => (
          <article
            key={item.degree}
            className="grid gap-4 rounded-2xl border p-6 md:grid-cols-[140px_1fr] md:p-8"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <p
              className="text-sm font-medium"
              style={{ color: "var(--muted)" }}
            >
              {item.year}
            </p>

            <div>
              <h3 className="text-lg font-semibold md:text-xl">
                {item.degree}
              </h3>

              <p
                className="mt-2 text-sm"
                style={{ color: "var(--muted)" }}
              >
                {item.institution}
              </p>

              <p
                className="mt-3 text-sm font-medium"
                style={{ color: "var(--muted)" }}
              >
                {item.result}
              </p>

              {item.website && (
                <a
                  href={item.website}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-60"
                >
                  University Website
                  <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Education;
