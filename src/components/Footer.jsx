import Logo from "./Logo.jsx";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-paper/10 pt-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-paper/60">
            <a href="#services" className="link-underline transition-colors hover:text-paper">Services</a>
            <a href="#about" className="link-underline transition-colors hover:text-paper">About</a>
            <a href="#faq" className="link-underline transition-colors hover:text-paper">FAQ</a>
            <a href="#contact" className="link-underline transition-colors hover:text-paper">Contact</a>
            {contactEmail && (
              <a href={`mailto:${contactEmail}`} className="link-underline transition-colors hover:text-paper">{contactEmail}</a>
            )}
          </nav>
          <a
            href="#home"
            className="group flex items-center gap-3 font-display text-xs uppercase tracking-[0.2em] text-paper/60 transition-colors hover:text-brand"
          >
            Back to top
            <span className="flex h-9 w-9 items-center justify-center border border-paper/20 transition-colors group-hover:border-brand">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                <path d="M8 13V3M4 7l4-4 4 4" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      <p aria-hidden="true" className="text-outline mt-12 select-none whitespace-nowrap text-center font-display text-[20vw] font-bold leading-none tracking-tighter">
        ROCCOB
      </p>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-sm text-paper/40 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} ROCCOB Agency. All rights reserved.</p>
          <p>AI automation &amp; web development</p>
        </div>
      </div>
    </footer>
  );
}
