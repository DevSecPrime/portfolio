import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { ArrowIcon } from "@/components/ui/icons";
import { TitledBlock } from "@/components/ui/TitledBlock";
import type { Service } from "../types";
import { Noren } from "./Noren";

type ServiceDetailProps = {
  service: Service;
  otherServices: Service[];
  /** The projects where the owner has done this work */
  proof: { href: string; title: string; text: string }[];
};

export function ServiceDetail({ service, otherServices, proof }: ServiceDetailProps) {
  return (
    <article>
      <header className="overflow-clip bg-linear-to-b from-navy to-ink pt-28 pb-16 md:pt-36 md:pb-24">
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Link
              href="/#services"
              className="-ml-1 inline-flex min-h-11 items-center gap-2 px-1 hover:underline"
            >
              <ArrowIcon className="size-5 rotate-180" />
              All services
            </Link>
            <h1 className="mt-10 enter-rise font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.03em] md:mt-14">
              {service.title}
            </h1>
            <p className="mt-7 mb-9 max-w-[46ch] text-xl leading-relaxed text-paper/85">
              {service.summary}
            </p>
            <ButtonLink href="/#contact">Let’s talk about it</ButtonLink>
          </div>
          <div className="group enter-fade lg:col-span-5">
            <Noren sign={service.sign} className="h-56 sm:h-72 lg:h-[26rem]" />
          </div>
        </Container>
      </header>

      <Container className="space-y-20 py-16 md:space-y-28 md:py-24">
        <TitledBlock title="What you get">
          <ul className="max-w-[65ch] space-y-4 text-xl leading-relaxed">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="border-t border-ink-line pt-4">
                {benefit}
              </li>
            ))}
          </ul>
        </TitledBlock>

        <TitledBlock title="How I work">
          <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
            {service.steps.map(({ title, text }, index) => (
              <li key={title}>
                <span className="text-lg text-vermilion">{index + 1}</span>
                <h3 className="mt-1 text-xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-paper/85">{text}</p>
              </li>
            ))}
          </ol>
        </TitledBlock>

        <TitledBlock title="Where I’ve done it">
          <ul className="space-y-4">
            {proof.map(({ href, title, text }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex items-center justify-between gap-6 rounded-3xl bg-navy p-6 transition-colors hover:bg-indigo sm:p-8"
                >
                  <span>
                    <span className="font-display text-2xl">{title}</span>
                    <span className="mt-2 block text-lg leading-relaxed text-paper/85">{text}</span>
                  </span>
                  <ArrowIcon className="size-7 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </li>
            ))}
          </ul>
        </TitledBlock>

        <TitledBlock title="Tools I use">
          <ul className="flex flex-wrap gap-2">
            {service.tools.map((tool) => (
              <li key={tool} className="rounded-full border border-paper/25 px-3.5 py-1.5">
                {tool}
              </li>
            ))}
          </ul>
        </TitledBlock>
      </Container>

      <nav aria-label="Other services" className="bg-ink-raised py-16 md:py-20">
        <Container>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {otherServices.map(({ slug, title }) => (
              <li key={slug} className="border-t border-ink-line">
                <Link
                  href={`/services/${slug}`}
                  className="group flex min-h-20 items-center justify-between gap-6 font-display text-heading transition-colors hover:text-vermilion"
                >
                  {title}
                  <ArrowIcon className="size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5" />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </article>
  );
}
