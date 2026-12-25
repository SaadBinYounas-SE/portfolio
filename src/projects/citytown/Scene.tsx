"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import SceneFrame from "../_shared/SceneFrame";
import { useReducedMotion, useSceneView } from "../_shared/hooks";
import type { SceneProps } from "../_shared/types";
import CityPicker from "./CityPicker";
import PageField from "./PageField";
import Paycheck from "./Paycheck";
import { SCENE_LABEL, SOURCE, cities, defaultCity } from "./data";
import { VIEW } from "./geometry";
import styles from "./scene.module.css";

/**
 * The one image: a printed paycheck with tax, rent and everyday costs torn off in true
 * proportion, and "You keep $41,513" left on the paper that remains.
 */
export default function Scene({ mode, step = 0 }: SceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { entered } = useSceneView(rootRef);

  const [cityId, setCityId] = useState(defaultCity.id);
  const [picks, setPicks] = useState(0);
  const city = cities.find((c) => c.id === cityId) ?? defaultCity;

  // Chapter mode: only animate the field once the step has moved since mount.
  const [firstStep] = useState(step);
  const [moved, setMoved] = useState(false);
  if (!moved && step !== firstStep) setMoved(true);

  const chapter = mode === "chapter";
  const hero = mode === "hero";
  const playsOnce = (mode === "card" || hero) && !reduced;

  // card and hero: rest on the torn frame, then replay the tear on entry and on each city change.
  const play = playsOnce && (entered || picks > 0);
  const paperKey = play ? `play-${picks}` : "rest";
  const paperState = chapter && step <= 0 ? "whole" : "torn";
  const field = chapter && step >= 2;
  const fade = { duration: reduced ? 0 : 0.45 };

  const pick = (id: string) => {
    if (id === cityId) return;
    setCityId(id);
    setPicks((n) => n + 1);
  };

  return (
    <SceneFrame
      ground="ice"
      label={SCENE_LABEL}
      ref={rootRef}
      controls={hero ? <CityPicker city={city} onPick={pick} /> : undefined}
    >
      <div className={`${styles.root} ${hero ? styles.hero : ""}`}>
        <div className={styles.layout}>
          <div className={styles.art}>
            <svg className={styles.svg} viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} preserveAspectRatio="xMidYMid meet">
              <motion.g initial={false} animate={{ opacity: field ? 0 : 1, scale: field ? 0.84 : 1 }} transition={fade}>
                <Paycheck key={paperKey} city={city} state={paperState} play={play} still={reduced} />
              </motion.g>
              {chapter && (
                <motion.g
                  initial={false}
                  animate={{ opacity: field ? 1 : 0 }}
                  transition={{ ...fade, delay: field && !reduced ? 0.2 : 0 }}
                >
                  <PageField run={field && moved && !reduced} />
                </motion.g>
              )}
            </svg>
          </div>
          {mode !== "thumb" && <p className={`data ${styles.source} ${field ? styles.sourceOff : ""}`}>{SOURCE}</p>}
        </div>
      </div>
    </SceneFrame>
  );
}
