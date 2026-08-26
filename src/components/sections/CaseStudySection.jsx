import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";

export default function CaseStudySection({ project, onOpenPreview }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <div data-reveal="scale" className="surface-card overflow-hidden rounded-[30px] border border-white/10 bg-gradient-to-br from-white/8 to-white/[0.03] shadow-card sm:rounded-[36px]">
          <div className="grid min-w-0 gap-0 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="p-8 sm:p-10 lg:p-12">
              <SectionHeading
                eyebrow="Case Study Preview"
                title={project.name}
                description={project.overview}
              />

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-gold">Problem Solved</p>
                  <p className="mt-3 text-sm leading-7 text-white/68">{project.problem}</p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-gold">Impact</p>
                  <p className="mt-3 text-sm leading-7 text-white/68">{project.impact}</p>
                </div>
              </div>

              <div className="mt-6 rounded-[24px] border border-white/10 bg-black/20 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-gold">Features Implemented</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/72"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button onClick={onOpenPreview}>Open Project Preview</Button>
                <Button href="#contact" variant="secondary">
                  Contact Me
                </Button>
              </div>
            </div>

            <div className="border-t border-white/10 p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
              <img
                src={project.image}
                alt={`${project.name} project preview`}
                className="h-72 w-full rounded-[28px] border border-white/10 object-cover shadow-card"
              />
              <div className="mt-6 rounded-[24px] border border-white/10 bg-black/20 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-gold">Tech Stack</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/68"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 rounded-[24px] border border-white/10 bg-black/20 p-5">
                <p className="text-xs uppercase tracking-[0.24em] text-gold">Challenge & Solution</p>
                <p className="mt-3 text-sm leading-7 text-white/68">{project.challenges}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
