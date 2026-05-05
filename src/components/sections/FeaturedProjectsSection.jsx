import ProjectCard from "../cards/ProjectCard";
import SectionHeading from "../ui/SectionHeading";

export default function FeaturedProjectsSection({ projects, onSelectProject }) {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <div className="section-shell">
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Project"
            title="A deployed full-stack build with real application structure."
            description="This project shows frontend implementation, backend API work, database integration, media uploads, role-based access, and production deployment."
          />
          <p className="max-w-md text-sm uppercase tracking-[0.24em] text-white/45">
            Live on Vercel with backend services deployed separately.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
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
