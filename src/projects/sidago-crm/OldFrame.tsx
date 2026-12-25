import { motion } from "framer-motion";
import { BULGE, CELL, GRID_H, GRID_LABEL, GRID_W, GY, LABEL_Y, PITCH, centreShift, type Layout } from "./data";
import styles from "./scene.module.css";

/** The spreadsheet's frame: whole, then bowed, then burst open on its right edge. */
export default function OldFrame({
  layout,
  phase,
  still,
  patternId,
  labelClass,
}: {
  layout: Layout;
  phase: number;
  still: boolean;
  patternId: string;
  labelClass: string;
}) {
  const x0 = layout.gx;
  const x1 = layout.gx + GRID_W;
  const y1 = GY + GRID_H;
  const mid = GY + GRID_H / 2;
  const edge = (bow: number) => `M ${x1} ${GY} Q ${x1 + bow} ${mid} ${x1} ${y1}`;
  const shift = phase < 2 ? centreShift(layout) : 0;
  const emptied = phase >= 3;

  return (
    <g className={styles.shift} style={{ transform: `translate(${shift}px, 0px)` }}>
      <defs>
        <pattern id={patternId} patternUnits="userSpaceOnUse" x={x0 + 4} y={GY + 4} width={PITCH} height={PITCH}>
          <rect x={0.5} y={0.5} width={CELL - 1} height={CELL - 1} fill="none" stroke="var(--scene-soft)" strokeWidth={1} opacity={0.32} />
        </pattern>
      </defs>

      {/* Empty slots left behind once the cells have gone. */}
      <rect
        className={styles.fade}
        x={x0 + 4}
        y={GY + 4}
        width={GRID_W - 8}
        height={GRID_H - 8}
        fill={`url(#${patternId})`}
        style={{ opacity: emptied ? 1 : 0 }}
      />

      <g className={styles.fade} style={{ opacity: emptied ? 0.5 : 0.92 }} fill="none" stroke="currentColor" strokeWidth={1.6}>
        <path d={`M ${x1} ${GY} H ${x0} V ${y1} H ${x1}`} />
        <motion.path
          initial={false}
          animate={{ d: edge(phase === 1 ? BULGE : 0), opacity: phase <= 1 ? 1 : 0 }}
          transition={{ duration: still ? 0 : phase === 1 ? 0.7 : 0.25, ease: [0.6, 0.04, 0.2, 1] }}
        />
        {/* What is left of the right edge after it gives way. */}
        <g className={styles.fade} style={{ opacity: phase >= 2 ? 1 : 0 }}>
          <path d={`M ${x1} ${GY} Q ${x1 + 1} ${GY + 24} ${x1 + 13} ${GY + 42}`} />
          <path d={`M ${x1} ${y1} Q ${x1 + 1} ${y1 - 24} ${x1 + 13} ${y1 - 42}`} />
        </g>
      </g>

      <text
        className={labelClass}
        x={x0}
        y={LABEL_Y}
        fontFamily="var(--font-mono)"
        fontSize={19}
        letterSpacing={0.4}
        fill="var(--scene-soft)"
      >
        {GRID_LABEL.toUpperCase()}
      </text>
    </g>
  );
}
