export const site = {
  name: "Aryan Rana",
  /** Shown in the header wordmark. */
  brandName: "アーリアン・ラナ",
  fullName: "Aryan Rajeshkumar Rana",
  jobTitle: "Backend Software Engineer",
  headline: "I build the part of the app you never see.",
  /** The words of the headline that are drawn as a neon outline. They must appear in the headline. */
  headlineGlow: "never see",
  intro:
    "I’m Aryan Rana, a backend software engineer in Surat, India. I build APIs, databases and real-time systems with Node.js, NestJS and TypeScript.",
  description:
    "Aryan Rana is a backend software engineer in Surat, India, working with Node.js, NestJS, TypeScript and SQL databases.",
  email: "ranaaryan620@gmail.com",
  githubUrl: "https://github.com/DevSecPrime",
  linkedinUrl: "https://www.linkedin.com/in/aryanrana733",
  /**
   * Address of the public resume, for example "/aryan-rana-resume.pdf" for a file in public/.
   * The download link stays hidden while this is null. The file must not show a phone number or date of birth.
   */
  resumeUrl: null as string | null,
};

export type HomeSectionNav = { label: string; sectionId: string };
export type PageNav = { label: string; href: string };
export type NavItem = HomeSectionNav | PageNav;

/** Main menu links. Section items point to the home page; Contact opens `/contact`. */
export const navigation: readonly NavItem[] = [
  { label: "Home", sectionId: "hero" },
  { label: "About", sectionId: "about" },
  { label: "Experience", sectionId: "experience" },
  { label: "Projects", sectionId: "projects" },
  { label: "Skills", sectionId: "skills" },
  { label: "Services", sectionId: "services" },
  { label: "Contact", href: "/contact" },
];

export function navHref(item: NavItem): string {
  return "href" in item ? item.href : `/#${item.sectionId}`;
}

export const homeSectionIds: readonly string[] = navigation
  .filter((item): item is HomeSectionNav => "sectionId" in item)
  .map(({ sectionId }) => sectionId);
