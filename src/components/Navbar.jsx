import { useEffect, useRef, useState } from "react";
import Logo from "./Logo.jsx";
import Button from "./Button.jsx";

const links = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const progressRef = useRef(null);

  // Solid background after scrolling, plus a thin red reading-progress bar.
  useEffect(() => {
    let frame = null;
    const update = () => {
      frame = null;
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    const onScroll = () => {
      if (frame === null) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Highlight the link of the section currently in view.
  useEffect(() => {
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean);
    if (!("IntersectionObserver" in window) || sections.length === 0) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${
        scrolled || open ? "border-paper/10 bg-ink/85 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Logo />

        <ul className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active === link.href ? "true" : undefined}
                className={`link-underline font-display text-sm uppercase tracking-wider transition-colors hover:text-paper ${
                  active === link.href ? "text-paper" : "text-paper/60"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href="#contact" className="px-5 py-2.5 text-xs" arrow>
            Start a Project
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className={`h-0.5 w-6 bg-paper transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-paper transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-paper transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px">
        <div ref={progressRef} className="h-full origin-left scale-x-0 bg-brand" />
      </div>

      {open && (
        <ul id="mobile-menu" className="border-t border-paper/10 bg-ink px-6 py-6 md:hidden">
          {links.map((link, i) => (
            <li key={link.href} className="border-b border-paper/5 last:border-none">
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4 font-display text-2xl font-bold uppercase tracking-tight transition-colors hover:text-brand"
              >
                {link.label}
                <span className="font-display text-xs text-paper/40">0{i + 1}</span>
              </a>
            </li>
          ))}
          <li className="pt-6">
            <Button href="#contact" onClick={() => setOpen(false)} className="w-full" arrow>
              Start a Project
            </Button>
          </li>
        </ul>
      )}
    </header>
  );
}
