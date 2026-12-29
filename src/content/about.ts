import type { AboutContent } from "@/features/about";

export const about: AboutContent = {
  proverb: {
    japanese: "縁の下の力持ち",
    reading: "En no shita no chikaramochi",
    meaning:
      "A Japanese saying for the person who holds everything up from where nobody looks. That is what a good backend does.",
  },
  statement:
    "For more than two years I’ve worked on production applications at Uniqual ITech: designing databases, writing business logic, connecting payments and keeping live features running.",
  approach: [
    {
      title: "Solving problems",
      text: "I debug production issues and improve systems that people already depend on.",
    },
    {
      title: "Building to last",
      text: "I design schemas, tune queries and keep the backend in clear modules, so it can grow.",
    },
    {
      title: "Staying curious",
      text: "Lately I’ve used AI to process product data. I’m learning more about system design and the cloud.",
    },
    {
      title: "Sharing what I know",
      text: "I mentor junior developers and work closely with frontend teams.",
    },
  ],
  facts: [
    { label: "Based in", value: "Surat, Gujarat, India" },
    { label: "Works at", value: "Uniqual ITech" },
    { label: "Speaks", value: "English, Hindi and Gujarati" },
  ],
};
