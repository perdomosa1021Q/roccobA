export default function Section({ id, index, eyebrow, title, intro, children, className = "" }) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`relative py-24 md:py-36 ${className}`}>
      <div className="mx-auto max-w-7xl px-6">
        <header data-reveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="mb-5 flex items-center gap-4 font-display text-sm uppercase tracking-[0.2em] text-brand">
                {index && <span className="text-paper/40">{index}</span>}
                <span aria-hidden="true" className="h-px w-10 bg-brand" />
                {eyebrow}
              </p>
            )}
            <h2 id={headingId} className="font-display text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              {title}
            </h2>
          </div>
          {intro && <p className="max-w-sm leading-relaxed text-paper/55 md:text-right">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
