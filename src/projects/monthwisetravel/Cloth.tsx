import { memo, type CSSProperties } from "react";
import { COLS, DESTINATIONS, ROWS, STILL_SWEEP_COL, type Verdict } from "./data";
import styles from "./scene.module.css";

const pct = (n: number) => `${Math.round(n * 1e4) / 1e4}%`;

/** Pattern ids for one scene instance. */
export function hatchIds(id: string) {
  return { dense: `${id}-d`, light: `${id}-l`, denseLg: `${id}-dl`, lightLg: `${id}-ll` };
}

/** How each verdict is woven: great solid, good dense hatching, mixed light hatching, avoid empty. */
export function verdictFill(id: string, v: Verdict): string {
  const ids = hatchIds(id);
  if (v === 3) return "currentColor";
  if (v === 2) return `url(#${ids.dense})`;
  if (v === 1) return `url(#${ids.light})`;
  return "none";
}

function Hatch({ id, pitch, weight }: { id: string; pitch: number; weight: number }) {
  const p = pitch;
  return (
    <pattern id={id} width={p} height={p} patternUnits="userSpaceOnUse">
      <path
        d={`M-1,1 l2,-2 M0,${p} l${p},-${p} M${p - 1},${p + 1} l2,-2`}
        stroke="currentColor"
        strokeWidth={weight}
        fill="none"
      />
    </pattern>
  );
}

/** The hatch patterns, shared by the cloth, the pages and the legend of one instance. */
export function Hatches({ id }: { id: string }) {
  const ids = hatchIds(id);
  return (
    <svg className={styles.defs} focusable="false">
      <defs>
        <Hatch id={ids.dense} pitch={5} weight={1.3} />
        <Hatch id={ids.light} pitch={10} weight={1} />
        <Hatch id={ids.denseLg} pitch={7} weight={1.8} />
        <Hatch id={ids.lightLg} pitch={14} weight={1.3} />
      </defs>
    </svg>
  );
}

/** 15 destinations by 12 months. Cells are only drawn when `cells` is true; the grid lines always are. */
export const Cloth = memo(function Cloth({ id, cells }: { id: string; cells: boolean }) {
  return (
    <svg className={styles.svg} shapeRendering="crispEdges" focusable="false">
      {cells &&
        DESTINATIONS.map((dest, r) =>
          dest.verdicts.map((v, c) =>
            v === 0 ? null : (
              <rect
                key={`${r}-${c}`}
                className={`${styles.cell} ${v === 2 ? styles.v2 : v === 1 ? styles.v1 : ""} ${
                  c >= STILL_SWEEP_COL ? styles.late : ""
                }`}
                x={pct((c * 100) / COLS)}
                y={pct((r * 100) / ROWS)}
                width={pct(100 / COLS)}
                height={pct(100 / ROWS)}
                fill={verdictFill(id, v)}
                style={{ "--d": `${c * 260 + r * 8}ms` } as CSSProperties}
              />
            ),
          ),
        )}
      {Array.from({ length: COLS + 1 }, (_, i) => (
        <line key={`gv${i}`} className={styles.gap} x1={pct((i * 100) / COLS)} x2={pct((i * 100) / COLS)} y1="0" y2="100%" />
      ))}
      {Array.from({ length: ROWS + 1 }, (_, i) => (
        <line key={`gh${i}`} className={styles.gap} y1={pct((i * 100) / ROWS)} y2={pct((i * 100) / ROWS)} x1="0" x2="100%" />
      ))}
      {Array.from({ length: COLS + 1 }, (_, i) => (
        <line key={`rv${i}`} className={styles.rule} x1={pct((i * 100) / COLS)} x2={pct((i * 100) / COLS)} y1="0" y2="100%" />
      ))}
      {Array.from({ length: ROWS + 1 }, (_, i) => (
        <line key={`rh${i}`} className={styles.rule} y1={pct((i * 100) / ROWS)} y2={pct((i * 100) / ROWS)} x1="0" x2="100%" />
      ))}
    </svg>
  );
});

const PAGE_W = 100 / (COLS + 1);
const PAGE_H = 100 / (ROWS + 1);

/**
 * The same cloth as separate pages. One extra row and one extra column of plain
 * pages join it, so 12 by 15 becomes 13 by 16.
 */
export const Pages = memo(function Pages({ id }: { id: string }) {
  const pages = [];
  for (let j = 0; j <= ROWS; j++) {
    for (let i = 0; i <= COLS; i++) {
      const x = (i + 0.17) * PAGE_W;
      const y = (j + 0.13) * PAGE_H;
      const w = 0.66 * PAGE_W;
      const h = 0.74 * PAGE_H;
      if (i === 0 || j === 0) {
        pages.push(
          <g key={`${j}-${i}`} className={styles.hub}>
            <rect className={styles.page} x={pct(x)} y={pct(y)} width={pct(w)} height={pct(h)} fill="none" />
            <rect x={pct(x)} y={pct(y)} width={pct(w)} height={pct(h * 0.26)} fill="currentColor" />
          </g>,
        );
      } else {
        const v = DESTINATIONS[j - 1].verdicts[i - 1];
        pages.push(
          <rect
            key={`${j}-${i}`}
            className={`${styles.page} ${v === 2 ? styles.v2 : v === 1 ? styles.v1 : ""}`}
            x={pct(x)}
            y={pct(y)}
            width={pct(w)}
            height={pct(h)}
            fill={verdictFill(id, v)}
          />,
        );
      }
    }
  }
  return (
    <svg className={`${styles.svg} ${styles.pages}`} shapeRendering="crispEdges" focusable="false">
      {pages}
    </svg>
  );
});
