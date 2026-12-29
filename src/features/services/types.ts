/** Which sign is printed on the curtain */
export type ServiceSign = "api" | "database" | "live" | "coin" | "key" | "ai";

export interface Service {
  /** Used in the page address: /services/<slug> */
  slug: string;
  title: string;
  sign: ServiceSign;
  /** Short description, also used by search engines */
  summary: string;
  /** What the client gets */
  benefits: string[];
  /** How the owner works on it, in order */
  steps: { title: string; text: string }[];
  tools: string[];
  /** Where the owner has done this before. The slug is the one of a project */
  proof: { projectSlug: string; text: string }[];
}
