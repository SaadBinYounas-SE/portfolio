"use client";

import { useEffect, useId, useRef } from "react";
import { animate } from "framer-motion";
import { palette } from "../_shared/grounds";
import { PAGES_FROM, PAGES_TO } from "./data";
import { FIELD, MINI_PATH } from "./geometry";
import styles from "./scene.module.css";

const DURATION = 2.4;
const START = 0.35;
/** Slow at first, then faster: pages multiply. The counter and the field share this curve. */
const CURVE = 0.6;

const pages = Array.from({ length: PAGES_TO }, (_, i) => ({
  x: Math.round((FIELD.x + (i % FIELD.cols) * FIELD.pitchX) * 10) / 10,
  y: FIELD.y + Math.floor(i / FIELD.cols) * FIELD.pitchY,
  delay: i < PAGES_FROM ? 0 : Math.round((START + DURATION * ((i - PAGES_FROM) / (PAGES_TO - PAGES_FROM)) ** CURVE) * 1000) / 1000,
}));

/** Small paychecks filling a field, one per indexed page, with the count above. */
export default function PageField({ run }: { run: boolean }) {
  const id = useId();
  const counter = useRef<SVGTextElement>(null);

  useEffect(() => {
    const el = counter.current;
    if (!el) return;
    if (!run) {
      el.textContent = String(PAGES_TO);
      return;
    }
    el.textContent = String(PAGES_FROM);
    const controls = animate(PAGES_FROM, PAGES_TO, {
      duration: DURATION,
      delay: START,
      ease: (p: number) => p ** (1 / CURVE),
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [run]);

  return (
    <g className={run ? styles.run : undefined}>
      <defs>
        <g id={id}>
          <path d={MINI_PATH} fill={palette.snow} />
          <rect x={3} y={4} width={10} height={2.6} fill={palette.ink} />
          <rect x={3} y={9.5} width={6} height={1.6} fill={palette.ink} opacity={0.45} />
        </g>
      </defs>

      <text
        ref={counter}
        x={36}
        y={168}
        fontFamily="var(--font-sans)"
        fontSize={150}
        fontWeight={500}
        fill="currentColor"
        style={{ letterSpacing: "-0.04em", fontVariantNumeric: "tabular-nums" }}
      >
        {PAGES_TO}
      </text>
      <text x={336} y={118} fontFamily="var(--font-sans)" fontSize={36} fontWeight={500} fill="currentColor">
        Indexed pages
      </text>
      <text x={336} y={162} fontFamily="var(--font-mono)" fontSize={26} fill="currentColor" opacity={0.72} style={{ textTransform: "uppercase" }}>
        {`${PAGES_FROM} to ${PAGES_TO} in 18 days`}
      </text>

      {pages.map((p, i) => (
        <use
          key={i}
          href={`#${id}`}
          x={p.x}
          y={p.y}
          className={i < PAGES_FROM ? undefined : styles.mini}
          style={i < PAGES_FROM ? undefined : { animationDelay: `${p.delay}s` }}
        />
      ))}
    </g>
  );
}
