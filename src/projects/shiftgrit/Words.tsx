"use client";

import { motion } from "framer-motion";
import { PHRASES } from "./data";
import { transitionFor, type Cue } from "./plan";

/** The few words that lift out of the call. The caller sits above the line, the agent below. */
export default function Words({ cues }: { cues: Cue[] }) {
  return (
    <g>
      {PHRASES.map((p, i) => {
        const cue = cues[i];
        const rise = p.leader.y1 < p.leader.y2 ? 12 : -12;
        return (
          <motion.g
            key={p.text}
            initial={false}
            animate={{ opacity: cue.on ? cue.level : 0, y: cue.on ? 0 : rise }}
            transition={transitionFor(cue)}
          >
            <line
              x1={p.leader.x}
              x2={p.leader.x}
              y1={p.leader.y1}
              y2={p.leader.y2}
              stroke="var(--scene-soft)"
              strokeWidth={1.25}
            />
            <text x={p.x} y={p.y} fill="currentColor" fontFamily="var(--font-sans)" fontSize={24} fontWeight={500}>
              {p.text}
            </text>
          </motion.g>
        );
      })}
    </g>
  );
}
