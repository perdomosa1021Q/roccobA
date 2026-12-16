import Section from "./Section.jsx";
import { services } from "../data.js";

const icons = {
  "ai-automation": (
    <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1M9 9h6v6H9z" />
  ),
  "ai-chatbots": (
    <path d="M4 5h16v11H9l-5 4V5z M8 9h8M8 12h5" />
  ),
  "custom-web-development": (
    <path d="M3 5h18v14H3z M3 9h18M7 7h.01M10 7h.01M13 7h.01" />
  ),
  "workflow-automation": (
    <path d="M5 5h5v5H5zM14 5h5v5h-5zM9.5 17.5h5v-5M12 10v2.5M7.5 10v2.5M16.5 10v2.5M7.5 12.5h9" />
  ),
  "crm-integrations": (
    <path d="M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
  ),
};

function Icon({ id }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-7 w-7 text-paper/80 transition-colors duration-300 group-hover:text-brand"
    >
      {icons[id]}
    </svg>
  );
}

// Feed the cursor position to the CSS spotlight on each service row.
function trackSpotlight(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

export default function Services() {
  return (
    <Section id="services" index="01" eyebrow="Services" title="What we build for your business">
      <ul className="divide-y divide-paper/10 border-y border-paper/10">
        {services.map((service, index) => (
          <li key={service.id} data-reveal style={{ "--reveal-delay": `${index * 70}ms` }} onMouseMove={trackSpotlight} className="spotlight group relative">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-brand transition-transform duration-500 group-hover:scale-y-100"
            />
            <article className="grid gap-6 py-10 transition-colors duration-500 hover:bg-gradient-to-r hover:from-paper/[0.03] hover:to-transparent md:grid-cols-[auto_1fr_2fr] md:items-start md:gap-12 md:px-6 md:py-12">
              <div className="flex items-center gap-6 md:block">
                <span className="icon-frame flex h-14 w-14 items-center justify-center border border-paper/15 transition-[color,border-color,background-color,box-shadow] duration-300 group-hover:border-brand/70 group-hover:bg-brand/5">
                  <Icon id={service.id} />
                </span>
                <span className="font-display text-sm tabular-nums text-paper/40 transition-colors group-hover:text-brand md:mt-5 md:block">
                  0{index + 1} / 0{services.length}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight transition-[color,text-shadow] duration-300 group-hover:text-brand md:pt-3 md:text-3xl">
                {service.title}
              </h3>
              <div className="md:pt-3">
                <p className="leading-relaxed text-paper/65">{service.description}</p>
                <dl className="mt-6 grid gap-4 border-t border-paper/10 pt-6 sm:grid-cols-2">
                  <div>
                    <dt className="font-display text-xs uppercase tracking-[0.2em] text-brand">Benefit</dt>
                    <dd className="mt-2 leading-relaxed text-paper">{service.benefit}</dd>
                  </div>
                  <div>
                    <dt className="font-display text-xs uppercase tracking-[0.2em] text-brand">Process</dt>
                    <dd className="mt-2 leading-relaxed text-paper/65">{service.process}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
