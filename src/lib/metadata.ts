import type { Metadata } from "next";
import { site } from "@/content/site";

interface PageMetadata {
  title: string;
  description: string;
  path: string;
}

export function createPageMetadata({ title, description, path }: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      type: "website",
      // Setting openGraph here replaces the site-wide values, including the sharing picture.
      images: { url: "/opengraph-image.png", width: 1200, height: 630 },
    },
  };
}
