import type { RoadmapLevel } from "@/features/skills/types";

export const skillsRoadmapIntro =
  "How my backend stack connects — from language fundamentals through data, security, integrations, and shipping.";

/** Backend engineering roadmap shown at `/#skills`. */
export const skillsRoadmapLevels: readonly RoadmapLevel[] = [
  {
    id: "fundamentals",
    level: 1,
    title: "Programming fundamentals",
    branches: [{ id: "langs", title: "Languages", skills: ["JavaScript", "TypeScript"] }],
  },
  {
    id: "backend",
    level: 2,
    title: "Backend development",
    branches: [
      {
        id: "runtime",
        title: "Runtime and frameworks",
        skills: ["Node.js", "NestJS", "Express.js"],
      },
      {
        id: "api",
        title: "API and communication",
        skills: ["REST APIs", "WebSockets", "Socket.IO", "Cron Jobs"],
      },
    ],
  },
  {
    id: "database",
    level: 3,
    title: "Database engineering",
    branches: [
      {
        id: "db-tech",
        title: "Database technologies",
        skills: ["PostgreSQL", "MySQL", "MongoDB"],
      },
      {
        id: "db-arch",
        title: "Database architecture and ORM",
        skills: ["TypeORM", "Database Design", "SQL Optimization", "Indexing"],
      },
    ],
  },
  {
    id: "auth",
    level: 4,
    title: "Authentication and security",
    branches: [
      {
        id: "auth-core",
        title: "Identity and access",
        skills: ["JWT", "Passport.js", "OAuth", "Role-Based Access Control"],
      },
    ],
  },
  {
    id: "integrations",
    level: 5,
    title: "Third-party integrations",
    branches: [
      {
        id: "pay",
        title: "Payment integrations",
        skills: ["Stripe", "Razorpay"],
      },
      {
        id: "auth-int",
        title: "Authentication integrations",
        skills: ["Apple Login", "Google Login", "OTP"],
      },
      {
        id: "comms",
        title: "Communication and real-time services",
        skills: ["Agora SDK", "Push Notifications", "In-App Purchases"],
      },
    ],
  },
  {
    id: "server",
    level: 6,
    title: "Server and deployment",
    branches: [
      {
        id: "ops",
        title: "Server management",
        skills: ["Linux", "Nginx", "PM2"],
      },
    ],
  },
  {
    id: "tools",
    level: 7,
    title: "Development tools",
    branches: [
      {
        id: "tooling",
        title: "Workflow",
        skills: [
          "Git",
          "GitHub",
          "GitLab",
          "Swagger",
          "Postman",
          "VS Code",
          "Cursor IDE",
          "Antigravity",
        ],
      },
    ],
  },
  {
    id: "ai",
    level: 8,
    title: "AI and AI-assisted development",
    branches: [
      {
        id: "ai-tools",
        title: "Assistants and copilots",
        skills: ["ChatGPT", "Claude", "Google Gemini", "Cursor AI", "GitHub Copilot"],
      },
    ],
  },
] as const;

export function allRoadmapSkillNames(): string[] {
  return skillsRoadmapLevels.flatMap(({ branches }) => branches.flatMap(({ skills }) => skills));
}
