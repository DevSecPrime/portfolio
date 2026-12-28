export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="border border-paper/40 bg-ink px-3 py-1.5">
          {item}
        </li>
      ))}
    </ul>
  );
}
