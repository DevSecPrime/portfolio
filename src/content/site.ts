export const site = {
  name: "Aryan Rana",
  fullName: "Aryan Rajeshkumar Rana",
  jobTitle: "Backend Software Engineer",
  headline: "I build the part of the app you never see.",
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

/** Menu links. Each one points to a section of the home page. */
export const navigation = [
  { label: "About", sectionId: "about" },
  { label: "Experience", sectionId: "experience" },
  { label: "Projects", sectionId: "projects" },
  { label: "Skills", sectionId: "skills" },
  { label: "Contact", sectionId: "contact" },
] as const;
