import type { Metadata } from "next";
import { TechRibbons } from "@/components/motion/TechRibbons";
import { about } from "@/content/about";
import { education, experience } from "@/content/experience";
// import { interests } from "@/content/interests";
import { learningGroups } from "@/content/learning";
import { site } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { About } from "@/features/about";
import { ContactTeaser } from "@/features/contact";
import { ExperienceTimeline } from "@/features/experience";
import { Hero } from "@/features/hero";
// import { Interests } from "@/features/interests";
import { Learning } from "@/features/learning";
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
        jobTitle={site.jobTitle}
        headline={site.headline}
        headlineGlow={site.headlineGlow}
        intro={site.intro}
        githubUrl={site.githubUrl}
        linkedinUrl={site.linkedinUrl}
      />
      <About content={about} />
      <div className="h-14 md:h-24" />
      <ExperienceTimeline experience={experience} education={education} />
      <TechRibbons items={projects.map(({ technologies }) => technologies)} />
      <ProjectShowcase projects={projects} />
      <Skills groups={skillGroups} filters={projects} />
      <Services />
      <Learning groups={learningGroups} />
      {/* Beyond code — hidden for now; restore Interests import above when showing again */}
      {/* <Interests interests={interests} /> */}
      <ContactTeaser email={site.email} />
    </>
  );
}
