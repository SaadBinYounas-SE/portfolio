import { CELL, TINTS, cellView, cells, type Flow, type Layout, type Placement } from "./data";
import styles from "./scene.module.css";

/** One small square per lead, in its brand's grey. The same squares jam the grid, cross the gap and sit in the lanes. */
export default function Cells({
  layout,
  phase,
  filled,
  flow,
  placed,
  stutter,
}: {
  layout: Layout;
  phase: number;
  filled: boolean;
  flow: Flow;
  placed: Map<number, Placement>;
  /** Cells shake against the frame (jam state, on screen, motion allowed). */
  stutter: boolean;
}) {
  return (
    <g stroke="var(--scene-bg)" strokeWidth={1}>
      {cells.map((cell) => {
        const v = cellView(cell, phase, filled, flow, placed, layout);
        return (
          <rect
            key={cell.id}
            className={stutter && cell.jitter ? `${styles.cell} ${styles.jitter}` : styles.cell}
            width={CELL}
            height={CELL}
            fill={TINTS[cell.brand]}
            style={{
              transform: `translate(${v.x}px, ${v.y}px) scale(${v.s ?? 1})`,
              opacity: v.o,
              transitionDelay: `${v.delayMove}ms, ${v.delayFade}ms`,
            }}
          />
        );
      })}
    </g>
  );
}
