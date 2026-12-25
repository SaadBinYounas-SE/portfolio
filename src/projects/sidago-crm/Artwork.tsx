import { useId, useMemo } from "react";
import Cells from "./Cells";
import Lanes from "./Lanes";
import OldFrame from "./OldFrame";
import { lanePlacements, type Flow, type Layout } from "./data";
import styles from "./scene.module.css";

/** The whole picture for one layout. State comes in from Scene; nothing here keeps time. */
export default function Artwork({
  layout,
  phase,
  filled,
  flow,
  still,
  stutter,
  labels,
  className = "",
}: {
  layout: Layout;
  phase: number;
  filled: boolean;
  flow: Flow;
  /** No transitions: thumb, reduced motion, or a hard cut in the sequence. */
  still: boolean;
  stutter: boolean;
  /** "auto" drops the labels when the scene is too small to read them. */
  labels: "auto" | "always";
  className?: string;
}) {
  const patternId = `sidago-slots-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const placed = useMemo(() => lanePlacements(flow, layout), [flow, layout]);
  const labelClass = labels === "always" ? styles.labelAlways : styles.label;

  return (
    <div className={`${styles.wrap} ${still ? styles.still : ""} ${className}`}>
      <svg className={styles.svg} viewBox={`0 0 ${layout.w} ${layout.h}`} preserveAspectRatio="xMidYMid meet" focusable="false">
        <Lanes layout={layout} phase={phase} labelClass={labelClass} />
        <OldFrame layout={layout} phase={phase} still={still} patternId={patternId} labelClass={labelClass} layer="back" />
        <Cells layout={layout} phase={phase} filled={filled} flow={flow} placed={placed} stutter={stutter} />
        <OldFrame layout={layout} phase={phase} still={still} patternId={patternId} labelClass={labelClass} layer="front" />
      </svg>
    </div>
  );
}
