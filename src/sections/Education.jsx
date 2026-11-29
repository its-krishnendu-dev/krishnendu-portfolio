import { motion } from "motion/react";
import education from "../data/education";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal";

function Education() {
  return (
    <section
      id="education"
      className="container scroll-mt-20 py-16 sm:py-20 md:py-28"
    >
      {/* Section heading */}
      <Reveal direction="left">
        <div className="mb-8 sm:mb-10 md:mb-12">
          <p
            className="mb-3 text-xs font-medium uppercase tracking-[0.2em] sm:text-sm"
            style={{ color: "var(--muted)" }}
          >
            Education
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Academic background.
          </h2>
        </div>
      </Reveal>

      {/* Education list */}
      <div className="space-y-3 sm:space-y-4">
        {education.map((item, index) => (
          <Reveal key={item.degree} direction="up" delay={index * 0.12}>
            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="grid min-w-0 gap-4 rounded-2xl border p-4 sm:p-6 md:grid-cols-[120px_1fr] md:gap-8 md:p-8 lg:grid-cols-[140px_1fr]"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              {/* Year */}
              <p
                className="text-xs font-medium sm:text-sm"
                style={{ color: "var(--muted)" }}
              >
                {item.year}
              </p>

              {/* Education details */}
              <div className="min-w-0">
                <h3 className="wrap-break-word text-base font-semibold sm:text-lg md:text-xl">
                  {item.degree}
                </h3>

                <p
                  className="mt-2 wrap-break-word text-sm leading-6 sm:text-base"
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
                    className="mt-4 inline-flex min-h-10 items-center gap-2 text-xs font-medium transition-opacity hover:opacity-60 sm:text-sm"
                  >
                    University Website
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Education;
