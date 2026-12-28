import type { LearningGroup } from "@/features/learning";

export const learningGroups: LearningGroup[] = [
  { title: "Currently learning", topics: ["Docker", "Redis", "AWS", "CI/CD"] },
  {
    title: "Engineering concepts",
    topics: [
      "System design",
      "Scalable distributed systems",
      "Backend architecture",
      "Database optimization",
    ],
  },
  { title: "Want to explore", topics: ["DevOps and cloud", "Full-stack development"] },
  { title: "Future interests", topics: ["AI integration", "AI-assisted development"] },
];
