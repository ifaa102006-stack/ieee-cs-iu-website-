interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  badgeText?: string;
}

export function PageHero({ eyebrow, title, subtitle, badgeText }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy bg-tech-grid-dark text-white border-b border-sky/25">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -end-20 h-64 w-64 rounded-full border border-sky/20 bg-sky/5"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow px-3 py-1 text-xs font-bold tracking-wide text-navy uppercase">
            {eyebrow}
          </span>
          {badgeText && (
            <span className="inline-flex items-center rounded-full border border-sky/40 bg-navy-deep/70 px-3 py-1 text-xs font-semibold text-sky">
              {badgeText}
            </span>
          )}
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white max-w-3xl leading-[1.12]">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/82 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
        <div aria-hidden="true" className="mt-8 flex items-center gap-2">
          <span className="h-1.5 w-14 rounded-full bg-yellow" />
          <span className="h-1.5 w-10 rounded-full bg-sky" />
          <span className="h-1.5 w-6 rounded-full bg-white/30" />
        </div>
      </div>
    </section>
  );
}
