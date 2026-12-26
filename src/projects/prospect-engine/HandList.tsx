"use client";

import { motion } from "framer-motion";
import { handRows, shops } from "./data";
import styles from "./scene.module.css";

const SCRIBBLES = [
  "M1 3C12 1 22 5 34 3S58 1 70 3.5 90 5 99 2.5",
  "M1 2.5C14 4.5 26 1 40 3S62 5 76 2.5 92 2 99 4",
  "M1 3.5C10 2 24 4.5 36 2.5S60 4 72 2 90 4.5 99 3",
  "M1 2C16 4 30 2 44 4S70 1.5 99 3.5",
];

/** Chapter one: the same list, copied out by hand and left half finished. */
export default function HandList({ show, still }: { show: boolean; still: boolean }) {
  return (
    <motion.div
      className={styles.list}
      initial={false}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: still ? 0 : 0.3 }}
    >
      <div className={`${styles.mono} ${styles.head}`}>
        <span>List</span>
        <span>
          {handRows.length - 1} of ?
        </span>
      </div>
      <div className={styles.rows}>
        {shops.map((s, i) => {
          const hand = handRows[i];
          return (
            <div key={s.name} className={styles.row}>
              {hand && (
                <>
                  <span className={styles.handIdx}>{i + 1}.</span>
                  <span
                    className={styles.handName}
                    style={{ transform: `translateX(${hand.shift}em) rotate(${hand.tilt}deg)` }}
                  >
                    {hand.text}
                    <svg className={styles.scribble} viewBox="0 0 100 6" preserveAspectRatio="none">
                      <path
                        d={SCRIBBLES[i % SCRIBBLES.length]}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1}
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </span>
                </>
              )}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
