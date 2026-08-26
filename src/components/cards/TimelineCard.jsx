export default function TimelineCard({ item }) {
  return (
    <article data-reveal className="surface-card relative rounded-[28px] border border-white/10 bg-white/5 p-6 shadow-card transition duration-500 hover:border-gold/25 sm:p-8">
      <div className="absolute left-0 top-8 h-px w-12 bg-gold/40" />
      <p className="ml-12 text-xs uppercase tracking-[0.28em] text-gold">{item.period}</p>
      <h3 className="mt-5 font-display text-3xl text-white">{item.title}</h3>
      <p className="mt-2 text-sm uppercase tracking-[0.18em] text-white/45">{item.company}</p>
      <div className="mt-6 space-y-4 text-sm leading-7 text-white/68">
        {item.points.map((point) => (
          <p key={point}>{point}</p>
        ))}
      </div>
    </article>
  );
}
