interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
  align?: "start" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  align = "start",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const alignClasses =
    align === "center" ? "mx-auto text-center items-center" : "text-start items-start";

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses}`}>
      <div className="inline-flex items-center gap-2.5 mb-3">
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-1"
        >
          <span className="h-2.5 w-2.5 rounded-xs bg-yellow" />
          <span className="h-2.5 w-5 rounded-xs bg-sky" />
        </span>
        <span
          className={`text-xs font-bold tracking-wider uppercase ${
            isDark ? "text-sky" : "text-navy"
          }`}
        >
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-display text-2xl sm:text-3xl lg:text-[2.15rem] leading-tight ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3 text-base leading-relaxed ${
            isDark ? "text-white/80" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
