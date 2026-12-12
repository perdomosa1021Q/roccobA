const base =
  "inline-flex items-center justify-center rounded-none px-7 py-3.5 font-display text-sm font-bold uppercase tracking-wider transition-colors duration-300 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50";

const variants = {
  primary: "bg-brand text-paper hover:bg-paper hover:text-ink",
  secondary: "border border-paper/30 text-paper hover:border-brand hover:text-brand",
};

export default function Button({ href, variant = "primary", children, className = "", ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
