import type { ComponentType } from "react";
import { DeliveryArt } from "./DeliveryArt";
import { MentorArt } from "./MentorArt";

const drawings: Record<string, ComponentType> = {
  drive2deliver: DeliveryArt,
  simo: MentorArt,
};

/** The drawing made for a project. A project without one simply shows none. */
export function ProjectArt({ slug }: { slug: string }) {
  const Drawing = drawings[slug];
  return Drawing ? <Drawing /> : null;
}
