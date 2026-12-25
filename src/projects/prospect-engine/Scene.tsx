"use client";

import { useRef } from "react";
import SceneFrame from "../_shared/SceneFrame";
import { useReducedMotion, useSceneView } from "../_shared/hooks";
import type { SceneProps } from "../_shared/types";
import HandList from "./HandList";
import ProspectList from "./ProspectList";
import SearchBar from "./SearchBar";
import TownMap from "./TownMap";
import styles from "./scene.module.css";
import { usePlayback } from "./usePlayback";

/**
 * The one image: a town at night drawn as a street map, where a typed search
 * switches on shopfronts one by one and each light becomes a row in a list.
 */
export default function Scene({ mode, step = 0 }: SceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { inView, entered } = useSceneView(rootRef);
  const view = usePlayback({ mode, step, entered, inView, reduced });

  return (
    <SceneFrame
      ground="ink"
      ref={rootRef}
      label="A street map of a town at night. A search for bakeries lights up shopfronts one by one, and each light adds a row to a prospect list."
    >
      <div className={styles.root}>
        <div className={styles.layout}>
          <SearchBar typed={view.typed} hand={view.hand} />
          <div className={styles.body}>
            <div className={styles.map}>
              <TownMap view={view} />
            </div>
            <div className={styles.panel}>
              <ProspectList view={view} />
              <HandList show={view.hand} still={view.still} />
            </div>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}
