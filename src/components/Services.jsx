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
      className="h-10 w-10 text-paper/80 transition-colors duration-300 group-hover:text-brand"
    >
      {icons[id]}
    </svg>
  );
}

export default function Services() {
  return (
    <Section id="services" eyebrow="Services" title="What we build for your business">
      <ul className="divide-y divide-paper/10 border-y border-paper/10">
        {services.map((service, index) => (
          <li key={service.id} className="group">
            <article className="grid gap-6 py-10 transition-colors duration-300 hover:bg-paper/[0.02] md:grid-cols-[auto_1fr_2fr] md:items-start md:gap-12 md:px-4">
              <div className="flex items-center gap-6 md:block">
                <Icon id={service.id} />
                <span className="font-display text-sm text-paper/40 transition-colors group-hover:text-brand md:mt-4 md:block">
                  0{index + 1}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold transition-colors group-hover:text-brand md:pt-1">
                {service.title}
              </h3>
              <div className="md:pt-1">
                <p className="leading-relaxed text-paper/65">{service.description}</p>
                <p className="mt-4 text-paper">
                  <span className="mr-2 font-display text-xs uppercase tracking-[0.2em] text-brand">Benefit</span>
                  {service.benefit}
                </p>
                <p className="mt-4 text-paper/65">
                  <span className="mr-2 font-display text-xs uppercase tracking-[0.2em] text-brand">Process</span>
                  {service.process}
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
