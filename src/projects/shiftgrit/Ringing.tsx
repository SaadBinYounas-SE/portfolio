"use client";

import { motion } from "framer-motion";
import { NOTES, RING } from "./data";
import { EASE } from "./plan";

const NOTE = { w: 96, h: 64 } as const;
const RINGS = [18, 34, 50] as const;

/** Before the agent: an unanswered call, and a desk of paper notes. */
export default function Ringing({ on, pulse, instant }: { on: boolean; pulse: boolean; instant: boolean }) {
  const fade = { duration: instant ? 0 : on ? 0.7 : 0.35, ease: EASE };
  return (
    <motion.g initial={false} animate={{ opacity: on ? 1 : 0 }} transition={fade}>
      {NOTES.map((n) => (
        <g key={`${n.x}-${n.y}`} transform={`translate(${n.x} ${n.y}) rotate(${n.turn})`} stroke="var(--scene-soft)" fill="none" strokeWidth={1.25}>
          <rect width={NOTE.w} height={NOTE.h} fill="var(--scene-bg)" />
          <line x1={12} x2={n.tick ? 60 : 78} y1={18} y2={18} />
          <line x1={12} x2={66} y1={32} y2={32} />
          <line x1={12} x2={44} y1={46} y2={46} />
          {n.tick ? <rect x={72} y={12} width={12} height={12} /> : null}
        </g>
      ))}

      <rect x={RING.x - 6} y={RING.y - 6} width={12} height={12} fill="currentColor" />
      {RINGS.map((r, i) =>
        pulse ? (
          <motion.circle
            key={r}
            cx={RING.x}
            cy={RING.y}
            r={RINGS[2]}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            initial={{ scale: 0.2, opacity: 0 }}
            animate={{ scale: [0.2, 1], opacity: [0, 0.8, 0] }}
            transition={{ duration: 3.6, delay: i * 1.2, repeat: Infinity, ease: "easeOut" }}
          />
        ) : (
          <circle
            key={r}
            cx={RING.x}
            cy={RING.y}
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            opacity={0.8 - i * 0.28}
          />
        ),
      )}
      <text
        x={RING.x}
        y={RING.y - 68}
        textAnchor="middle"
        fill="currentColor"
        fontFamily="var(--font-mono)"
        fontSize={22}
        letterSpacing="0.06em"
        style={{ textTransform: "uppercase" }}
      >
        {RING.label}
      </text>
    </motion.g>
  );
}
