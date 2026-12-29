export const site = {
  name: "Aryan Rana",
  /** The name written by sound. A small signature in the footer. */
  japaneseName: "アーリアン・ラナ",
  fullName: "Aryan Rajeshkumar Rana",
  jobTitle: "Backend Software Engineer",
  headline: "I build the part of the app you never see.",
  /** The oversized word behind the portrait, in both scripts. It is a picture made of type, not a sentence. */
  heroWord: { english: "Backend", japanese: "バックエンド" },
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

/** Main menu links, in page order. Each one is a section of the home page. */
export const navigation = [
  { label: "About", sectionId: "about" },
  { label: "Skills", sectionId: "skills" },
  { label: "Process", sectionId: "process" },
  { label: "Projects", sectionId: "projects" },
  { label: "Services", sectionId: "services" },
  { label: "Experience", sectionId: "experience" },
  { label: "Learning", sectionId: "learning" },
  { label: "Contact", sectionId: "contact" },
] as const;

/** Short facts in the opening. */
export const heroFacts = [
  { label: "Role", value: site.jobTitle },
  { label: "Experience", value: "2+ years in production" },
  { label: "Based in", value: "Surat, India" },
];

/** The opening counts too, so no menu item is marked while the visitor is still at the top. */
export const homeSectionIds: readonly string[] = [
  "hero",
  ...navigation.map(({ sectionId }) => sectionId),
];

/** The heading of each section and its short Japanese label, which says the same thing. */
export const sectionHeadings = {
  about: { title: "The strength under the floor", label: "About me", japanese: "自己紹介" },
  skills: { title: "What I build with", label: "Skills", japanese: "技術" },
  process: { title: "How I engineer", label: "Process", japanese: "工程" },
  projects: { title: "Featured projects", label: "Work", japanese: "作品" },
  services: { title: "What I can help with", label: "Services", japanese: "お手伝い" },
  experience: { title: "Where I’ve worked", label: "Experience", japanese: "経験" },
  learning: { title: "Still climbing", label: "Learning", japanese: "学び" },
  interests: { title: "Beyond code", label: "Interests", japanese: "趣味" },
  contact: { title: "Have a system to build? Let’s talk.", label: "Contact", japanese: "連絡" },
} as const;
