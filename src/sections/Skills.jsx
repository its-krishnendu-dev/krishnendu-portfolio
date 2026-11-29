import { motion, useReducedMotion } from "motion/react";
import skills from "../data/skills";
import Reveal from "../components/Reveal";

function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="container scroll-mt-20 py-16 sm:py-20 md:py-28"
    >
      {/* Section heading */}
      <Reveal direction="left">
        <div className="mb-8 sm:mb-10 md:mb-12">
          <p
            className="mb-3 text-xs font-medium uppercase tracking-[0.2em] sm:text-sm"
            style={{ color: "var(--muted)" }}
          >
            Skills
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Tools I work with.
          </h2>

          <p
            className="mt-4 max-w-xl text-sm leading-7 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            Technologies I use to build responsive and user-friendly web
            applications.
          </p>
        </div>
      </Reveal>

      {/* Skill categories */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {skills.map((group, index) => (
          <motion.div
            key={group.category}
            initial={
              shouldReduceMotion
                ? { opacity: 1, y: 0 }
                : { opacity: 0, y: 20 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.55,
              delay: shouldReduceMotion ? 0 : index * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            whileHover={
              shouldReduceMotion
                ? undefined
                : {
                    y: -4,
                    boxShadow: "0 12px 30px rgba(0, 0, 0, 0.07)",
                  }
            }
            className="min-w-0 rounded-2xl border p-4 transition-[border-color,box-shadow] duration-300 hover:shadow-md dark:hover:shadow-black/20 sm:p-6 lg:p-7"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <h3 className="mb-5 text-base font-semibold sm:mb-6 sm:text-lg">
              {group.category}
            </h3>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {group.items.map((skill) => {
                const Icon = skill.icon;

                return (
                  <div
                    key={skill.name}
                    className="flex min-w-0 items-center gap-2 rounded-xl border p-2.5 transition-colors duration-200 hover:bg-black/5 sm:gap-3 sm:p-3 dark:hover:bg-white/5"
                    style={{
                      borderColor: "var(--border)",
                    }}
                  >
                    <Icon
                      size={20}
                      className="shrink-0 sm:size-5.5"
                      style={{ color: skill.color }}
                    />

                    <span className="wrap-break-word text-xs font-medium leading-5 sm:text-sm">
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;