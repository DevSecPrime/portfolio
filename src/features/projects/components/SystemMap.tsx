"use client";

import { useRef } from "react";
import { PlayInView } from "@/components/motion/PlayInView";
import { gsap, MOTION_ALLOWED, SCROLL_TOGGLE, useGSAP } from "@/lib/motion";
import type { ProjectDiagram } from "../types";

const WIDTH = 720;
const HEIGHT = 440;
const NODE = { width: 206, height: 48 };
const HUB = { width: 196, height: 250 };

/** Spreads the labels of one side evenly from top to bottom. */
const getY = (index: number, count: number) => (HEIGHT / count) * (index + 0.5);

/**
 * A drawing of the real system: the people on the left, the backend in the middle, and the data and services on
 * the right. The connections draw themselves, and then requests travel along them. Decoration here: the same
 * facts are written as text on the project page.
 */
export function SystemMap({ diagram, className }: { diagram: ProjectDiagram; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  const { users, backend, services } = diagram;

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_ALLOWED, () => {
        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top 78%",
              toggleActions: SCROLL_TOGGLE,
            },
          })
          .from("[data-wire]", {
            strokeDashoffset: 1,
            duration: 1.1,
            ease: "power2.inOut",
            stagger: 0.07,
          })
          .from("[data-request]", { opacity: 0, duration: 0.4 });
      });
    },
    { scope: root },
  );

  const hubLeft = (WIDTH - HUB.width) / 2;
  const wires = [
    ...users.map((name, index) => {
      const y = getY(index, users.length);
      return { name, d: curve(NODE.width, y, hubLeft, hubPort(index, users.length)) };
    }),
    ...services.map((name, index) => {
      const y = getY(index, services.length);
      return {
        name,
        d: curve(hubLeft + HUB.width, hubPort(index, services.length), WIDTH - NODE.width, y),
      };
    }),
  ];

  return (
    <div ref={root} aria-hidden="true" className={className}>
      <PlayInView>
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full overflow-visible"
          fill="none"
          fontSize="18"
          textAnchor="middle"
          dominantBaseline="central"
        >
          {wires.map(({ name, d }, index) => (
            <g key={name} strokeLinecap="round">
              <path
                d={d}
                data-wire
                pathLength="1"
                strokeDasharray="1"
                strokeWidth="1.5"
                className="stroke-paper/45"
              />
              <path
                d={d}
                data-request
                pathLength="1"
                strokeWidth="5"
                className="pulse-line stroke-vermilion"
                style={{ "--delay": `${index * -0.83}s` }}
              />
            </g>
          ))}
          {users.map((name, index) => (
            <Node key={name} x={0} y={getY(index, users.length)} name={name} />
          ))}
          {services.map((name, index) => (
            <Node key={name} x={WIDTH - NODE.width} y={getY(index, services.length)} name={name} />
          ))}
          <rect
            x={hubLeft}
            y={(HEIGHT - HUB.height) / 2}
            width={HUB.width}
            height={HUB.height}
            rx="26"
            className="fill-paper"
          />
          <circle cx={WIDTH / 2} cy={HEIGHT / 2 - 76} r="21" className="fill-vermilion" />
          {backend.map((name, index) => (
            <text
              key={name}
              x={WIDTH / 2}
              y={HEIGHT / 2 - 18 + index * 40}
              className="fill-ink font-bold"
            >
              {name}
            </text>
          ))}
        </svg>
      </PlayInView>
    </div>
  );
}

function Node({ x, y, name }: { x: number; y: number; name: string }) {
  return (
    <>
      <rect
        x={x}
        y={y - NODE.height / 2}
        width={NODE.width}
        height={NODE.height}
        rx={NODE.height / 2}
        className="fill-ink/60 stroke-paper/45"
        strokeWidth="1.5"
      />
      <text x={x + NODE.width / 2} y={y} className="fill-paper">
        {name}
      </text>
    </>
  );
}

/** The height at which a connection meets the backend. */
function hubPort(index: number, count: number) {
  return HEIGHT / 2 + (index - (count - 1) / 2) * 44;
}

function curve(x1: number, y1: number, x2: number, y2: number) {
  const middle = (x1 + x2) / 2;
  return `M${x1} ${y1}C${middle} ${y1} ${middle} ${y2} ${x2} ${y2}`;
}
