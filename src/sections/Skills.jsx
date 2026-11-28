
import skills from "../data/skills";

function Skills() {
  return (
    <section
      id="skills"
      className="container scroll-mt-20 py-16 sm:py-20 md:py-28"
    >
      {/* Section heading */}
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

      {/* Skill categories */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {skills.map((group) => (
          <div
            key={group.category}
            className="min-w-0 rounded-2xl border p-4 sm:p-6 lg:p-7"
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
                    className="flex min-w-0 items-center gap-2 rounded-xl border p-2.5 transition-colors hover:bg-black/5 sm:gap-3 sm:p-3 dark:hover:bg-white/5"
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
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
