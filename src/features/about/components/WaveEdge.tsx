type WaveEdgeProps = {
  /** "top" rises into the section above. "bottom" closes the paper before the next section. */
  position: "top" | "bottom";
};

/** The torn, wave-shaped edge of the paper, with ink lines like a Japanese print. Decoration only. */
export function WaveEdge({ position }: WaveEdgeProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 120"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 z-10 h-14 w-full md:h-24 ${
        position === "top" ? "bottom-full -mb-px" : "top-full -mt-px rotate-180"
      }`}
    >
      <path
        d="M0 120V74C60 70 104 44 128 12C150 6 172 18 176 36C164 30 150 34 148 46C160 78 236 92 320 78C396 66 436 40 462 20C486 12 508 24 510 42C498 36 484 42 484 52C500 84 600 96 690 78C764 62 800 34 824 8C850 0 874 14 876 34C862 28 848 34 848 46C864 82 960 94 1046 76C1120 60 1160 44 1200 40V120Z"
        className="fill-paper"
      />
      {[
        "M0 92C70 88 116 62 138 34M160 62C190 96 270 102 346 88C420 74 452 52 474 36",
        "M496 68C530 100 624 108 712 90C786 74 818 44 838 24M860 62C892 100 986 106 1070 88C1130 74 1170 60 1200 56",
        "M0 108C80 106 124 82 146 60M184 92C250 116 330 110 400 94M530 98C600 122 690 114 756 94M900 98C970 118 1060 112 1200 76",
      ].map((line) => (
        <path
          key={line}
          d={line}
          vectorEffect="non-scaling-stroke"
          className="fill-none stroke-water-deep stroke-2"
        />
      ))}
    </svg>
  );
}
