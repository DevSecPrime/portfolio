import { site } from "@/content/site";
import { siteUrl } from "@/lib/env";

/** Describes the owner to search engines. Only public details belong here. */
export function createPersonJsonLd(): string {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    jobTitle: site.jobTitle,
    email: `mailto:${site.email}`,
    url: siteUrl ?? undefined,
    sameAs: [site.githubUrl, site.linkedinUrl],
    address: { "@type": "PostalAddress", addressLocality: "Surat", addressCountry: "IN" },
  };

  // "<" could close the script tag early, so it is written as a code instead.
  return JSON.stringify(person).replace(/</g, "\\u003c");
}
