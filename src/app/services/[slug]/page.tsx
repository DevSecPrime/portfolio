import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/content/services";
import { getProjectBySlug } from "@/features/projects";
import { ServiceDetail } from "@/features/services";
import { createPageMetadata } from "@/lib/metadata";

// Every service page is built in advance. Any other address shows the not-found page.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function findService(params: PageProps<"/services/[slug]">["params"]) {
  const { slug } = await params;
  return services.find((service) => service.slug === slug);
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = await findService(params);
  if (!service) return {};

  return createPageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = await findService(params);
  if (!service) notFound();

  const proof = service.proof.flatMap(({ projectSlug, text }) => {
    const project = getProjectBySlug(projectSlug);
    return project ? [{ href: `/projects/${projectSlug}`, title: project.title, text }] : [];
  });

  return (
    <ServiceDetail
      service={service}
      otherServices={services.filter(({ slug }) => slug !== service.slug)}
      proof={proof}
    />
  );
}
