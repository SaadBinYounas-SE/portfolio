"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { MARK_SIZE } from "./data";

/** A piece of a screen that draws in once the lamp has arrived, and clears quickly when it leaves. */
export function Draw({
  on,
  order = 0,
  instant,
  children,
}: {
  on: boolean;
  order?: number;
  instant: boolean;
  children: ReactNode;
}) {
  const transition = instant
    ? { duration: 0 }
    : on
      ? { duration: 0.45, delay: 0.45 + order * 0.09, ease: "easeOut" as const }
      : { duration: 0.25 };
  return (
    <motion.g initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : 5 }} transition={transition}>
      {children}
    </motion.g>
  );
}

/** Small instrument label inside the artwork. */
export function Mark({
  x,
  y,
  children,
  fill = "currentColor",
  anchor = "start",
}: {
  x: number;
  y: number;
  children: string;
  fill?: string;
  anchor?: "start" | "middle";
}) {
  return (
    <text
      x={x}
      y={y}
      fill={fill}
      textAnchor={anchor}
      fontFamily="var(--font-mono)"
      fontSize={MARK_SIZE}
      letterSpacing={0.5}
    >
      {children}
    </text>
  );
}
