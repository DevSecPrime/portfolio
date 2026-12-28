import type { Experience } from "../types";

export function ExperienceList({ experience }: { experience: Experience[] }) {
  if (experience.length === 0) return <p>Work experience will be added soon.</p>;

  return (
    <ol>
      {experience.map((item) => (
        <li key={`${item.company}-${item.period}`}>
          <h2>
            {item.role}, {item.company}
          </h2>
          <p>{item.period}</p>
          <p>{item.summary}</p>
        </li>
      ))}
    </ol>
  );
}
