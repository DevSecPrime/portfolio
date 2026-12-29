import type { Service } from "@/features/services";

/** Only work that the owner has really done. `proof` names the project where it happened. */
export const services: Service[] = [
  {
    slug: "backend-and-apis",
    title: "Backend and APIs",
    sign: "api",
    summary:
      "The server side of your product: clear REST APIs and the business logic that makes it work.",
    benefits: [
      "REST APIs that your web and mobile apps can rely on",
      "Business logic and workflows, such as orders, roles and schedules",
      "A backend in clear modules, so new features have a place to go",
      "Documented endpoints that your frontend team can try out",
    ],
    steps: [
      {
        title: "Listen",
        text: "We go through who uses the product and what each of them must do.",
      },
      { title: "Plan", text: "I split the system into modules and agree the endpoints with you." },
      { title: "Build", text: "I build it in small parts, so you can see and try it early." },
    ],
    tools: ["Node.js", "NestJS", "Express.js", "TypeScript", "REST APIs", "Swagger", "Cron jobs"],
    proof: [
      {
        projectSlug: "drive2deliver",
        text: "REST APIs for products, orders, vendors, driver assignment, scheduling and payments.",
      },
      {
        projectSlug: "simo",
        text: "REST APIs for onboarding, profiles, role switching and personalized recommendations.",
      },
    ],
  },
  {
    slug: "database-design",
    title: "Database design",
    sign: "database",
    summary: "A database that fits how your product is used, and queries that stay quick.",
    benefits: [
      "Tables, relations and indexes that match your real data",
      "Slow queries found and improved",
      "The right kind of database for the job, SQL or documents",
      "A structure that other developers can understand",
    ],
    steps: [
      { title: "Look", text: "I start with the data you have and the questions your app asks it." },
      { title: "Design", text: "I draw the schema and go through it with you before building." },
      { title: "Measure", text: "I check the queries, improve the slow ones and measure again." },
    ],
    tools: ["PostgreSQL", "MySQL", "MongoDB", "TypeORM", "Indexing", "Query optimization"],
    proof: [
      {
        projectSlug: "drive2deliver",
        text: "Schema design and SQL query optimization for a marketplace on PostgreSQL.",
      },
      { projectSlug: "simo", text: "Database work with MySQL and TypeORM." },
    ],
  },
  {
    slug: "real-time-features",
    title: "Real-time features",
    sign: "live",
    summary: "Live updates, chat, calls and notifications that reach people when things happen.",
    benefits: [
      "Status changes that appear without reloading",
      "Chat, audio and video inside your app",
      "Push notifications for the moments that matter",
      "Automatic jobs that run on a schedule",
    ],
    steps: [
      { title: "Choose", text: "We decide which moments need to be live, and which do not." },
      { title: "Connect", text: "I add the live channel to your existing backend and apps." },
      { title: "Try", text: "I test what happens when people go offline and come back." },
    ],
    tools: ["Socket.IO", "WebSockets", "Agora SDK", "Push notifications", "Cron jobs"],
    proof: [
      {
        projectSlug: "drive2deliver",
        text: "Live order updates and push notifications with Socket.IO and cron jobs.",
      },
      {
        projectSlug: "simo",
        text: "Chat, audio and video between mentors and mentees with Agora.",
      },
    ],
  },
  {
    slug: "payments",
    title: "Payments",
    sign: "coin",
    summary: "Payments and subscriptions connected to your product, from checkout to confirmation.",
    benefits: [
      "One-time payments and subscriptions",
      "Orders that change only when a payment is confirmed",
      "In-app purchases for mobile products",
      "Clear handling of failed payments",
    ],
    steps: [
      { title: "Map", text: "We write down every step, including refunds and failures." },
      { title: "Integrate", text: "I connect the payment provider to your orders or plans." },
      { title: "Test", text: "I go through each case in test mode before real money moves." },
    ],
    tools: ["Stripe", "Razorpay", "In-app purchases", "NestJS"],
    proof: [
      { projectSlug: "drive2deliver", text: "Stripe payments for orders on the marketplace." },
      { projectSlug: "simo", text: "Stripe payments and subscription management." },
    ],
  },
  {
    slug: "login-and-access",
    title: "Login and access",
    sign: "key",
    summary: "The right people get in, and each of them sees only what they should.",
    benefits: [
      "Login with email, one-time code, Google or Apple",
      "Roles and permissions for different kinds of users",
      "Protected API endpoints",
      "One account that can have more than one role",
    ],
    steps: [
      { title: "List", text: "We list every kind of user and what each may see and do." },
      {
        title: "Protect",
        text: "I add login and check permissions on the server for each request.",
      },
      { title: "Challenge", text: "I try to get in as the wrong user and close what I find." },
    ],
    tools: [
      "JWT",
      "Passport.js",
      "OAuth",
      "Role-based access",
      "Google login",
      "Apple login",
      "OTP",
    ],
    proof: [
      { projectSlug: "simo", text: "JWT authentication, and switching between mentor and mentee." },
    ],
  },
  {
    slug: "ai-in-your-product",
    title: "AI in your product",
    sign: "ai",
    summary: "AI models connected to your backend, to take over slow work with data.",
    benefits: [
      "AI models connected to your existing backend",
      "Product data processed in bulk instead of by hand",
      "Results in a fixed shape that your system can save",
      "An honest answer when plain code would do the job better",
    ],
    steps: [
      { title: "Question", text: "We check if AI is the right tool for the problem at all." },
      { title: "Sample", text: "I try it on a small part of your real data first." },
      { title: "Connect", text: "I build it into the backend and check the results it returns." },
    ],
    tools: ["OpenAI API", "DeepSeek API", "NestJS", "TypeScript"],
    proof: [
      {
        projectSlug: "drive2deliver",
        text: "Contributed to bulk product upload that processes product data with OpenAI and DeepSeek.",
      },
    ],
  },
];
