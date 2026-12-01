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
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-indigo-500 sm:text-sm">
            Education
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-(--foreground) sm:text-4xl md:text-5xl">
            Academic <span className="text-indigo-500">background.</span>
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
              className="group grid min-w-0 gap-4 rounded-2xl border border-(--border) p-4 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 sm:p-6 md:grid-cols-[120px_1fr] md:gap-8 md:p-8 lg:grid-cols-[140px_1fr]"
              style={{
                backgroundColor: "var(--surface)",
              }}
            >
              {/* Year */}
              <p className="text-xs font-medium text-indigo-500 sm:text-sm">
                {item.year}
              </p>

              {/* Education details */}
              <div className="min-w-0">
                <h3 className="wrap-break-word text-base font-semibold text-(--foreground) transition-colors duration-300 group-hover:text-indigo-500 sm:text-lg md:text-xl">
                  {item.degree}
                </h3>

                <p
                  className="mt-2 wrap-break-word text-sm leading-6 sm:text-base"
                  style={{ color: "var(--muted)" }}
                >
                  {item.institution}
                </p>

                <p className="mt-3 text-sm font-medium text-indigo-500">
                  {item.result}
                </p>

                {item.website && (
                  <a
                    href={item.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-10 items-center gap-2 text-xs font-medium text-indigo-500 transition-colors duration-300 hover:text-indigo-400 sm:text-sm"
                  >
                    University Website
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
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