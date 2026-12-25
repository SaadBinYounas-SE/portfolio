import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import { COLS, DESTINATIONS, MONTHS, ROWS, VERDICT_WORDS, answer } from "./data";
import { Legend } from "./parts";
import styles from "./scene.module.css";

const cellId = (id: string, row: number, col: number) => `${id}-c${row}-${col}`;

function cellFromEvent(target: EventTarget): [number, number] | null {
  if (!(target instanceof HTMLElement)) return null;
  const { r, c } = target.dataset;
  if (r === undefined || c === undefined) return null;
  return [Number(r), Number(c)];
}

/**
 * The real controls of the hero: one focusable grid laid exactly over the cloth, and the
 * answer in words. Point, tap, or focus the grid and move with the arrow keys.
 */
export default function AnswerGrid({
  id,
  row,
  col,
  onPick,
}: {
  id: string;
  row: number;
  col: number;
  onPick: (row: number, col: number) => void;
}) {
  const dest = DESTINATIONS[row];
  const verdict = dest.verdicts[col];

  const pickFrom = (e: PointerEvent | MouseEvent) => {
    const cell = cellFromEvent(e.target);
    if (cell && (cell[0] !== row || cell[1] !== col)) onPick(cell[0], cell[1]);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    let r = row;
    let c = col;
    if (e.key === "ArrowRight") c = Math.min(COLS - 1, col + 1);
    else if (e.key === "ArrowLeft") c = Math.max(0, col - 1);
    else if (e.key === "ArrowDown") r = Math.min(ROWS - 1, row + 1);
    else if (e.key === "ArrowUp") r = Math.max(0, row - 1);
    else if (e.key === "Home") c = 0;
    else if (e.key === "End") c = COLS - 1;
    else if (e.key === "PageUp") r = 0;
    else if (e.key === "PageDown") r = ROWS - 1;
    else return;
    e.preventDefault();
    if (r !== row || c !== col) onPick(r, c);
  };

  return (
    <div className={`${styles.stage} ${styles.overlay}`}>
      <div className={styles.layout} data-mode="hero">
        <div className={styles.panel}>
          <p className={styles.answer} aria-live="polite" aria-atomic="true">
            {dest.name} in {MONTHS[col]}: <span className={styles.verdict}>{VERDICT_WORDS[verdict]}</span>
          </p>
          <Legend id={id} active={verdict} />
        </div>
        <div className={styles.plot}>
          <div
            className={styles.hit}
            role="grid"
            tabIndex={0}
            aria-label="Verdicts for 15 destinations by month. Use the arrow keys to move between cells."
            aria-rowcount={ROWS}
            aria-colcount={COLS}
            aria-activedescendant={cellId(id, row, col)}
            onKeyDown={onKeyDown}
            onPointerOver={pickFrom}
            onClick={pickFrom}
          >
            {DESTINATIONS.map((d, r) => (
              <div key={d.name} role="row" className={styles.hitRow}>
                {d.verdicts.map((_, c) => (
                  <div
                    key={c}
                    id={cellId(id, r, c)}
                    role="gridcell"
                    aria-label={answer(r, c)}
                    aria-selected={r === row && c === col}
                    data-r={r}
                    data-c={c}
                    className={`${styles.hitCell} ${r === row && c === col ? styles.hitOn : ""}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
