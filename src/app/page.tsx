import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return <h1>{site.name}</h1>;
}
