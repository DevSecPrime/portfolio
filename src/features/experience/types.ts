export interface Experience {
  company: string;
  role: string;
  /** Text shown to visitors, for example "Jan 2024 – Present" */
  period: string;
  location: string;
  /** What the owner did there, grouped by kind of work */
  duties: { title: string; items: string[] }[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  location: string;
  result: string;
}
