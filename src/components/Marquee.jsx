import { services } from "../data.js";

// Decorative ribbon of service names between the hero and the services list.
export default function Marquee() {
  const items = [...services, ...services];
  return (
    <div aria-hidden="true" className="relative overflow-hidden border-y border-paper/10 bg-ink py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink to-transparent" />
      <div className="marquee-track flex w-max items-center">
        {items.map((service, i) => (
          <span key={`${service.id}-${i}`} className="flex items-center">
            <span className="whitespace-nowrap px-10 font-display text-2xl font-bold uppercase tracking-tight text-paper/80 md:text-3xl">
              {service.title}
            </span>
            <span className="text-brand">
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="currentColor"><path d="M6 0l1.6 4.4L12 6l-4.4 1.6L6 12l-1.6-4.4L0 6l4.4-1.6z" /></svg>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
