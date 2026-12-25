"use client";

import { useEffect, useState } from "react";
import type { SceneMode } from "../_shared/types";
import { CARD_TIMELINE, CHAPTER_STAGES, HERO_DWELL, HERO_FIRST_HOLD, REST, STAGE_COUNT } from "./data";

/** Works out which stage of the story the scene should show right now. */
export function useStage(
  mode: SceneMode,
  step: number,
  entered: boolean,
  inView: boolean,
  reduced: boolean,
): number {
  const [played, setPlayed] = useState({ stage: REST, runs: 0 });

  // Card: play once from the lone lamp to the resting frame.
  useEffect(() => {
    if (mode !== "card" || !entered || reduced) return;
    const timers = CARD_TIMELINE.map(([at, stage]) =>
      window.setTimeout(() => setPlayed({ stage, runs: 1 }), at),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [mode, entered, reduced]);

  // Hero: loop gently, paused while off screen.
  useEffect(() => {
    if (mode !== "hero" || !inView || reduced) return;
    const wait = played.stage === REST && played.runs === 0 ? HERO_FIRST_HOLD : HERO_DWELL[played.stage];
    const timer = window.setTimeout(
      () => setPlayed((p) => ({ stage: (p.stage + 1) % STAGE_COUNT, runs: p.runs + 1 })),
      wait,
    );
    return () => window.clearTimeout(timer);
  }, [mode, inView, reduced, played]);

  if (mode === "thumb") return REST;
  if (mode === "chapter") {
    const i = Math.min(Math.max(Math.round(step), 0), CHAPTER_STAGES.length - 1);
    return CHAPTER_STAGES[i];
  }
  return reduced ? REST : played.stage;
}
