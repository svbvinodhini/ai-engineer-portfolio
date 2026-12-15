import { ArrowDown, ArrowRight, Download, Github, Linkedin } from "lucide-react";

import portrait from "@/assets/profile-gold-cream.jpeg.asset.json";
import { profile } from "./data";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-grid" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] animate-aurora" aria-hidden="true" />
      <div className="pointer-events-none absolute top-40 -right-40 size-[28rem] rounded-full bg-primary-glow/15 blur-[120px] animate-aurora" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <div data-reveal className="glass mb-8 inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-2 text-xs font-medium text-foreground">
            <span className="relative grid size-5 place-items-center">
              <span className="absolute size-2 rounded-full bg-success animate-pulse-ring" aria-hidden="true" />
              <span className="relative size-2 rounded-full bg-success" aria-hidden="true" />
            </span>
            {profile.availability}
          </div>

          <p data-reveal style={{ "--reveal-delay": "80ms" } as React.CSSProperties} className="mb-4 font-mono text-sm text-muted-foreground">
            Hi, I’m <span className="text-foreground">{profile.name}</span> — {profile.role}
          </p>

          <h1
            id="hero-title"
            data-reveal
            style={{ "--reveal-delay": "160ms" } as React.CSSProperties}
            className="text-[2.75rem] leading-[1.02] font-semibold text-foreground sm:text-6xl lg:text-7xl"
          >
            Building <span className="text-gradient">Intelligence.</span>
            <br />
            Creating Impact.
          </h1>

          <p
            data-reveal
            style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            I’m passionate about artificial intelligence, machine learning and innovation — and about using them to
            solve real-world problems in ways that are practical and human.
          </p>

          <div data-reveal style={{ "--reveal-delay": "320ms" } as React.CSSProperties} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform duration-300 hover:-translate-y-0.5"
            >
              View my work
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href={profile.resumeHref}
              download={profile.resumeFileName}
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-300 hover:bg-accent"
            >
              <Download className="size-4" aria-hidden="true" /> Download resume
            </a>
            <div className="ml-1 flex items-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-foreground"
              >
                <Github className="size-[18px]" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-11 place-items-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-foreground"
              >
                <Linkedin className="size-[18px]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div data-reveal style={{ "--reveal-delay": "200ms" } as React.CSSProperties} className="relative mx-auto w-full max-w-sm lg:max-w-none">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-primary opacity-25 blur-3xl" aria-hidden="true" />
          <div className="relative rounded-[2rem] bg-gradient-primary p-px shadow-glow">
            <div className="overflow-hidden rounded-[calc(2rem-1px)] bg-card">
              <img
                src={portrait.url}
                alt={`Portrait of ${profile.name}`}
                width={900}
                height={1100}
                fetchPriority="high"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="glass animate-float absolute -left-4 top-10 rounded-2xl px-4 py-3 shadow-card sm:-left-10">
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Focus</p>
            <p className="font-display text-sm font-semibold text-foreground">AI · Machine Learning</p>
          </div>

          <div className="glass animate-float-delayed absolute -right-3 bottom-10 rounded-2xl px-4 py-3 font-mono text-xs shadow-card sm:-right-8">
            <span className="text-primary">model</span>
            <span className="text-muted-foreground">.fit(</span>
            <span className="text-foreground">ideas</span>
            <span className="text-muted-foreground">)</span>
            <span className="text-muted-foreground"> → </span>
            <span className="text-gradient font-semibold">impact</span>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="relative mx-auto mt-16 hidden w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground md:flex"
      >
        <ArrowDown className="size-3.5 animate-bounce" aria-hidden="true" /> Scroll to explore
      </a>
    </section>
  );
}
