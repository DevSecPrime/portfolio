type SectionHeadingProps = { id: string; title: string; label: string; japanese: string };

/** A small red sun, the section's name in English and Japanese, and the large title. */
export function SectionHeading({ id, title, label, japanese }: SectionHeadingProps) {
  return (
    <div>
      <p className="flex items-center gap-3 text-lg">
        <span aria-hidden="true" className="size-3 rounded-full bg-vermilion" />
        {label}
        <span lang="ja" className="font-japanese opacity-75">
          {japanese}
        </span>
      </p>
      <h2 id={id} className="mt-5 max-w-[16ch] font-display text-title tracking-[-0.02em]">
        {title}
      </h2>
    </div>
  );
}
