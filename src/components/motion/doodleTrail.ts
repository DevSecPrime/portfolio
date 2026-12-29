/** How long a piece of the trail stays visible, in milliseconds. */
const LINE_LIFE = 520;
const DOODLE_LIFE = 900;
/** Distance the pointer travels between two small drawings, in pixels. */
const DOODLE_GAP = 170;
const MAX_DOODLES = 8;

const COLORS = ["#38c6f4", "#a685ff", "#ff6b35"] as const;

type Point = { x: number; y: number; time: number };
type Doodle = Point & { shape: number; color: string; turn: number };

/** Each shape is one hand-drawn stroke around its own center. */
const SHAPES: readonly (readonly (readonly [number, number])[])[] = [
  // star
  [
    [0, -12],
    [4, -3],
    [13, -3],
    [6, 3],
    [9, 12],
    [0, 6],
    [-8, 12],
    [-6, 3],
    [-13, -3],
    [-4, -3],
    [0, -12],
  ],
  // bolt
  [
    [5, -13],
    [-5, 0],
    [2, 1],
    [-5, 13],
  ],
  // spiral
  [
    [0, 0],
    [4, -2],
    [5, 4],
    [-2, 7],
    [-8, 1],
    [-5, -8],
    [5, -10],
    [12, -2],
  ],
  // small wave
  [
    [-14, 2],
    [-9, -5],
    [-4, 3],
    [1, -5],
    [6, 3],
    [12, -5],
  ],
];

export type DoodleTrail = {
  /** Adds a pointer position. */
  add: (x: number, y: number, time: number) => void;
  /** Draws the current state. Returns false when nothing is left to draw. */
  draw: (context: CanvasRenderingContext2D, time: number) => boolean;
  clear: () => void;
};

/** Keeps the recent pointer path and draws it as three loose neon lines with small drawings beside it. */
export function createDoodleTrail(): DoodleTrail {
  let points: Point[] = [];
  let doodles: Doodle[] = [];
  let travelled = 0;
  let count = 0;

  function drawLines(context: CanvasRenderingContext2D, time: number) {
    COLORS.forEach((color, strand) => {
      context.strokeStyle = color;
      for (let i = 1; i < points.length; i++) {
        const from = points[i - 1]!;
        const to = points[i]!;
        const strength = 1 - (time - to.time) / LINE_LIFE;
        // Each line swings around the path at its own pace, like a quick pen.
        const swing = (point: Point) =>
          Math.sin(point.time / 70 + strand * 2.1 + point.x / 40) * (3 + strand * 3);

        context.beginPath();
        context.moveTo(from.x + swing(from), from.y - swing(from));
        context.lineTo(to.x + swing(to), to.y - swing(to));
        // A wide faint stroke under a thin bright one looks like glow and costs far less than a blur.
        context.globalAlpha = strength * 0.22;
        context.lineWidth = 13 * strength;
        context.stroke();
        context.globalAlpha = strength * 0.9;
        context.lineWidth = 0.8 + 2.4 * strength;
        context.stroke();
      }
    });
  }

  function drawDoodle(context: CanvasRenderingContext2D, doodle: Doodle, time: number) {
    const age = (time - doodle.time) / DOODLE_LIFE;
    const shape = SHAPES[doodle.shape]!;
    const drawnPoints = Math.max(2, Math.ceil(Math.min(1, age * 2.5) * shape.length));

    context.save();
    context.translate(doodle.x, doodle.y - age * 14);
    context.rotate(doodle.turn);
    context.strokeStyle = doodle.color;
    context.beginPath();
    shape.slice(0, drawnPoints).forEach(([x, y], i) => {
      if (i === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.globalAlpha = (1 - age) * 0.2;
    context.lineWidth = 8;
    context.stroke();
    context.globalAlpha = 1 - age;
    context.lineWidth = 1.8;
    context.stroke();
    context.restore();
  }

  return {
    add(x, y, time) {
      const last = points.at(-1);
      const step = last ? Math.hypot(x - last.x, y - last.y) : 0;
      if (last && step < 3) return;
      points.push({ x, y, time });

      travelled += step;
      if (travelled < DOODLE_GAP) return;
      travelled = 0;
      count++;
      const side = count % 2 === 0 ? 1 : -1;
      doodles.push({
        x: x + side * 26,
        y: y - 20,
        time,
        shape: count % SHAPES.length,
        color: COLORS[count % COLORS.length]!,
        turn: side * 0.3,
      });
      doodles = doodles.slice(-MAX_DOODLES);
    },
    draw(context, time) {
      points = points.filter((point) => time - point.time < LINE_LIFE);
      doodles = doodles.filter((doodle) => time - doodle.time < DOODLE_LIFE);

      context.lineCap = "round";
      context.lineJoin = "round";
      drawLines(context, time);
      doodles.forEach((doodle) => drawDoodle(context, doodle, time));
      context.globalAlpha = 1;
      return points.length > 0 || doodles.length > 0;
    },
    clear() {
      points = [];
      doodles = [];
      travelled = 0;
    },
  };
}
