export interface Project {
  /** Used in the page address: /projects/<slug> */
  slug: string;
  title: string;
  category: string;
  /** Short description, also used by search engines */
  summary: string;
  /** What the product is and who uses it */
  context: string;
  /** What the owner did */
  contributions: string[];
  /** What the system had to handle */
  challenges: { title: string; text: string }[];
  features: string[];
  technologies: string[];
  /** Names from src/content/skills.ts, highlighted when a visitor chooses this project in the Skills section */
  skills: string[];
  diagram: ProjectDiagram;
}

/** The three layers of the simplified system drawing */
export interface ProjectDiagram {
  users: string[];
  backend: string[];
  services: string[];
}
