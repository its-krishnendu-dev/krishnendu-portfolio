import skills from "../data/skills";

function Skills() {
  return (
    <section id="skills" className="container py-20 md:py-28">
      <div className="mb-12">
        <p
          className="mb-3 text-sm font-medium uppercase tracking-[0.2em]"
          style={{ color: "var(--muted)" }}
        >
          Skills
        </p>

        <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
          Tools I work with.
        </h2>

        <p
          className="mt-4 max-w-xl text-base leading-7"
          style={{ color: "var(--muted)" }}
        >
          Technologies I use to build responsive and user-friendly web
          applications.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border p-6 md:p-8"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <h3 className="mb-6 text-lg font-semibold">{group.category}</h3>

            <div className="grid grid-cols-2 gap-3">
              {group.items.map((skill) => {
                const Icon = skill.icon;

                return (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 rounded-xl border p-3 transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                    style={{
                      borderColor: "var(--border)",
                    }}
                  >
                    <Icon
                      size={22}
                      style={{
                        color: skill.color,
                        flexShrink: 0,
                      }}
                    />

                    <span className="text-sm font-medium">{skill.name}</span>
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
