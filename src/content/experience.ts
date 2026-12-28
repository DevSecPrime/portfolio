import type { Education, Experience } from "@/features/experience";

export const experience: Experience[] = [
  {
    company: "Uniqual ITech",
    role: "Software Developer",
    period: "August 2024 – Present",
    location: "Surat, India",
    duties: [
      {
        title: "Backend and business logic",
        items: [
          "Develop and maintain backend modules for production projects.",
          "Implement complex business logic and manage application workflows.",
          "Build authentication and authorization.",
        ],
      },
      {
        title: "Databases",
        items: ["Design database schemas.", "Optimize queries in PostgreSQL, MySQL and MongoDB."],
      },
      {
        title: "Integrations and real time",
        items: [
          "Integrate payment gateways.",
          "Build real-time communication with Socket.IO.",
          "Contribute to AI-assisted product data processing with the OpenAI and DeepSeek APIs.",
        ],
      },
      {
        title: "Teamwork",
        items: [
          "Debug production issues and improve existing systems.",
          "Work with frontend developers and cross-functional teams.",
          "Mentor junior developers.",
        ],
      },
    ],
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Engineering, Computer Engineering",
    school: "C. K. Pithawala College of Engineering & Technology (GTU)",
    period: "2020 – 2024",
    location: "Surat, India",
    result: "CGPA 7.89",
  },
];
