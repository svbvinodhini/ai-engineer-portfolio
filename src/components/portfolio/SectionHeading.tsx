type Props = { id: string; index: string; eyebrow: string; title: string; description?: string };

export function SectionHeading({ id, index, eyebrow, title, description }: Props) {
  return (
    <div className="mb-12 max-w-2xl md:mb-16" data-reveal>
      <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        <span className="text-primary">{index}</span>
        <span className="h-px w-8 bg-gradient-primary" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-semibold leading-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>}
    </div>
  );
}
