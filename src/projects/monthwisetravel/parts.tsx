import type { CSSProperties } from "react";
import { verdictFill } from "./Cloth";
import { COLS, DEFAULT_COL, DEFAULT_ROW, DESTINATIONS, LEGEND, MONTHS, PAGE_COUNT, ROWS, VERDICT_WORDS, type Verdict } from "./data";
import styles from "./scene.module.css";

/** J F M A M J J A S O N D across the top. */
export function MonthLabels({ activeCol }: { activeCol: number }) {
  return (
    <div className={styles.months}>
      {MONTHS.map((m, c) => (
        <span
          key={m}
          className={`${styles.month} ${c === activeCol ? styles.on : ""}`}
          style={{ "--d": `${c * 260}ms`, "--di": `${7200 + c * 390}ms` } as CSSProperties}
        >
          {m[0]}
        </span>
      ))}
    </div>
  );
}

/** The names kept when rows are too short to label every one. */
const KEPT = new Set(["Bali", "Lisbon", "Cape Town", "Hanoi", "Banff"]);

/** Destination names down the side. Dropped by CSS when the rows get too short to read. */
export function NameLabels({ activeRow }: { activeRow: number }) {
  return (
    <div className={styles.names}>
      {DESTINATIONS.map((d, r) => (
        <span key={d.name} className={`${styles.name} ${KEPT.has(d.name) ? styles.keep : ""} ${r === activeRow ? styles.on : ""}`}>
          {d.name}
        </span>
      ))}
    </div>
  );
}

/** The four treatments, named. */
export function Legend({ id, active = -1 }: { id: string; active?: number }) {
  return (
    <ul className={styles.legend}>
      {LEGEND.map((v: Verdict) => (
        <li key={v} className={`${styles.legendItem} ${v === active ? styles.legendOn : ""}`}>
          <svg className={styles.swatch} aria-hidden focusable="false">
            <rect width="100%" height="100%" fill={verdictFill(id, v)} />
          </svg>
          {VERDICT_WORDS[v]}
        </li>
      ))}
    </ul>
  );
}

/** One marked cell in the empty grid: Lisbon in May, with a question mark. */
export function Question() {
  const left = `${(DEFAULT_COL * 100) / COLS}%`;
  const top = `${(DEFAULT_ROW * 100) / ROWS}%`;
  const width = `${100 / COLS}%`;
  const height = `${100 / ROWS}%`;
  return (
    <>
      <div className={`${styles.q} ${styles.qH}`} style={{ top: `${((DEFAULT_ROW + 0.5) * 100) / ROWS}%`, width: left }} />
      <div className={`${styles.q} ${styles.qV}`} style={{ left: `${((DEFAULT_COL + 0.5) * 100) / COLS}%`, height: top }} />
      <div className={`${styles.q} ${styles.qCell}`} style={{ left, top, width, height }}>
        ?
      </div>
    </>
  );
}

/** The line under the cloth in a case study chapter. */
export function ChapterFoot({ id, step }: { id: string; step: number }) {
  if (step <= 0) {
    return (
      <div key="q" className={styles.caption}>
        <span className={styles.question}>When should I go?</span>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div key="l" className={styles.caption}>
        <Legend id={id} />
      </div>
    );
  }
  return (
    <div key="p" className={styles.caption}>
      <span className={styles.count}>{PAGE_COUNT}</span>
      <span className={styles.unit}>pages</span>
    </div>
  );
}
