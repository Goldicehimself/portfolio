export default function ProjectCard({ project, onSelectProject }) {
  return (
    <article data-reveal="scale" className="surface-card group overflow-hidden rounded-[30px] border border-white/10 bg-white/5 shadow-card transition duration-500 hover:-translate-y-2 hover:border-gold/25 hover:shadow-glow">
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={`${project.name} dashboard preview`}
          className="h-56 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-64"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent transition duration-500 group-hover:from-black/70" />
        <div className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs uppercase tracking-[0.18em] text-mist/80 backdrop-blur">
          {project.category}
        </div>
      </div>

      <div className="p-6 sm:p-7">
        <div>
          <h3 className="font-display text-3xl text-white">{project.name}</h3>
          <p className="mt-2 text-sm uppercase tracking-[0.18em] text-white/45">
            {project.role} / {project.period}
          </p>
        </div>

        <p className="mt-5 text-sm leading-7 text-white/68">{project.overview}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.14em] text-white/68"
            >
              {item}
            </span>
          ))}
        </div>

        <ul className="mt-6 space-y-2 text-sm text-white/62">
          {project.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian transition hover:bg-mist"
            >
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-gold/40 hover:bg-white/10"
            >
              GitHub
            </a>
          )}
          <button
            type="button"
            onClick={() => onSelectProject(project)}
            className="inline-flex items-center rounded-full border border-white/15 bg-transparent px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/72 transition hover:border-white/30 hover:text-white"
          >
            Case Study
          </button>
        </div>
      </div>
    </article>
  );
}
