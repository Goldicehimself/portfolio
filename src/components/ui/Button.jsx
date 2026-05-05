export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
}) {
  const baseClassName =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-[0.18em] uppercase transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian";

  const variants = {
    primary:
      "bg-white text-obsidian shadow-glow hover:-translate-y-0.5 hover:bg-mist",
    secondary:
      "border border-white/15 bg-white/5 text-white hover:-translate-y-0.5 hover:border-gold/40 hover:bg-white/10",
    ghost:
      "text-mist hover:text-white",
  };

  const composedClassName = `${baseClassName} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={composedClassName}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={composedClassName}>
      {children}
    </button>
  );
}
