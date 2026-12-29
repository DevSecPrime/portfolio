/** The mountain under the trail, for large screens. Its slope follows the four stops. Decoration only. */
export function Mountain() {
  return (
    <svg
      viewBox="0 0 1000 888"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute -top-36 left-1/2 hidden h-[calc(100%+20.5rem)] w-screen -translate-x-1/2 lg:block"
    >
      <path
        d="M0 540Q480 400 730 150L796 56 816 68 838 54C890 150 940 260 1000 330V888H0Z"
        className="fill-[#1d2547]"
      />
      <path
        d="M796 56 816 68 838 54 884 142 868 134 858 152 842 130 826 148 808 128 788 146 772 130 744 131Z"
        className="fill-paper"
      />
      <path
        d="M0 888V720L150 670 280 700 430 610 520 640 660 560 800 620 900 590 1000 650V888Z"
        className="fill-navy"
      />
    </svg>
  );
}
