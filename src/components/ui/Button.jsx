export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}) {
  const baseClassName =
    "group inline-flex min-h-12 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-[0.16em] uppercase transition duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian";

  const variants = {
    primary:
      "bg-white text-obsidian shadow-glow hover:-translate-y-1 hover:bg-mist hover:shadow-[0_18px_55px_rgba(201,164,106,.25)]",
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
    <button type={type} onClick={onClick} className={composedClassName}>
      {children}
    </button>
  );
}
