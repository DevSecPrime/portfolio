import type { ProcessStep } from "@/features/process";

export const processSteps: ProcessStep[] = [
  {
    title: "Understand the requirements",
    text: "Who uses it, what they need to do, and what must never go wrong.",
  },
  {
    title: "Plan the architecture",
    text: "Split the system into clear modules and decide how they talk to each other.",
  },
  {
    title: "Design the database",
    text: "Tables, relations and indexes that match how the data is really used.",
  },
  {
    title: "Develop the APIs",
    text: "Predictable endpoints with checked input, so the frontend can rely on them.",
  },
  {
    title: "Implement the business logic",
    text: "Orders, roles, payments and schedules: the rules that make the product work.",
  },
  {
    title: "Validate and test",
    text: "Try the normal path, then the strange ones that real users will find.",
  },
  {
    title: "Optimize performance",
    text: "Find the slow query, fix the cause and measure again.",
  },
  {
    title: "Deploy and maintain",
    text: "Ship it, watch it, debug it and keep improving it.",
  },
];
