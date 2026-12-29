import type { Metadata } from "next";
import { about } from "@/content/about";
import { education, experience } from "@/content/experience";
import { interests } from "@/content/interests";
import { learningGroups } from "@/content/learning";
import { processSteps } from "@/content/process";
import { heroFacts, sectionHeadings, site } from "@/content/site";
import { services } from "@/content/services";
import { skillGroups } from "@/content/skills";
import { About } from "@/features/about";
import { Contact } from "@/features/contact";
import { ExperienceTimeline } from "@/features/experience";
import { Hero } from "@/features/hero";
import { Interests } from "@/features/interests";
import { Learning } from "@/features/learning";
import { Process } from "@/features/process";
import { getProjects, ProjectShowcase } from "@/features/projects";
import { Services } from "@/features/services";
import { Skills } from "@/features/skills";
import { createPersonJsonLd } from "@/lib/structuredData";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const projects = getProjects();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: createPersonJsonLd() }}
      />
      <Hero
        name={site.name}
        headline={site.headline}
        intro={site.intro}
        word={site.heroWord}
        facts={heroFacts}
      />
      <About heading={sectionHeadings.about} content={about} />
      <Skills heading={sectionHeadings.skills} groups={skillGroups} filters={projects} />
      <Process heading={sectionHeadings.process} steps={processSteps} />
      <ProjectShowcase heading={sectionHeadings.projects} projects={projects} />
      <Services heading={sectionHeadings.services} services={services} />
      <ExperienceTimeline
        heading={sectionHeadings.experience}
        experience={experience}
        education={education}
      />
      <Learning heading={sectionHeadings.learning} groups={learningGroups} />
      <Interests heading={sectionHeadings.interests} interests={interests} />
      <Contact heading={sectionHeadings.contact} {...site} />
    </>
  );
}
