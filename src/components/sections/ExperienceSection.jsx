import TimelineCard from "../cards/TimelineCard";
import SectionHeading from "../ui/SectionHeading";

export default function ExperienceSection({ experienceItems }) {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Growth"
          title="Practical full-stack learning through deployed projects."
          description="A clear view of what I have built, what I am currently improving, and the kind of internship work I am ready to support."
        />

        <div className="mt-12 space-y-6">
          {experienceItems.map((item) => (
            <TimelineCard key={`${item.title}-${item.period}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
