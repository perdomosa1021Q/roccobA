export default function Section({ id, eyebrow, title, children, className = "" }) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`relative py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl px-6">
        <header className="mb-14 max-w-2xl">
          {eyebrow && (
            <p className="mb-4 font-display text-sm uppercase tracking-[0.2em] text-brand">{eyebrow}</p>
          )}
          <h2 id={headingId} className="font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            {title}
          </h2>
        </header>
        {children}
      </div>
    </section>
  );
}
