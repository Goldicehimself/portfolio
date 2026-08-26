import ProjectCard from "../cards/ProjectCard";
import SectionHeading from "../ui/SectionHeading";

export default function FeaturedProjectsSection({ projects, onSelectProject }) {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Projects"
            title="Deployed full-stack builds with real application structure."
            description="These projects show frontend implementation, backend API work, database integration, authentication, analytics, integrations, and production deployment."
          />
          <p className="max-w-md text-sm uppercase tracking-[0.24em] text-white/45">
            Live products with production frontend and backend workflows.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
