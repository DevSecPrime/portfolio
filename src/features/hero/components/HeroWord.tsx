type HeroWordProps = {
  word: string;
  isJapanese: boolean;
  /** Seconds before the first letter comes up. The first time, it waits for the sun and the portrait */
  delay: number;
};

/** The oversized word behind the portrait. Its letters come up one by one. */
export function HeroWord({ word, isJapanese, delay }: HeroWordProps) {
  return (
    <p
      // A new key restarts the letters when the script changes.
      key={word}
      aria-hidden="true"
      className={`absolute inset-x-0 top-[18%] text-center leading-none whitespace-nowrap select-none lg:top-[15%] ${
        isJapanese
          ? "font-japanese text-[min(16vw,30cqh)] tracking-[-0.06em] lg:text-[min(15.4vw,34cqh)]"
          : "font-display text-[min(18.3vw,30cqh)] tracking-[-0.035em] uppercase"
      }`}
    >
      {[...word].map((letter, index) => (
        <span
          key={index}
          className="inline-block enter-letter"
          style={{ "--delay": `${delay + index * 0.05}s` }}
        >
          {letter}
        </span>
      ))}
    </p>
  );
}
