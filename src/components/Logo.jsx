import logo from "../assets/roccob-logo.png";

export default function Logo({ className = "" }) {
  return (
    <a href="#home" className={`inline-flex items-center ${className}`} aria-label="ROCCOB Agency home">
      <img
        src={logo}
        alt="ROCCOB Agency"
        width="800"
        height="533"
        className="h-12 w-auto transition-opacity duration-300 hover:opacity-80"
      />
    </a>
  );
}
