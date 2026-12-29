import type { ProjectDiagram } from "../types";

/** The system as text, from the people down to the services. It replaces the drawing where that is too small. */
export function SystemStack({
  diagram,
  className,
}: {
  diagram: ProjectDiagram;
  className: string;
}) {
  const layers = [
    { title: "People", items: diagram.users },
    { title: "Backend", items: diagram.backend },
    { title: "Data and services", items: diagram.services },
  ];

  return (
    <div className={className}>
      {layers.map(({ title, items }, index) => (
        <div key={title} className="text-center">
          {index > 0 ? (
            <span aria-hidden="true" className="mx-auto block h-7 w-0.5 bg-vermilion" />
          ) : null}
          <div
            className={`rounded-3xl p-4 ${index === 1 ? "bg-paper text-ink" : "border border-paper/40"}`}
          >
            <p className="font-bold">{title}</p>
            <ul>
              {items.map((item) => (
                <li key={item} className="mt-1">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
