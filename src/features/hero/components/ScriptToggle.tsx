type ScriptToggleProps = { isJapanese: boolean; onToggle: () => void };

/**
 * Changes the script of the large word. It has its own place below the English word and does not belong to a
 * moving layer, so it stays still when the word changes and when the mouse moves. Large screens only.
 */
export function ScriptToggle({ isJapanese, onToggle }: ScriptToggleProps) {
  return (
    <button
      type="button"
      aria-pressed={isJapanese}
      onClick={onToggle}
      className="absolute top-[calc(15%+min(18.3vw,30cqh)+0.75rem)] right-[4vw] hidden min-h-11 enter-fade items-center gap-1 rounded-full border border-paper/20 p-1 text-sm lg:inline-flex"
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
  );
}
