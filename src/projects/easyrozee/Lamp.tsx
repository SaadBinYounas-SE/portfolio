"use client";

import { motion } from "framer-motion";
import { palette } from "../_shared/grounds";
import { lampSlot, type Role } from "./data";

/** The ceramic lamp, drawn around its own centre. About 38 wide and 60 tall. */
export function LampShape() {
  return (
    <g>
      <polygon points="-11,-30 11,-30 19,-6 -19,-6" fill="currentColor" />
      <rect x={-1.5} y={-6} width={3} height={6} fill="currentColor" />
      <rect x={-5} y={-1} width={10} height={3} fill="currentColor" />
      <ellipse cx={0} cy={14} rx={13} ry={12.5} fill={palette.rock} />
      <line x1={-12} y1={11} x2={12} y2={11} stroke={palette.snow} strokeWidth={1.2} />
      <line x1={-12} y1={17} x2={12} y2={17} stroke={palette.snow} strokeWidth={1.2} />
      <rect x={-9} y={26} width={18} height={4} fill="currentColor" />
    </g>
  );
}

/** One phone's copy of the lamp. It travels to wherever the story has carried it. */
export function TravellingLamp({
  role,
  stage,
  extra,
  instant,
}: {
  role: Role;
  stage: number;
  extra: number;
  instant: boolean;
}) {
  const slot = lampSlot(role, stage, extra);
  return (
    <motion.g
      initial={false}
      animate={{ x: slot.x, y: slot.y, scale: slot.scale }}
      transition={instant ? { duration: 0 } : { duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
    >
      <LampShape />
    </motion.g>
  );
}
