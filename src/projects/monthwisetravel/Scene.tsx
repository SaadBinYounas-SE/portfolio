"use client";

import { useCallback, useId, useRef, useState, type AnimationEvent, type CSSProperties } from "react";
import SceneFrame from "../_shared/SceneFrame";
import { useReducedMotion, useSceneView } from "../_shared/hooks";
import type { SceneProps } from "../_shared/types";
import AnswerGrid from "./AnswerGrid";
import { Cloth, Hatches, Pages, hatchIds } from "./Cloth";
import { DEFAULT_COL, DEFAULT_ROW } from "./data";
import { ChapterFoot, Legend, MonthLabels, NameLabels, Question } from "./parts";
import styles from "./scene.module.css";

/**
 * The one image: a cloth woven from 15 destinations and 12 months. Solid is great, dense
 * hatching is good, light hatching is mixed, empty is avoid. A year crosses it from
 * January to December and each cell takes its verdict.
 *
 * rest:    the whole cloth (the still, and what the server renders)
 * once:    one sweep, then rest (card) or idle (hero)
 * idle:    the whole cloth, with the year line passing now and then
 * empty:   chapter 1, the bare grid and one question mark
 * partial: chapter 2 as a still, the year part of the way across
 * loop:    chapter 2 in motion
 * pages:   chapter 3, the cloth as 208 small pages
 */
type View = "rest" | "once" | "idle" | "empty" | "partial" | "loop" | "pages";

export default function Scene({ mode, step = 0 }: SceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const reduced = useReducedMotion();
  const { inView, entered } = useSceneView(rootRef);
  const [swept, setSwept] = useState(false);
  const [active, setActive] = useState<[number, number]>([DEFAULT_ROW, DEFAULT_COL]);

  const moving = entered && !reduced;
  let view: View = "rest";
  if (mode === "chapter") {
    if (step <= 0) view = "empty";
    else if (step === 1) view = moving ? "loop" : "partial";
    else view = "pages";
  } else if (mode !== "thumb" && moving) {
    if (!swept) view = "once";
    else if (mode === "hero") view = "idle";
  }

  const onBarEnd = (e: AnimationEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget && view === "once") setSwept(true);
  };

  const onPick = useCallback((row: number, col: number) => setActive([row, col]), []);

  const marked = mode === "hero" ? active : view === "empty" ? [DEFAULT_ROW, DEFAULT_COL] : [-1, -1];
  const ids = hatchIds(id);
  const vars = {
    "--hatch-dense-lg": `url(#${ids.denseLg})`,
    "--hatch-light-lg": `url(#${ids.lightLg})`,
  } as CSSProperties;

  return (
    <SceneFrame
      ground="snow"
      label="A grid of 15 destinations by 12 months, woven like cloth. Each cell is marked great, good, mixed or avoid."
      ref={rootRef}
      controls={mode === "hero" ? <AnswerGrid id={id} row={active[0]} col={active[1]} onPick={onPick} /> : undefined}
    >
      <Hatches id={id} />
      <div className={styles.stage}>
        <div className={styles.layout} data-mode={mode} data-view={view} data-run={inView ? "1" : "0"} style={vars}>
          <MonthLabels activeCol={marked[1]} />
          <NameLabels activeRow={marked[0]} />
          <div className={styles.plot}>
            {view === "pages" ? <Pages id={id} /> : <Cloth id={id} cells={view !== "empty"} />}
            {mode === "chapter" && <Question />}
            <div className={styles.bar} onAnimationEnd={onBarEnd} />
          </div>
          {mode === "card" && (
            <div className={styles.foot}>
              <Legend id={id} />
            </div>
          )}
          {mode === "chapter" && (
            <div className={styles.foot}>
              <ChapterFoot id={id} step={step} />
            </div>
          )}
        </div>
      </div>
    </SceneFrame>
  );
}
