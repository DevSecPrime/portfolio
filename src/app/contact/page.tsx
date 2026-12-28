import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description: "How to get in touch with me.",
  path: "/contact",
});

export default function ContactPage() {
  return <h1>Contact</h1>;
}
