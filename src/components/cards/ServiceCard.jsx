export default function ServiceCard({ service }) {
  return (
    <article className="glass-panel rounded-[28px] p-6 transition duration-300 hover:-translate-y-1 sm:p-8">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/25 bg-gold/10 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
        {service.icon}
      </div>
      <h3 className="mt-7 font-display text-2xl text-white">{service.title}</h3>
      <p className="mt-4 text-base leading-8 text-white/68">{service.description}</p>
    </article>
  );
}
