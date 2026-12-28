import { experience } from "@/content/experience";
import { ExperienceList } from "@/features/experience";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Experience",
  description: "Companies I have worked with and what I did there.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <h1>Experience</h1>
      <ExperienceList experience={experience} />
    </>
  );
}
