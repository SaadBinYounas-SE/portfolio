import { BRANDS, LABEL_Y, LANE_H, LANE_TOPS, STAGES, type Layout } from "./data";
import styles from "./scene.module.css";

/** The new structure: three brand lanes, each split into three stages, drawn in line. */
export default function Lanes({ layout, phase, labelClass }: { layout: Layout; phase: number; labelClass: string }) {
  const { lx, lw } = layout;
  const colW = lw / 3;
  const shown = phase >= 2;
  const draw = `${styles.draw} ${shown ? styles.drawn : ""}`;

  return (
    <g>
      {LANE_TOPS.map((top, i) => {
        const delay = shown ? `${250 + i * 160}ms` : "0ms";
        return (
          <g key={top} fill="none" stroke="currentColor">
            {[1, 2].map((s) => (
              <path
                key={s}
                className={draw}
                pathLength={1}
                d={`M ${lx + s * colW} ${top} V ${top + LANE_H}`}
                strokeWidth={1.2}
                strokeOpacity={0.28}
                style={{ transitionDelay: delay }}
              />
            ))}
            <path
              className={draw}
              pathLength={1}
              d={`M ${lx} ${top} H ${lx + lw} V ${top + LANE_H} H ${lx} Z`}
              strokeWidth={1.6}
              strokeOpacity={0.75}
              style={{ transitionDelay: delay }}
            />
          </g>
        );
      })}

      <g
        className={styles.fade}
        style={{ opacity: shown ? 1 : 0 }}
        fontFamily="var(--font-mono)"
        fontSize={19}
        letterSpacing={0.4}
        fill="var(--scene-soft)"
      >
        {LANE_TOPS.map((top, i) => (
          <text key={top} className={labelClass} x={lx} y={top - 8}>
            {BRANDS[i].toUpperCase()}
          </text>
        ))}
        {STAGES.map((stage, s) => (
          <text key={stage} className={labelClass} x={lx + s * colW} y={LABEL_Y}>
            {stage.toUpperCase()}
          </text>
        ))}
      </g>
    </g>
  );
}
