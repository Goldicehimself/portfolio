export default function ProjectModal({
  project,
  relatedProjects,
  onClose,
  onSelectRelated,
}) {
  if (!project) {
    return null;
  }

  return (
    <div onMouseDown={(event) => event.target === event.currentTarget && onClose()} className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-4">
      <div role="dialog" aria-modal="true" aria-labelledby="project-modal-title" className="relative max-h-[94vh] w-full max-w-6xl animate-[fade-in_.25s_ease-out] overflow-hidden rounded-[24px] border border-white/10 bg-carbon shadow-glow sm:rounded-[32px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/35 text-xl text-white transition hover:border-gold/50"
        >
          x
        </button>

        <div className="grid max-h-[92vh] overflow-y-auto lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-h-[340px] bg-black/30">
            <img
              src={project.image}
              alt={`${project.name} expanded project preview`}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="p-8 sm:p-10">
            <p className="text-xs uppercase tracking-[0.3em] text-gold">{project.category}</p>
            <h3 id="project-modal-title" className="mt-4 font-display text-4xl text-white sm:text-5xl">
              {project.name}
            </h3>
            <div className="mt-5 flex flex-wrap gap-3 text-sm text-white/58">
              <span className="rounded-full border border-white/10 px-4 py-2">
                {project.role}
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2">
                {project.period}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian transition hover:bg-mist"
                >
                  Live Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-gold/40 hover:bg-white/10"
                >
                  GitHub
                </a>
              )}
              {project.videoUrl && (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 bg-transparent px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/72 transition hover:border-white/30 hover:text-white"
                >
                  Demo Video
                </a>
              )}
            </div>

            <div className="mt-8 space-y-6 text-base leading-8 text-white/72">
              <p>
                <span className="text-white">Overview:</span> {project.overview}
              </p>
              <p>
                <span className="text-white">Problem:</span> {project.problem}
              </p>
              <p>
                <span className="text-white">Solution:</span> {project.solution}
              </p>
              <p>
                <span className="text-white">Impact:</span> {project.impact}
              </p>
            </div>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.28em] text-gold">Tech Stack</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {project.stack.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/68"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {project.screenshots?.length > 0 && (
              <div className="mt-10">
                <p className="text-xs uppercase tracking-[0.28em] text-gold">Screenshots</p>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {project.screenshots.map((screenshot) => (
                    <a
                      key={screenshot}
                      href={screenshot}
                      target="_blank"
                      rel="noreferrer"
                      className="overflow-hidden rounded-[18px] border border-white/10 transition hover:border-gold/40"
                    >
                      <img
                        src={screenshot}
                        alt={`${project.name} screenshot`}
                        className="h-24 w-full object-cover"
                      />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {relatedProjects.length > 0 && (
              <div className="mt-10">
                <p className="text-xs uppercase tracking-[0.28em] text-gold">Related Projects</p>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {relatedProjects.map((relatedProject) => (
                    <button
                      key={relatedProject.id}
                      type="button"
                      onClick={() => onSelectRelated(relatedProject)}
                      className="overflow-hidden rounded-[20px] border border-white/10 transition hover:border-gold/40"
                    >
                      <img
                        src={relatedProject.image}
                        alt={`${relatedProject.name} related project`}
                        className="h-24 w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
