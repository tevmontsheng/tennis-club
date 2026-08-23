type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="flex items-center justify-center gap-3 text-[0.65rem] uppercase tracking-[0.35em] text-gold">
        <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
        {eyebrow}
        <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
      </p>
      <h2
        className={`mt-4 font-display text-3xl leading-snug md:text-4xl lg:text-[2.75rem] ${
          dark ? "text-cream" : "text-forest-deep"
        }`}
      >
        {title}
      </h2>
      <div
        className="mt-6 flex items-center justify-center gap-2"
        aria-hidden="true"
      >
        <span className="h-px w-12 bg-gold/50" />
        <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
        <span className="h-px w-12 bg-gold/50" />
      </div>
      {description && (
        <p
          className={`mt-6 leading-relaxed ${
            dark ? "text-cream/70" : "text-ink/70"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
