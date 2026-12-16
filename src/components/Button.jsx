const base =
  "btn-glow group/btn relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-none px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider transition-colors duration-300 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary: "bg-brand text-paper hover:text-ink",
  secondary: "border border-paper/30 text-paper hover:border-brand hover:text-brand",
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
      className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
    >
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

export default function Button({ href, variant = "primary", arrow = false, children, className = "", ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {variant === "primary" && (
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-left scale-x-0 bg-paper transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover/btn:scale-x-100 group-disabled/btn:scale-x-0"
        />
      )}
      <span aria-hidden="true" className="btn-shine" />
      <span className="relative">{children}</span>
      {arrow && <Arrow />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
