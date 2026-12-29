import type { MetadataRoute } from "next";
import { getProjects } from "@/features/projects";
import { siteUrl } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const paths = ["/", "/contact", ...getProjects().map((project) => `/projects/${project.slug}`)];

  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
