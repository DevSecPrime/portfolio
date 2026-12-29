import type { Project } from "@/features/projects";

export const projects: Project[] = [
  {
    slug: "drive2deliver",
    title: "Drive2Deliver",
    category: "On-demand multi-vendor delivery platform",
    summary:
      "The backend of a marketplace and delivery platform for construction materials, from the product list to payment.",
    context:
      "Drive2Deliver connects customers, suppliers, vendors and delivery partners. Construction materials are listed, ordered, assigned to a driver, scheduled and paid for on one platform.",
    contributions: [
      "Designed and built REST APIs for products, orders, vendors, driver assignment, delivery scheduling and payments.",
      "Added real-time order updates, push notifications and automated workflows with Socket.IO and cron jobs.",
      "Integrated Stripe for payment processing.",
      "Contributed to bulk product upload that uses the OpenAI and DeepSeek APIs to process product data.",
      "Worked on database schema design, SQL query optimization and a modular backend structure.",
    ],
    challenges: [
      {
        title: "Four kinds of users, one order",
        text: "Customers, suppliers, vendors and delivery partners all take part in the same order lifecycle.",
      },
      {
        title: "Status that changes live",
        text: "Order updates go out in real time through Socket.IO and push notifications.",
      },
      {
        title: "Products added in bulk",
        text: "Bulk upload uses AI to automate the processing of product data.",
      },
    ],
    features: [
      "Product management",
      "Order lifecycle",
      "Vendor operations",
      "Driver assignment",
      "Delivery scheduling",
      "Payments",
      "Push notifications",
      "AI bulk product upload",
    ],
    technologies: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Socket.IO",
      "Stripe",
      "Deeplink",
      "Cron jobs",
      "OpenAI API",
      "DeepSeek API",
    ],
    skills: [
      "TypeScript",
      "NestJS",
      "REST APIs",
      "Socket.IO",
      "Cron jobs",
      "PostgreSQL",
      "Database design",
      "Query optimization",
      "Stripe",
      "Push notifications",
    ],
    diagram: {
      users: ["Customers", "Suppliers", "Vendors", "Delivery partners"],
      backend: ["NestJS REST APIs", "Socket.IO updates", "Cron jobs"],
      services: ["PostgreSQL", "Stripe", "OpenAI and DeepSeek", "Push notifications"],
    },
  },
  {
    slug: "simo",
    title: "SIMO",
    category: "Mentorship and professional networking platform",
    summary:
      "The backend of a platform where mentors and mentees meet, talk by chat, audio or video, and manage subscriptions.",
    context:
      "SIMO brings mentors and mentees together. People join, build a profile, get personalized recommendations and talk to each other inside the platform.",
    contributions: [
      "Built REST APIs for onboarding, profiles, mentor and mentee role switching, and personalized recommendations.",
      "Integrated the Agora SDK for real-time chat, audio and video.",
      "Integrated Stripe for payments and subscription management.",
      "Implemented secure authentication with JWT.",
      "Managed database operations with MySQL and TypeORM.",
    ],
    challenges: [
      {
        title: "One person, two roles",
        text: "The same user can switch between being a mentor and being a mentee.",
      },
      {
        title: "Conversations in real time",
        text: "Chat, audio and video all run through the Agora SDK.",
      },
      {
        title: "Payments that repeat",
        text: "Stripe handles subscriptions as well as payments.",
      },
    ],
    features: [
      "Mentor and mentee onboarding",
      "Role switching",
      "Profile management",
      "Personalized recommendations",
      "Chat, audio and video",
      "Payments and subscriptions",
    ],
    technologies: [
      "Node.js",
      "NestJS",
      "TypeScript",
      "MySQL",
      "TypeORM",
      "Stripe",
      "Agora SDK",
      "JWT",
    ],
    skills: [
      "TypeScript",
      "Node.js",
      "NestJS",
      "REST APIs",
      "MySQL",
      "TypeORM",
      "JWT",
      "Stripe",
      "Agora SDK",
    ],
    diagram: {
      users: ["Mentors", "Mentees"],
      backend: ["NestJS REST APIs", "JWT authentication", "Role switching"],
      services: ["MySQL with TypeORM", "Stripe", "Agora SDK"],
    },
  },
];
