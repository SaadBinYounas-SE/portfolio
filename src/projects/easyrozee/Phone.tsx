"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { palette } from "../_shared/grounds";
import { PHONE } from "./data";
import { Mark } from "./Draw";

/** A square-cornered outlined phone with its plain label underneath. The screen lights once it is drawn. */
export function Phone({
  x,
  height,
  label,
  on,
  instant,
  children,
}: {
  x: number;
  height: number;
  label: string;
  on: boolean;
  instant: boolean;
  children: ReactNode;
}) {
  return (
    <g transform={`translate(${x} ${PHONE.top})`}>
      <motion.rect
        width={PHONE.w}
        height={height}
        fill={palette.snow}
        initial={false}
        animate={{ opacity: on ? 1 : 0 }}
        transition={instant ? { duration: 0 } : { duration: 0.4, delay: on ? 0.3 : 0 }}
      />
      {children}
      <rect width={PHONE.w} height={height} fill="none" stroke="currentColor" strokeWidth={1.5} />
      <line x1={42} y1={8} x2={58} y2={8} stroke="currentColor" strokeWidth={1.5} />
      <Mark x={PHONE.w / 2} y={height + 20} anchor="middle">
        {label}
      </Mark>
    </g>
  );
}
