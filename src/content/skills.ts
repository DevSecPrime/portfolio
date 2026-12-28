import type { SkillGroup } from "@/features/skills";

export const skillGroups: SkillGroup[] = [
  { title: "Programming", skills: ["JavaScript", "TypeScript"] },
  {
    title: "Backend",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "REST APIs",
      "Socket.IO",
      "WebSockets",
      "Cron Jobs",
    ],
  },
  {
    title: "Databases",
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "TypeORM",
      "Database Design",
      "SQL Optimization",
      "Indexing",
    ],
  },
  {
    title: "Authentication and security",
    skills: ["JWT", "Passport.js", "OAuth", "Role-Based Access Control"],
  },
  {
    title: "Integrations",
    skills: [
      "Stripe",
      "Razorpay",
      "Agora SDK",
      "Apple Login",
      "Google Login",
      "OTP",
      "Push Notifications",
      "In-App Purchases",
    ],
  },
  { title: "Server", skills: ["PM2", "Linux", "Nginx"] },
  {
    title: "Development tools",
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
  {
    title: "AI tools",
    skills: ["ChatGPT", "Claude", "Google Gemini", "Cursor AI", "GitHub Copilot"],
  },
];
