"use client";

import { useEffect, useId, useRef } from "react";
import { animate } from "framer-motion";
import { palette } from "../_shared/grounds";
import { PAGES_FROM, PAGES_TO } from "./data";
import { ROLL, rollLines, rollPaper } from "./geometry";

const DURATION = 2.6;
const START = 0.35;

/** How far the roll is still hidden in the printer when `count` lines are out. */
function hidden(count: number): number {
  return -(PAGES_TO - count) * ROLL.pitch;
}

/**
 * One long till roll fed out of a printer slot: one printed line per indexed page,
 * growing from 3 lines to 341 while the counter follows.
 */
export default function PageField({ run }: { run: boolean }) {
  const clip = useId();
  const counter = useRef<SVGTextElement>(null);
  const roll = useRef<SVGGElement>(null);

  useEffect(() => {
    const text = counter.current;
    const paper = roll.current;
    if (!text || !paper) return;
    const show = (v: number) => {
      text.textContent = String(Math.round(v));
      paper.setAttribute("transform", `translate(0 ${hidden(v).toFixed(1)})`);
    };
    if (!run) {
      show(PAGES_TO);
      return;
    }
    show(PAGES_FROM);
    const controls = animate(PAGES_FROM, PAGES_TO, {
      duration: DURATION,
      delay: START,
      ease: [0.5, 0, 0.2, 1],
      onUpdate: show,
    });
    return () => controls.stop();
  }, [run]);

  return (
    <g>
      <text
        ref={counter}
        x={36}
        y={300}
        fontFamily="var(--font-sans)"
        fontSize={170}
        fontWeight={500}
        fill="currentColor"
        style={{ letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}
      >
        {PAGES_TO}
      </text>
      <text x={42} y={356} fontFamily="var(--font-sans)" fontSize={36} fontWeight={500} fill="currentColor">
        Indexed pages
      </text>
      <text x={42} y={398} fontFamily="var(--font-mono)" fontSize={26} fill="currentColor" opacity={0.75} style={{ textTransform: "uppercase" }}>
        {`${PAGES_FROM} to ${PAGES_TO} in 18 days`}
      </text>

      <defs>
        <clipPath id={clip}>
          <rect x={ROLL.x - 20} y={ROLL.y} width={ROLL.w + 40} height={600} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <g ref={roll}>
          <path d={rollPaper} fill={palette.snow} />
          <path d={rollLines} fill="none" stroke={palette.ink} strokeWidth={0.75} opacity={0.85} />
        </g>
      </g>
      {/* The printer slot the paper feeds from. */}
      <rect x={ROLL.x - 16} y={ROLL.y - 10} width={ROLL.w + 32} height={10} fill={palette.ink} />
    </g>
  );
}
