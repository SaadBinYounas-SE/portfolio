"use client";

import { motion } from "framer-motion";
import { trace } from "./data";
import { Mark } from "./Draw";

/** After a purchase: the lamp's way back, drawn from the customer's phone across to the seller's. */
export function Trace({ on, instant }: { on: boolean; instant: boolean }) {
  const at = (delay: number, duration = 0.35) =>
    instant ? { duration: 0 } : on ? { duration, delay, ease: "easeInOut" as const } : { duration: 0.2 };
  const line = { pathLength: on ? 1 : 0, opacity: on ? 1 : 0 };
  const show = { opacity: on ? 1 : 0 };

  return (
    <g>
      <motion.path
        d={trace.out}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        initial={false}
        animate={line}
        transition={at(0.3)}
      />
      <motion.g initial={false} animate={show} transition={at(0.6, 0.25)}>
        <Mark x={trace.label.x} y={trace.label.y} anchor="middle">
          {trace.label.text}
        </Mark>
      </motion.g>
      <motion.path
        d={trace.back}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.2}
        initial={false}
        animate={line}
        transition={at(0.75)}
      />
      <motion.polygon
        points={trace.arrow}
        fill="currentColor"
        initial={false}
        animate={show}
        transition={at(1.05, 0.2)}
      />
    </g>
  );
}
