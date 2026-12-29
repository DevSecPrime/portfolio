export type ServiceLayout = "wide" | "tall" | "standard";

export type ServiceOffering = {
  id: string;
  title: string;
  summary: string;
  capabilities: readonly string[];
  layout: ServiceLayout;
};

export const servicesIntro =
  "From multi-tenant SaaS to AI-backed workflows — I design and ship production systems with clear architecture, measurable performance, and maintainable code.";

/** Client-facing services shown on the home page. */
export const serviceOfferings: readonly ServiceOffering[] = [
  {
    id: "custom-saas",
    title: "Custom SaaS product development",
    summary:
      "Turn your product vision into a subscription-ready platform: tenant isolation, billing hooks, admin surfaces, and integrations that match how your business actually sells.",
    capabilities: [
      "Multi-tenant data models",
      "Subscriptions & billing",
      "RBAC & audit trails",
      "Third-party integrations",
    ],
    layout: "wide",
  },
  {
    id: "backend",
    title: "Backend development",
    summary:
      "APIs and services built for load and longevity — typed contracts, sane database design, auth you can trust, and observability so issues surface before users do.",
    capabilities: [
      "REST & event-driven APIs",
      "Postgres / SQL design",
      "Auth & session security",
      "Integrations & webhooks",
    ],
    layout: "standard",
  },
  {
    id: "web-apps",
    title: "Web application development",
    summary:
      "Fast, responsive web apps with deliberate UX — server rendering where it helps, client interactivity where it matters, and APIs that stay in sync with the UI.",
    capabilities: ["Next.js & React", "Accessible UI", "API integration", "Performance tuning"],
    layout: "tall",
  },
  {
    id: "ai",
    title: "AI development & integration",
    summary:
      "Add intelligence where it earns its keep: LLM features, retrieval over your data, automation pipelines, and guard-railed prompts wired into your existing stack.",
    capabilities: [
      "LLM & chat features",
      "RAG & vector search",
      "Workflow automation",
      "Evaluation & cost control",
    ],
    layout: "standard",
  },
  {
    id: "full-stack",
    title: "Full-stack application development",
    summary:
      "One accountable path from schema to screen: modeling data, shipping endpoints, building the interface, and automating deploys so releases stay boring.",
    capabilities: [
      "End-to-end delivery",
      "Database + API + UI",
      "Authentication flows",
      "CI/CD-ready repos",
    ],
    layout: "wide",
  },
  {
    id: "mobile",
    title: "Mobile application development",
    summary:
      "Mobile experiences that respect platform conventions — offline-tolerant flows, push-ready architecture, and backends that keep sync predictable under real networks.",
    capabilities: [
      "Cross-platform & native",
      "API-first mobile clients",
      "Auth & secure storage",
      "Scalable sync patterns",
    ],
    layout: "standard",
  },
] as const;
