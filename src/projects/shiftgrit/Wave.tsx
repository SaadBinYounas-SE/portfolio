"use client";

import { motion } from "framer-motion";
import { BASE_Y, CALL_PATH, SLOT } from "./data";
import { transitionFor, type Cue } from "./plan";

/** The call: a quiet line in from the left, then the voice, then the slot it draws. */
export default function Wave({ cue, weight = 2.5 }: { cue: Cue; weight?: number }) {
  return (
    <g>
      <line x1={-1600} x2={SLOT.x} y1={BASE_Y} y2={BASE_Y} stroke="var(--scene-line)" strokeWidth={1.25} />
      <motion.path
        d={CALL_PATH}
        fill="none"
        stroke="currentColor"
        strokeWidth={weight}
        strokeLinejoin="round"
        initial={false}
        animate={{ pathLength: cue.on ? 1 : 0, opacity: cue.on ? cue.level : 0 }}
        transition={transitionFor(cue)}
      />
    </g>
  );
}
