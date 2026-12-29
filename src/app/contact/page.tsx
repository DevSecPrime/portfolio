import type { Metadata } from "next";
import { ContactPage } from "@/features/contact";
import { site } from "@/content/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description: `Contact ${site.name}, ${site.jobTitle}. Send a message through the contact form.`,
  path: "/contact",
});

export default function ContactRoute() {
  return <ContactPage jobTitle={site.jobTitle} location="Surat, India" />;
}
