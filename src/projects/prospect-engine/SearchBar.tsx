"use client";

import { QUERY } from "./data";
import styles from "./scene.module.css";

/** The search that types itself. */
export default function SearchBar({ typed, hand }: { typed: number; hand: boolean }) {
  const done = typed >= QUERY.length;
  return (
    <div className={styles.bar}>
      <span className={`${styles.mono} ${styles.barLabel}`}>Search</span>
      <span className={styles.query}>
        {QUERY.slice(0, typed)}
        {!done && <span className={`${styles.caret} ${hand ? styles.caretIdle : ""}`} />}
      </span>
      <span className={`${styles.mono} ${styles.status}`}>{hand ? "By hand" : done ? "Live" : ""}</span>
    </div>
  );
}
