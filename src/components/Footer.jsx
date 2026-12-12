import Logo from "./Logo.jsx";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "";

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-paper/60">
          <a href="#services" className="transition-colors hover:text-brand">Services</a>
          <a href="#about" className="transition-colors hover:text-brand">About</a>
          <a href="#faq" className="transition-colors hover:text-brand">FAQ</a>
          <a href="#contact" className="transition-colors hover:text-brand">Contact</a>
          {contactEmail && (
            <a href={`mailto:${contactEmail}`} className="transition-colors hover:text-brand">{contactEmail}</a>
          )}
        </nav>
        <p className="text-sm text-paper/40">&copy; {new Date().getFullYear()} ROCCOB Agency. All rights reserved.</p>
      </div>
    </footer>
  );
}
