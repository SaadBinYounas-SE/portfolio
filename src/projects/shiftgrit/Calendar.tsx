"use client";

import { motion } from "framer-motion";
import { palette } from "../_shared/grounds";
import { DAY, SLOT, SLOT_TEXT } from "./data";
import { transitionFor, type Cue } from "./plan";

/** One day of the clinic calendar, and the slot that locks when the call ends. */
export default function Calendar({ cue }: { cue: Cue }) {
  const bottom = DAY.top + DAY.rowH * DAY.rows.length;
  const on = cue.on;
  return (
    <g>
      <text
        x={DAY.x}
        y={DAY.top - 16}
        fill="var(--scene-soft)"
        fontFamily="var(--font-mono)"
        fontSize={22}
        letterSpacing="0.06em"
        style={{ textTransform: "uppercase" }}
      >
        {DAY.label}
      </text>

      {DAY.rows.map((row, i) =>
        row.taken ? (
          <rect
            key={`taken-${i}`}
            x={DAY.x + 8}
            y={DAY.top + i * DAY.rowH + 8}
            width={DAY.w - 16}
            height={DAY.rowH - 16}
            fill={palette.rock}
            opacity={0.55}
          />
        ) : null,
      )}

      {Array.from({ length: DAY.rows.length + 1 }, (_, i) => (
        <line
          key={`rule-${i}`}
          x1={DAY.x}
          x2={DAY.x + DAY.w}
          y1={DAY.top + i * DAY.rowH}
          y2={DAY.top + i * DAY.rowH}
          stroke="var(--scene-line)"
          strokeWidth={1.25}
        />
      ))}
      <line x1={DAY.x} x2={DAY.x} y1={DAY.top} y2={bottom} stroke="var(--scene-line)" strokeWidth={1.25} />
      <line x1={DAY.x + DAY.w} x2={DAY.x + DAY.w} y1={DAY.top} y2={bottom} stroke="var(--scene-line)" strokeWidth={1.25} />

      {/* The lock: the outline the call drew fills in, then a second frame closes round it. */}
      <motion.rect
        x={SLOT.x}
        y={SLOT.y}
        width={SLOT.w}
        height={SLOT.h}
        fill="currentColor"
        style={{ originX: 0 }}
        initial={false}
        animate={{ scaleX: on ? 1 : 0, opacity: on ? 1 : 0 }}
        transition={transitionFor(cue)}
      />
      <motion.text
        x={SLOT.x + SLOT.w / 2}
        y={SLOT.y + SLOT.h / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fill="var(--scene-bg)"
        fontFamily="var(--font-sans)"
        fontSize={26}
        fontWeight={600}
        initial={false}
        animate={{ opacity: on ? 1 : 0 }}
        transition={transitionFor(cue, 0.3)}
      >
        {SLOT_TEXT}
      </motion.text>
      <motion.rect
        x={SLOT.x - 6}
        y={SLOT.y - 6}
        width={SLOT.w + 12}
        height={SLOT.h + 12}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        initial={false}
        animate={{ opacity: on ? 1 : 0 }}
        transition={transitionFor(cue, 0.55)}
      />
    </g>
  );
}
