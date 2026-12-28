import { Fragment } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import type { ProjectDiagram } from "../types";

/** A simplified drawing of the system: who uses it, the backend, and what the backend connects to. */
export function SystemDiagram({ diagram }: { diagram: ProjectDiagram }) {
  const layers = [
    { title: "People", items: diagram.users },
    { title: "Backend", items: diagram.backend },
    { title: "Data and services", items: diagram.services },
  ];

  return (
    <figure className="mt-8">
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
        {layers.map(({ title, items }, index) => (
          <Fragment key={title}>
            {index > 0 ? (
              <ArrowIcon className="mx-auto size-8 rotate-90 text-accent lg:rotate-0" />
            ) : null}
            <div
              className={`h-full border-2 p-5 ${index === 1 ? "border-accent bg-ink" : "border-ink-line"}`}
            >
              <h3 className="font-bold text-accent">{title}</h3>
              <ul className="mt-3 space-y-2">
                {items.map((item) => (
                  <li key={item} className="border-t border-ink-line pt-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Fragment>
        ))}
      </div>
      <figcaption className="mt-4 text-muted">
        Simplified. It shows the parts I worked with, not the full system.
      </figcaption>
    </figure>
  );
}
