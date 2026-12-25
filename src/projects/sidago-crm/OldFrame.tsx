import { motion } from "framer-motion";
import {
  BULGE,
  CELL,
  GRID_H,
  GRID_LABEL,
  GRID_W,
  GY,
  LABEL_Y,
  PITCH,
  centreShift,
  type Layout,
} from "./data";
import styles from "./scene.module.css";

/** The spreadsheet's frame: whole, then bowed, then burst open in the middle of its right edge. */
export default function OldFrame({
  layout,
  phase,
  still,
  patternId,
  labelClass,
  layer,
}: {
  layout: Layout;
  phase: number;
  still: boolean;
  patternId: string;
  labelClass: string;
  /** back: empty slots and label, under the cells. front: the frame's lines, over them. */
  layer: "back" | "front";
}) {
  const x0 = layout.gx;
  const x1 = layout.gx + GRID_W;
  const y1 = GY + GRID_H;
  const mid = GY + GRID_H / 2;
  const edge = (bow: number) =>
    `M ${x1} ${GY} Q ${x1 + bow} ${mid} ${x1} ${y1}`;
  const shift = phase < 2 ? centreShift(layout) : 0;

  return (
    <g
      className={styles.shift}
      style={{ transform: `translate(${shift}px, 0px)` }}
    >
      {layer === "back" ? (
        <>
          <defs>
            <pattern
              id={patternId}
              patternUnits="userSpaceOnUse"
              x={x0 + 4}
              y={GY + 4}
              width={PITCH}
              height={PITCH}
            >
              <rect
                x={0.5}
                y={0.5}
                width={CELL - 1}
                height={CELL - 1}
                fill="none"
                stroke="var(--scene-soft)"
                strokeWidth={1}
                opacity={0.3}
              />
            </pattern>
          </defs>

          {/* Empty slots left behind as the cells leave. */}
          <rect
            className={styles.fade}
            x={x0 + 4}
            y={GY + 4}
            width={GRID_W - 8}
            height={GRID_H - 8}
            fill={`url(#${patternId})`}
            style={{ opacity: phase >= 3 ? 1 : 0 }}
          />

          <text
            className={labelClass}
            x={x0}
            y={LABEL_Y}
            fontFamily="var(--font-mono)"
            fontSize={19}
            fill="var(--scene-soft)"
          >
            {GRID_LABEL.toUpperCase()}
          </text>
        </>
      ) : (
        <g fill="none" stroke="currentColor" strokeWidth={2}>
          <path d={`M ${x1} ${GY} H ${x0} V ${y1} H ${x1}`} />
          {/* Right edge. Bows when jammed, then its middle third snaps away. */}
          <motion.path
            className={`${styles.edge} ${phase >= 2 ? styles.edgeBroken : ""}`}
            pathLength={1}
            initial={false}
            animate={{ d: edge(phase >= 1 ? BULGE : 0) }}
            transition={{
              duration: still ? 0 : 0.7,
              ease: [0.6, 0.04, 0.2, 1],
            }}
          />
        </g>
      )}
    </g>
  );
}
