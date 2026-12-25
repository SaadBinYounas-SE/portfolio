"use client";

import { motion, type Variants } from "framer-motion";
import { palette } from "../_shared/grounds";
import { HAND_FOCUS, SHOP_SIZE, VIEWBOX, avenuePath, buildingPath, shopLit, shops, streetPath } from "./data";
import styles from "./scene.module.css";
import type { View } from "./usePlayback";

/** `custom` is the delay in seconds, or -1 for no transition at all. */
const timing = (d: number, duration: number) => (d < 0 ? { duration: 0 } : { duration, delay: d });

const light: Variants = {
  off: (d: number) => ({ opacity: 0, transition: d < 0 ? { duration: 0 } : { duration: 0.25 } }),
  on: (d: number) => ({ opacity: 1, transition: timing(d, 0.25) }),
  dim: (d: number) => ({ opacity: 0.2, transition: d < 0 ? { duration: 0 } : { duration: 0.35 } }),
};

const ring: Variants = {
  off: { opacity: 0, scale: 1, transition: { duration: 0 } },
  on: (d: number) =>
    d < 0
      ? { opacity: 0, scale: 1, transition: { duration: 0 } }
      : { opacity: [0.9, 0], scale: [1, 2.8], transition: { duration: 0.7, delay: d, ease: "easeOut" } },
};

const lead: Variants = {
  off: { opacity: 0, transition: { duration: 0 } },
  on: (d: number) =>
    d < 0
      ? { opacity: 0, transition: { duration: 0 } }
      : { opacity: [0, 0.7, 0], transition: { duration: 0.8, delay: d, ease: "easeOut" } },
};

const link: Variants = {
  off: { opacity: 0, transition: { duration: 0 } },
  on: (d: number) => ({ opacity: 0.4, transition: timing(d, 0.4) }),
  dim: (d: number) => ({ opacity: 0.12, transition: d < 0 ? { duration: 0 } : { duration: 0.35 } }),
};

/** The town from above. Streets and dark buildings are fixed; the shopfronts are the only light. */
export default function TownMap({ view }: { view: View }) {
  const { lit, filter, hand, stagger, still } = view;
  const half = SHOP_SIZE / 2;
  const delayFor = (i: number) => (still ? -1 : stagger ? i * 0.09 : 0);
  const focus = shops[HAND_FOCUS];

  return (
    <svg className={styles.svg} viewBox={VIEWBOX} preserveAspectRatio="xMidYMid meet">
      <path d={buildingPath} fill={palette.rock} opacity={0.3} />
      <path d={streetPath} fill="none" stroke={palette.rock} strokeOpacity={0.7} strokeWidth={1} vectorEffect="non-scaling-stroke" />
      <path d={avenuePath} fill="none" stroke={palette.mist} strokeOpacity={0.5} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />

      {/* Shops before the search reaches them: just more dark buildings. */}
      {shops.map((s) => (
        <rect key={s.name} x={s.x - half} y={s.y - half} width={SHOP_SIZE} height={SHOP_SIZE} fill={palette.rock} opacity={0.45} />
      ))}

      {/* The constellation. */}
      {shops.slice(1).map((s, i) => {
        const prev = shops[i];
        const on = shopLit(i + 1, lit);
        return (
          <motion.line
            key={s.name}
            x1={prev.x}
            y1={prev.y}
            x2={s.x}
            y2={s.y}
            stroke={palette.snow}
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
            initial={false}
            custom={delayFor(i + 1)}
            variants={link}
            animate={!on ? "off" : filter ? "dim" : "on"}
          />
        );
      })}

      {shops.map((s, i) => {
        const on = shopLit(i, lit);
        const d = delayFor(i);
        return (
          <g key={s.name}>
            {/* The line each light sends to the list: sideways, or down when the list sits below. */}
            <motion.line
              className={styles.leadH}
              x1={s.x}
              y1={s.y}
              x2={1400}
              y2={s.y}
              stroke={palette.snow}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              initial={false}
              custom={d}
              variants={lead}
              animate={on ? "on" : "off"}
            />
            <motion.line
              className={styles.leadV}
              x1={s.x}
              y1={s.y}
              x2={s.x}
              y2={1400}
              stroke={palette.snow}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              initial={false}
              custom={d}
              variants={lead}
              animate={on ? "on" : "off"}
            />
            <motion.rect
              x={s.x - half}
              y={s.y - half}
              width={SHOP_SIZE}
              height={SHOP_SIZE}
              fill="none"
              stroke={palette.snow}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              initial={false}
              custom={d}
              variants={ring}
              animate={on ? "on" : "off"}
            />
            <motion.rect
              x={s.x - half}
              y={s.y - half}
              width={SHOP_SIZE}
              height={SHOP_SIZE}
              fill={palette.snow}
              initial={false}
              custom={d}
              variants={light}
              animate={!on ? "off" : filter && s.side !== "East" ? "dim" : "on"}
            />
          </g>
        );
      })}

      {/* Chapter one: the single listing someone has open. */}
      <motion.rect
        x={focus.x - half - 5}
        y={focus.y - half - 5}
        width={SHOP_SIZE + 10}
        height={SHOP_SIZE + 10}
        fill="none"
        stroke={palette.mist}
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
        initial={false}
        animate={{ opacity: hand ? 1 : 0 }}
        transition={{ duration: still ? 0 : 0.3 }}
      />
    </svg>
  );
}
