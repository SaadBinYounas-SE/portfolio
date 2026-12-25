"use client";

import { motion, type Variants } from "framer-motion";
import { palette } from "../_shared/grounds";
import {
  AVENUE_WIDTH,
  HAND_FOCUS,
  TAG_SIZE,
  VIEWBOX,
  avenuePath,
  blockPath,
  buildingPath,
  park,
  shopLit,
  shops,
  type Shop,
} from "./data";
import styles from "./scene.module.css";
import type { View } from "./usePlayback";

/** `custom` is the delay in seconds, or -1 for no transition at all. */
const light: Variants = {
  off: (d: number) => ({ opacity: 0, transition: d < 0 ? { duration: 0 } : { duration: 0.25 } }),
  on: (d: number) => ({ opacity: 1, transition: d < 0 ? { duration: 0 } : { duration: 0.25, delay: d } }),
  dim: (d: number) => ({ opacity: 0.22, transition: d < 0 ? { duration: 0 } : { duration: 0.35 } }),
};

const ring: Variants = {
  off: { opacity: 0, scale: 1, transition: { duration: 0 } },
  on: (d: number) =>
    d < 0
      ? { opacity: 0, scale: 1, transition: { duration: 0 } }
      : { opacity: [0.9, 0], scale: [1, 2.6], transition: { duration: 0.7, delay: d, ease: "easeOut" } },
};

const lead: Variants = {
  off: { opacity: 0, transition: { duration: 0 } },
  on: (d: number) =>
    d < 0
      ? { opacity: 0, transition: { duration: 0 } }
      : { opacity: [0, 0.6, 0], transition: { duration: 0.8, delay: d, ease: "easeOut" } },
};

const two = (n: number) => String(n).padStart(2, "0");

/** The awning: a short line over the pavement, a little wider than the shop. */
function awning(s: Shop) {
  const o = 2.5;
  const e = 2;
  if (s.face === "S") return { x1: s.x - e, x2: s.x + s.w + e, y1: s.y + s.h + o, y2: s.y + s.h + o };
  if (s.face === "N") return { x1: s.x - e, x2: s.x + s.w + e, y1: s.y - o, y2: s.y - o };
  if (s.face === "E") return { x1: s.x + s.w + o, x2: s.x + s.w + o, y1: s.y - e, y2: s.y + s.h + e };
  return { x1: s.x - o, x2: s.x - o, y1: s.y - e, y2: s.y + s.h + e };
}

/** The number tag sits inside the block, behind the shop. */
function tag(s: Shop) {
  const mid = s.y + s.h / 2 + TAG_SIZE * 0.36;
  if (s.face === "S") return { x: s.x + s.w / 2, y: s.y - 4, anchor: "middle" as const };
  if (s.face === "N") return { x: s.x + s.w / 2, y: s.y + s.h + TAG_SIZE, anchor: "middle" as const };
  if (s.face === "E") return { x: s.x - 4, y: mid, anchor: "end" as const };
  return { x: s.x + s.w + 4, y: mid, anchor: "start" as const };
}

/** The town from above: blocks, footprints and streets are fixed; the shopfronts are the only light. */
export default function TownMap({ view }: { view: View }) {
  const { lit, filter, hand, stagger, still } = view;
  const delayFor = (i: number) => (still ? -1 : stagger ? i * 0.09 : 0);
  const focus = shops[HAND_FOCUS];

  return (
    <svg className={styles.svg} viewBox={VIEWBOX} preserveAspectRatio="xMidYMid meet">
      {/* Blocks are filled; the streets are the ink left between them. */}
      <path d={blockPath} fill={palette.rock} opacity={0.34} />
      <rect x={park.x + 2} y={park.y + 2} width={park.w - 4} height={park.h - 4} fill="none" stroke={palette.rock} strokeWidth={1} vectorEffect="non-scaling-stroke" />
      <path d={buildingPath} fill={palette.rock} opacity={0.85} />
      <path d={avenuePath} fill="none" stroke={palette.ink} strokeWidth={AVENUE_WIDTH} />

      {/* Shops before the search reaches them: just more buildings. */}
      {shops.map((s) => (
        <rect key={s.name} x={s.x} y={s.y} width={s.w} height={s.h} fill={palette.rock} opacity={0.85} />
      ))}

      {shops.map((s, i) => {
        const on = shopLit(i, lit);
        const d = delayFor(i);
        const state = !on ? "off" : filter && s.side !== "East" ? "dim" : "on";
        const cx = s.x + s.w / 2;
        const cy = s.y + s.h / 2;
        const t = tag(s);
        return (
          <g key={s.name}>
            {/* The line each light sends to the list: sideways, or down when the list sits below. */}
            <motion.line className={styles.leadH} x1={cx} y1={cy} x2={1400} y2={cy} stroke={palette.snow} strokeWidth={1} vectorEffect="non-scaling-stroke" initial={false} custom={d} variants={lead} animate={on ? "on" : "off"} />
            <motion.line className={styles.leadV} x1={cx} y1={cy} x2={cx} y2={1400} stroke={palette.snow} strokeWidth={1} vectorEffect="non-scaling-stroke" initial={false} custom={d} variants={lead} animate={on ? "on" : "off"} />
            <motion.rect x={s.x} y={s.y} width={s.w} height={s.h} fill="none" stroke={palette.snow} strokeWidth={1} vectorEffect="non-scaling-stroke" initial={false} custom={d} variants={ring} animate={on ? "on" : "off"} />
            <motion.g initial={false} custom={d} variants={light} animate={state}>
              <rect x={s.x} y={s.y} width={s.w} height={s.h} fill={palette.snow} />
              <line {...awning(s)} stroke={palette.snow} strokeWidth={1.6} />
              <text className={styles.mapTag} x={t.x} y={t.y} textAnchor={t.anchor} fontSize={TAG_SIZE} fontFamily="var(--font-mono)" fill={palette.snow}>
                {two(i + 1)}
              </text>
            </motion.g>
          </g>
        );
      })}

      {/* Chapter one: the single listing someone has open. */}
      <motion.rect
        x={focus.x - 6}
        y={focus.y - 6}
        width={focus.w + 12}
        height={focus.h + 12}
        fill="none"
        stroke={palette.snow}
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
        initial={false}
        animate={{ opacity: hand ? 1 : 0 }}
        transition={{ duration: still ? 0 : 0.3 }}
      />
    </svg>
  );
}
