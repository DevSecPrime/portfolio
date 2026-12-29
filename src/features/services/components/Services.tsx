import { Section } from "@/components/ui/Section";
import { serviceOfferings, servicesIntro } from "@/content/services";
import { ServiceGrid } from "./ServiceGrid";

export function Services() {
  return (
    <Section
      id="services"
      title="Services"
      accent="energy"
      mark="業"
      className="bg-[radial-gradient(55%_45%_at_100%_0%,rgb(170_120_255/0.12),transparent)]"
    >
      <p className="mt-5 max-w-[52ch] text-lg text-pretty text-muted">{servicesIntro}</p>
      <ServiceGrid items={serviceOfferings} />
    </Section>
  );
}
