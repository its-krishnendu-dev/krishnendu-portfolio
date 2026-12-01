import { motion } from "motion/react";
import experience from "../data/experience";
import { ArrowUpRight } from "lucide-react";
import Reveal from "../components/Reveal";

function Experience() {
  return (
    <section
      id="experience"
      className="container scroll-mt-20 py-16 sm:py-20 md:py-28"
    >
      {/* Section heading */}
      <Reveal direction="left">
        <div className="mb-8 sm:mb-10 md:mb-12">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-indigo-500 sm:text-sm">
            Experience
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-(--foreground) sm:text-4xl md:text-5xl">
            Where I've <span className="text-indigo-500">worked.</span>
          </h2>
        </div>
      </Reveal>

      {/* Experience cards */}
      <div className="space-y-4 sm:space-y-6">
        {experience.map((item, index) => (
          <Reveal key={item.company} direction="up" delay={index * 0.12}>
            <motion.article
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="group min-w-0 rounded-2xl border border-(--border) p-4 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 sm:p-6 md:p-8"
              style={{
                backgroundColor: "var(--surface)",
              }}
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:gap-8">
                {/* Role and company */}
                <div className="min-w-0">
                  <p
                    className="mb-3 text-xs leading-6 sm:text-sm"
                    style={{ color: "var(--muted)" }}
                  >
                    {item.type} · {item.duration}
                  </p>

                  <h3 className="wrap-break-word text-xl font-semibold text-(--foreground) transition-colors duration-300 group-hover:text-indigo-500 sm:text-2xl">
                    {item.role}
                  </h3>

                  <p className="mt-2 wrap-break-word text-sm font-medium text-indigo-500 sm:text-base">
                    {item.company}
                  </p>
                </div>

                {/* Company links */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a
                    href="https://adyapan.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 text-xs font-medium text-indigo-500 transition-colors duration-300 hover:text-indigo-400 sm:text-sm"
                  >
                    Company Website
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>

                  <a
                    href="https://www.linkedin.com/company/adyapan-edutech-pvt-ltd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 text-xs font-medium text-indigo-500 transition-colors duration-300 hover:text-indigo-400 sm:text-sm"
                  >
                    LinkedIn
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </div>
              </div>

              {/* Description */}
              <p
                className="mt-5 max-w-3xl text-sm leading-7 sm:mt-6 sm:text-base"
                style={{ color: "var(--muted)" }}
              >
                {item.description}
              </p>

              {/* Responsibilities */}
              <ul className="mt-5 space-y-3">
                {item.responsibilities.map((responsibility) => (
                  <li
                    key={responsibility}
                    className="flex gap-3 text-sm leading-6 sm:text-base"
                    style={{ color: "var(--muted)" }}
                  >
                    <span
                      className="shrink-0 font-semibold text-indigo-500"
                      aria-hidden="true"
                    >
                      —
                    </span>

                    <span className="min-w-0">{responsibility}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Experience;