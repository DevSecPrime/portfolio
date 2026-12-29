import type { Metadata } from "next";
import { ContactPage } from "@/features/contact";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: `Contact ${site.name}, ${site.jobTitle}. Send a message or find email and profile links.`,
  path: "/contact",
});

export default function ContactRoute() {
  return (
    <ContactPage
      name={site.name}
      jobTitle={site.jobTitle}
      location="Surat, India"
      email={site.email}
      githubUrl={site.githubUrl}
      linkedinUrl={site.linkedinUrl}
      resumeUrl={site.resumeUrl}
    />
  );
}
