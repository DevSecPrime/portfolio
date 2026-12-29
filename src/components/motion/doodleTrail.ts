/** How long a piece of the trail stays visible, in milliseconds. */
const STROKE_LIFE = 420;
const DOODLE_LIFE = 1100;
/** Distance the pointer travels between two small drawings, in pixels. */
const DOODLE_GAP = 320;
const MAX_DOODLES = 5;

/** Half the width of the brush, in pixels: pressed down when slow, barely touching when fast. */
const SLOW_WIDTH = 10;
const FAST_WIDTH = 3.5;
/** Speed, in pixels per millisecond, at which the brush is at its thinnest. */
const FAST = 4;

const RED = "#ea4a30";
const IVORY = "#f1e9da";

type Point = { x: number; y: number; time: number; width: number };
type Doodle = { x: number; y: number; time: number; isPetal: boolean; side: number };

export type DoodleTrail = {
  /** Adds a pointer position. */
  add: (x: number, y: number, time: number) => void;
  /** Draws the current state. Returns false when nothing is left to draw. */
  draw: (context: CanvasRenderingContext2D, time: number) => boolean;
  clear: () => void;
};

/** Traces one edge of the stroke through the middle between its points, so it bends softly. */
function traceEdge(context: CanvasRenderingContext2D, edge: { x: number; y: number }[]) {
  edge.forEach(({ x, y }, index) => {
    const next = edge[index + 1];
    if (next) context.quadraticCurveTo(x, y, (x + next.x) / 2, (y + next.y) / 2);
    else context.lineTo(x, y);
  });
}

/** Keeps the recent pointer path and draws it as one brush stroke, with a few petals and brush circles beside it. */
export function createDoodleTrail(): DoodleTrail {
  let points: Point[] = [];
  let doodles: Doodle[] = [];
  let travelled = 0;
  let count = 0;

  function drawStroke(context: CanvasRenderingContext2D, time: number) {
    const last = points.at(-1);
    if (!last || points.length < 2) return;

    // Each edge lies beside the path. The stroke gets thinner with age, so its tail ends in a point.
    const getEdge = (side: number) =>
      points.map((point, index) => {
        const from = points[index - 1] ?? point;
        const to = points[index + 1] ?? point;
        const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
        const width = point.width * Math.max(0, 1 - (time - point.time) / STROKE_LIFE) * side;
        return {
          x: point.x - ((to.y - from.y) / length) * width,
          y: point.y + ((to.x - from.x) / length) * width,
        };
      });
    const left = getEdge(1);
    const right = getEdge(-1).reverse();

    context.globalAlpha = 0.75;
    context.fillStyle = RED;
    context.beginPath();
    context.moveTo(left[0]!.x, left[0]!.y);
    traceEdge(context, left);
    // The round tip of the brush, from one edge to the other.
    const tip = left.at(-1)!;
    const start = Math.atan2(tip.y - last.y, tip.x - last.x);
    context.arc(
      last.x,
      last.y,
      Math.hypot(tip.x - last.x, tip.y - last.y),
      start,
      start - Math.PI,
      true,
    );
    traceEdge(context, right);
    context.fill();
  }

  function drawPetal(context: CanvasRenderingContext2D) {
    context.fillStyle = IVORY;
    context.beginPath();
    context.moveTo(0, 7);
    context.quadraticCurveTo(-8, 0, -2.5, -8);
    context.lineTo(0, -6.5);
    context.lineTo(2.5, -8);
    context.quadraticCurveTo(8, 0, 0, 7);
    context.fill();
  }

  function drawCircle(context: CanvasRenderingContext2D, age: number) {
    context.strokeStyle = RED;
    context.lineWidth = 2.4;
    context.beginPath();
    // Painted in the first part of its life, and left open like a real brush circle.
    context.arc(0, 0, 9, 2.2, 2.2 + Math.min(1, age * 3) * 5.5);
    context.stroke();
  }

  return {
    add(x, y, time) {
      const last = points.at(-1);
      const step = last ? Math.hypot(x - last.x, y - last.y) : 0;
      if (last && step < 3) return;

      const speed = last ? Math.min(1, step / Math.max(1, time - last.time) / FAST) : 0;
      const target = SLOW_WIDTH + (FAST_WIDTH - SLOW_WIDTH) * speed;
      // Changes a little at a time, because a brush does not jump from thick to thin.
      const width = last ? last.width + (target - last.width) * 0.3 : target;
      points.push({ x, y, time, width });

      travelled += step;
      if (travelled < DOODLE_GAP) return;
      travelled = 0;
      count++;
      const side = count % 2 === 0 ? 1 : -1;
      // Two petals for every brush circle.
      doodles.push({ x: x + side * 24, y: y - 18, time, isPetal: count % 3 !== 0, side });
      doodles = doodles.slice(-MAX_DOODLES);
    },
    draw(context, time) {
      points = points.filter((point) => time - point.time < STROKE_LIFE);
      doodles = doodles.filter((doodle) => time - doodle.time < DOODLE_LIFE);

      context.lineCap = "round";
      drawStroke(context, time);
      for (const { x, y, time: start, isPetal, side } of doodles) {
        const age = Math.max(0, (time - start) / DOODLE_LIFE);
        context.save();
        context.globalAlpha = (1 - age) * 0.8;
        if (isPetal) {
          // Petals drift down and turn.
          context.translate(x + side * age * 12, y + age * 30);
          context.rotate(side * (0.5 + age * 1.6));
          drawPetal(context);
        } else {
          context.translate(x, y);
          drawCircle(context, age);
        }
        context.restore();
      }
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
