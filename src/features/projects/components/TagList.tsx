/** Technologies as small labels. */
export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-full border border-paper/25 px-3.5 py-1.5">
          {item}
        </li>
      ))}
    </ul>
  );
}
