"use client";

import { useState } from "react";

type HeroWordProps = { english: string; japanese: string };

/** The oversized word behind the portrait. Its letters come up one by one, and it can change script. */
export function HeroWord({ english, japanese }: HeroWordProps) {
  const [isJapanese, setIsJapanese] = useState(false);
  const [hasChanged, setHasChanged] = useState(false);
  const word = isJapanese ? japanese : english;

  return (
    <div className="absolute inset-x-0 top-[18%] text-center lg:top-[15%]">
      <p
        // A new key restarts the letters when the script changes.
        key={word}
        aria-hidden="true"
        className={`leading-none whitespace-nowrap select-none ${
          isJapanese
            ? "font-japanese text-[min(16vw,30cqh)] tracking-[-0.06em] lg:text-[min(15.4vw,34cqh)]"
            : "font-display text-[min(18.3vw,30cqh)] tracking-[-0.035em] uppercase lg:text-[min(18.3vw,30cqh)]"
        }`}
      >
        {[...word].map((letter, index) => (
          <span
            key={index}
            className="inline-block enter-letter"
            style={{ "--delay": `${(hasChanged ? 0 : 0.55) + index * 0.05}s` }}
          >
            {letter}
          </span>
        ))}
      </p>
      <button
        type="button"
        aria-pressed={isJapanese}
        onClick={() => {
          setHasChanged(true);
          setIsJapanese(!isJapanese);
        }}
        className="absolute top-full right-[4vw] mt-3 hidden min-h-11 enter-fade items-center gap-1 rounded-full border border-paper/20 p-1 text-sm lg:inline-flex"
        style={{ "--delay": "1.3s" }}
      >
        <span className="sr-only">Show the large word in Japanese</span>
        <span
          aria-hidden="true"
          className={`rounded-full px-3.5 py-1.5 ${isJapanese ? "" : "bg-paper text-ink"}`}
        >
          English
        </span>
        <span
          aria-hidden="true"
          lang="ja"
          className={`rounded-full px-3.5 py-1.5 font-japanese ${isJapanese ? "bg-paper text-ink" : ""}`}
        >
          日本語
        </span>
      </button>
    </div>
  );
}
