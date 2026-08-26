export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div data-reveal className={`max-w-2xl ${alignment}`}>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold">
        {eyebrow}
      </p>
      <h2 className="text-balance font-display text-3xl leading-[1.08] text-white sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-white/68 sm:text-lg">{description}</p>
    </div>
  );
}
