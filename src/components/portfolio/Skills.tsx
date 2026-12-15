import { skillGroups } from "./data";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading
        id="skills-title"
        index="02"
        eyebrow="Skills"
        title="My technical toolkit."
        description="The languages, libraries and tools I use to explore data and build machine learning projects."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {skillGroups.map((group, i) => (
          <article
            key={group.title}
            data-reveal
            style={{ "--reveal-delay": `${i * 100}ms` } as React.CSSProperties}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
              e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
            }}
            className="spotlight gradient-border bg-surface rounded-3xl border border-border p-7 shadow-card"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                <group.icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">{group.title}</h3>
                <p className="text-sm text-muted-foreground">{group.description}</p>
              </div>
            </div>
            <ul className="flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-border bg-background/60 px-3.5 py-1.5 text-sm text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
