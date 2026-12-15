import { focusAreas } from "./data";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <SectionHeading id="about-title" index="01" eyebrow="About me" title="Curious about AI. Driven by real-world impact." />

      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div data-reveal className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
          <p className="font-display text-xl leading-snug text-foreground md:text-2xl">
            I’m an aspiring AI/ML Engineer who enjoys turning data into ideas that make a difference.
          </p>
          <p>
            My interests sit where artificial intelligence, machine learning and innovation meet. I like asking good
            questions of data, building models step by step, and learning something new with every project.
          </p>
          <p>
            Beyond code, I value leadership and community — experiences that shape how I work with people and
            approach problems.
          </p>
          {/* placeholder: add a personal line about your goals or background */}
        </div>

        <ul className="grid gap-4">
          {focusAreas.map((area, i) => (
            <li
              key={area.title}
              data-reveal
              style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}
              className="group glass flex gap-4 rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-primary transition-colors duration-300 group-hover:bg-gradient-primary group-hover:text-primary-foreground">
                <area.icon className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-base font-semibold text-foreground">{area.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{area.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
