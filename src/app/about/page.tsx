import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About",
  description: "Who I am and how I work.",
  path: "/about",
});

export default function AboutPage() {
  return <h1>About</h1>;
}
