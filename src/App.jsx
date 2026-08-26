import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import SkillsSection from "./components/sections/SkillsSection";
import FeaturedProjectsSection from "./components/sections/FeaturedProjectsSection";
import CaseStudySection from "./components/sections/CaseStudySection";
import ExperienceSection from "./components/sections/ExperienceSection";
import ServicesSection from "./components/sections/ServicesSection";
import ContactSection from "./components/sections/ContactSection";
import ProjectModal from "./components/modals/ProjectModal";
import {
  caseStudyProjectId,
  experienceItems,
  projects,
  serviceItems,
  skillsByCategory,
} from "./data/portfolioData";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const featuredProjects = useMemo(
    () => projects.filter((project) => project.featured),
    [],
  );

  const caseStudyProject = useMemo(
    () => projects.find((project) => project.id === caseStudyProjectId),
    [],
  );

  useEffect(() => {
    const revealItems = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px" },
    );

    revealItems.forEach((item) => observer.observe(item));

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <div className="min-h-screen bg-obsidian text-white">
      <div className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-white/5">
        <span
          className="block h-full origin-left bg-gradient-to-r from-gold via-[#f5d7a5] to-teal transition-transform duration-150"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection skillsByCategory={skillsByCategory} />
        <FeaturedProjectsSection
          projects={featuredProjects}
          onSelectProject={setSelectedProject}
        />
        <CaseStudySection
          project={caseStudyProject}
          onOpenPreview={() => setSelectedProject(caseStudyProject)}
        />
        <ExperienceSection experienceItems={experienceItems} />
        <ServicesSection serviceItems={serviceItems} />
        <ContactSection />
      </main>
      <Footer />
      <ProjectModal
        project={selectedProject}
        relatedProjects={projects
          .filter((project) => project.id !== selectedProject?.id)
          .slice(0, 3)}
        onClose={() => setSelectedProject(null)}
        onSelectRelated={setSelectedProject}
      />
    </div>
  );
}
