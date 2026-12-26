"use client";

import { motion, type Variants } from "framer-motion";
import { FILTER_LABEL, shopLit, shops } from "./data";
import styles from "./scene.module.css";
import type { View } from "./usePlayback";

const two = (n: number) => String(n).padStart(2, "0");

/** `custom` is the delay in seconds, or -1 for no transition at all. */
const row: Variants = {
  off: (d: number) => ({ opacity: 0, y: -6, transition: d < 0 ? { duration: 0 } : { duration: 0.2 } }),
  on: (d: number) => ({ opacity: 1, y: 0, transition: d < 0 ? { duration: 0 } : { duration: 0.3, delay: d } }),
  dim: (d: number) => ({ opacity: 0.26, y: 0, transition: d < 0 ? { duration: 0 } : { duration: 0.35 } }),
};

/** The list the search fills: one row per lit shopfront. */
export default function ProspectList({ view }: { view: View }) {
  const { lit, filter, hand, stagger, still } = view;
  const east = shops.filter((s) => s.side === "East").length;
  const fade = { duration: still ? 0 : 0.3 };

  return (
    <motion.div className={styles.list} initial={false} animate={{ opacity: hand ? 0 : 1 }} transition={fade}>
      <div className={`${styles.mono} ${styles.head}`}>
        <div className={styles.headSwap}>
          <motion.div initial={false} animate={{ opacity: filter ? 0 : 1 }} transition={fade}>
            <span>Prospects</span>
            <span>{two(Math.min(lit, shops.length))}</span>
          </motion.div>
          <motion.div initial={false} animate={{ opacity: filter ? 1 : 0 }} transition={fade}>
            <span className={styles.chip}>{FILTER_LABEL}</span>
            <span>
              {east} of {shops.length}
            </span>
          </motion.div>
        </div>
      </div>
      <div className={styles.rows}>
        {shops.map((s, i) => {
          const on = shopLit(i, lit);
          return (
            <motion.div
              key={s.name}
              className={styles.row}
              initial={false}
              custom={still ? -1 : stagger ? i * 0.09 : 0}
              variants={row}
              animate={!on ? "off" : filter && s.side !== "East" ? "dim" : "on"}
            >
              <span className={`${styles.mono} ${styles.idx}`}>{two(i + 1)}</span>
              <span className={styles.name}>{s.name}</span>
              <span className={`${styles.mono} ${styles.tag}`}>{s.side}</span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
