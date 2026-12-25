"use client";

import { useRef, type CSSProperties } from "react";
import SceneFrame from "../_shared/SceneFrame";
import { useReducedMotion, useSceneView } from "../_shared/hooks";
import type { SceneProps } from "../_shared/types";
import { layouts } from "./data";
import FocusPage from "./FocusPage";
import Route, { Visitor } from "./Route";
import Wall from "./Wall";
import { usePhase } from "./usePhase";
import styles from "./scene.module.css";

/**
 * The one image: a single page template, printed into a wall of pages whose headings
 * turn from English to Dutch, with one lit path through to "Start free".
 */
export default function Scene({ mode, step = 0 }: SceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { inView, entered } = useSceneView(rootRef);
  const { phase, freeze } = usePhase({ mode, step, entered, inView, reduced });

  const layout = layouts[mode];
  const still = mode === "thumb" || reduced;
  const dutch = phase === "dutch" || phase === "path";

  const fieldStyle = {
    "--cols": layout.cols,
    "--rows": layout.rows,
    "--fit-x": layout.fitX,
    "--fit-y": layout.fitY,
    "--tpl-w": layout.templateW,
    "--tpl-h": layout.templateH,
  } as CSSProperties;

  return (
    <SceneFrame
      ground="ink"
      ref={rootRef}
      label="One blank page template is copied into a wall of pages. Their headings turn from English to Dutch, and one lit path leads to a page with a Start free button."
    >
      <div
        className={styles.stage}
        data-phase={phase}
        data-freeze={freeze ? "" : undefined}
        data-still={still ? "" : undefined}
        data-paused={inView ? undefined : ""}
      >
        <div className={styles.field} style={fieldStyle}>
          <Wall pages={layout.pages} />
          <Route />
          <FocusPage />
          <Visitor />
        </div>
        <div className={`data ${styles.lang}`}>
          <span data-on={dutch ? undefined : ""}>EN</span>
          <span data-on={dutch ? "" : undefined}>NL</span>
        </div>
      </div>
    </SceneFrame>
  );
}
