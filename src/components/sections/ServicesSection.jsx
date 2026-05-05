import ServiceCard from "../cards/ServiceCard";
import SectionHeading from "../ui/SectionHeading";

export default function ServicesSection({ serviceItems }) {
  return (
    <section className="py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Focus Areas"
          title="The areas I can contribute to as a developer intern."
          description="Practical frontend, backend, database, deployment, and team support skills developed through real project work."
          align="center"
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {serviceItems.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
