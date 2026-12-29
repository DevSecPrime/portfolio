const SCALE = 27;

/** Places a point of the flat map into the tilted drawing. */
function project(x: number, y: number, z = 0): string {
  return `${Math.round(240 + (x - y) * SCALE * 0.87)} ${Math.round(62 + (x + y) * SCALE * 0.5 - z * SCALE)}`;
}

const toPath = (points: [number, number, number?][]) =>
  `M${points.map((point) => project(...point)).join("L")}`;

/** x, y, width, depth, height */
type Box = [number, number, number, number, number];

const buildings: Box[] = [
  [0.4, 0.4, 1.2, 1.2, 2.2],
  [2.4, 0.4, 1.2, 1.2, 0.3],
  [6.4, 0.4, 1.2, 1.2, 1.5],
  [0.4, 4.4, 1.2, 1.2, 1.4],
  [2.4, 2.4, 1.2, 1.2, 0.3],
  [4.4, 2.4, 1.2, 1.2, 1.8],
  [6.4, 4.4, 1.2, 1.2, 0.3],
  [2.4, 6.4, 1.2, 1.2, 1.1],
];

const streets = [0, 2, 4, 6, 8]
  .flatMap((n) => [
    toPath([
      [n, 0],
      [n, 8],
    ]),
    toPath([
      [0, n],
      [8, n],
    ]),
  ])
  .join("");

const route = toPath([
  [2, 1],
  [2, 4],
  [6, 4],
  [6, 6],
  [8, 6],
]);

function Block({ box, className }: { box: Box; className: string }) {
  const [x, y, w, d, h] = box;
  return (
    <g className={className} strokeLinejoin="round">
      <path
        d={`${toPath([
          [x, y + d],
          [x, y + d, h],
          [x + w, y + d, h],
          [x + w, y + d],
        ])}Z`}
      />
      <path
        d={`${toPath([
          [x + w, y],
          [x + w, y, h],
          [x + w, y + d, h],
          [x + w, y + d],
        ])}Z`}
      />
      <path
        d={`${toPath([
          [x, y, h],
          [x + w, y, h],
          [x + w, y + d, h],
          [x, y + d, h],
        ])}Z`}
      />
    </g>
  );
}

function Pin({ x, y, className }: { x: number; y: number; className: string }) {
  const [left, top] = project(x, y).split(" ");
  return (
    <g transform={`translate(${left} ${top})`} className={className}>
      <path d="M0 0C-5 -14 -17 -20 -17 -34A17 17 0 0 1 17 -34C17 -20 5 -14 0 0Z" />
      <circle cy="-34" r="6" className="fill-ink stroke-none" />
    </g>
  );
}

/** Original drawing for Drive2Deliver: a city at night with one delivery on its way. */
export function DeliveryArt() {
  return (
    <svg aria-hidden="true" viewBox="44 0 392 300" className="w-full overflow-visible">
      <g data-layer="8">
        <path d={streets} className="fill-none stroke-energy/40" />
        <path d={route} className="fill-none stroke-flame/25 stroke-[14]" strokeLinejoin="round" />
        <path
          data-draw
          d={route}
          pathLength="1"
          strokeLinejoin="round"
          className="fill-none stroke-flame stroke-4"
        />
      </g>
      <g data-layer="16">
        {buildings.map((box) => (
          <Block key={box.join()} box={box} className="fill-[#1b1730] stroke-energy stroke-[1.5]" />
        ))}
      </g>
      <g data-layer="26" data-accent="flame" className="neon-art">
        <Block box={[3.5, 3.6, 1.3, 0.75, 0.95]} className="fill-flame stroke-ink stroke-[1.5]" />
        <Block box={[4.85, 3.6, 0.5, 0.75, 0.6]} className="fill-paper stroke-ink stroke-[1.5]" />
        <Pin x={2} y={1} className="fill-water" />
        <Pin x={8} y={6} className="fill-flame" />
      </g>
    </svg>
  );
}
