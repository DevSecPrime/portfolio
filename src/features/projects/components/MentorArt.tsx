/** Heights of the voice wave between the two people. */
const wave = [10, 22, 40, 26, 58, 34, 70, 44, 62, 30, 46, 20, 12];

function Person({ x, className }: { x: number; className: string }) {
  return (
    <g transform={`translate(${x} 165)`} className={className}>
      <circle cy="-34" r="27" className="fill-ink" />
      <path d="M-52 58C-52 18 -30 4 0 4S52 18 52 58Z" className="fill-ink" />
      <path d="M-14 6L0 24L14 6" />
    </g>
  );
}

/** Original drawing for SIMO: two people in one conversation, with arrows for changing roles. */
export function MentorArt() {
  return (
    <svg aria-hidden="true" viewBox="0 0 480 330" className="w-full overflow-visible fill-none">
      <g data-layer="8">
        {[132, 348].map((x) => (
          <g key={x}>
            <circle cx={x} cy="165" r="112" className="stroke-energy/40" />
            <circle
              cx={x}
              cy="165"
              r="122"
              strokeDasharray="2 10"
              className="stroke-energy stroke-6"
            />
          </g>
        ))}
        <g className="stroke-flame stroke-3" strokeLinecap="round" strokeLinejoin="round">
          <path data-draw pathLength="1" d="M150 38C200 2 280 2 330 38" />
          <path data-draw pathLength="1" d="M330 292C280 328 200 328 150 292" />
          <path data-draw pathLength="1" d="M314 38L331 39L329 22M166 292L149 291L151 308" />
        </g>
      </g>
      <g data-layer="16" data-accent="energy" className="stroke-3 neon-art">
        <Person x={110} className="stroke-energy" />
        <Person x={370} className="stroke-water" />
      </g>
      <g data-layer="26" className="stroke-flame stroke-5" strokeLinecap="round">
        {wave.map((height, index) => (
          <path
            key={index}
            data-draw
            pathLength="1"
            d={`M${180 + index * 10} ${160 - height / 2}v${height}`}
          />
        ))}
      </g>
      <g data-layer="26" className="stroke-3" strokeLinejoin="round">
        <path d="M150 62H214V96H178L166 110V96H150Z" className="fill-ink stroke-energy" />
        <path d="M330 232H266V266H302L314 280V266H330Z" className="fill-ink stroke-water" />
        <path d="M162 74H202M162 84H188M278 244H318M278 254H304" className="stroke-paper" />
      </g>
    </svg>
  );
}
