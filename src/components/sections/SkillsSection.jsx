import SectionHeading from "../ui/SectionHeading";

export default function SkillsSection({ skillsByCategory }) {
  return (
    <section id="skills" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Tech Stack"
          title="A practical toolkit for shipping modern full-stack products."
          description="Structured by the way I build: frontend systems, backend services, databases, deployment, and the tools that support fast, reliable execution."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillsByCategory.map((group) => (
            <article
              key={group.title}
              data-reveal
              className="surface-card glass-panel rounded-[28px] p-6 transition duration-500 hover:-translate-y-2 hover:border-gold/25 hover:shadow-glow sm:p-8"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-gold">{group.label}</p>
              <h3 className="mt-4 font-display text-3xl text-white">{group.title}</h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-white/72"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
