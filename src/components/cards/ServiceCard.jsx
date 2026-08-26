export default function ServiceCard({ service }) {
  return (
    <article data-reveal className="surface-card glass-panel group rounded-[28px] p-6 transition duration-500 hover:-translate-y-2 hover:border-gold/25 hover:shadow-glow sm:p-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-sm font-semibold uppercase tracking-[0.2em] text-gold transition duration-500 group-hover:rotate-3 group-hover:scale-105">
        {service.icon}
      </div>
      <h3 className="mt-7 font-display text-2xl text-white">{service.title}</h3>
      <p className="mt-4 text-base leading-8 text-white/68">{service.description}</p>
    </article>
  );
}
