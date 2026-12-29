import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { getProjects } from "@/features/projects";
import { siteUrl } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const paths = [
    "/",
    ...getProjects().map(({ slug }) => `/projects/${slug}`),
    ...services.map(({ slug }) => `/services/${slug}`),
  ];

  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
