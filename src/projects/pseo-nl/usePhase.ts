"use client";

import { useEffect, useState } from "react";
import type { SceneMode } from "../_shared/types";
import { holds } from "./data";

/**
 * template: one blank page, alone.
 * wall: copies print outwards, headings in English.
 * english: the built wall, back in English (hero loop only).
 * dutch: the wave has crossed and the headings are Dutch.
 * path: one page lifts forward and a path is lit to "Start free".
 */
export type Phase = "template" | "wall" | "english" | "dutch" | "path";

type Options = {
  mode: SceneMode;
  step: number;
  entered: boolean;
  inView: boolean;
  reduced: boolean;
};

export function usePhase({ mode, step, entered, inView, reduced }: Options): { phase: Phase; freeze: boolean } {
  const plays = (mode === "card" || mode === "hero") && !reduced;
  const loops = mode === "hero";

  // Card and hero: rest on the finished frame until seen, then play from the single template.
  const [seq, setSeq] = useState<Phase | null>(null);

  useEffect(() => {
    if (!plays || !entered || !inView) return;
    let next: Phase | null = null;
    let delay = 0;
    if (seq === null) [next, delay] = ["template", holds.start];
    else if (seq === "template") [next, delay] = ["wall", holds.template];
    else if (seq === "wall") [next, delay] = ["dutch", holds.wall];
    else if (seq === "english") [next, delay] = ["dutch", holds.english];
    else if (seq === "dutch") [next, delay] = ["path", holds.dutch];
    else if (loops) [next, delay] = ["english", holds.path];
    if (next === null) return;
    const to = next;
    const timer = window.setTimeout(() => setSeq(to), delay);
    return () => window.clearTimeout(timer);
  }, [plays, loops, entered, inView, seq]);

  // Chapter: the step picks the state. In step 1 the wall builds first, then the wave crosses.
  const [prevStep, setPrevStep] = useState(step);
  const [waved, setWaved] = useState(false);
  const [fromTemplate, setFromTemplate] = useState(false);
  if (prevStep !== step) {
    setPrevStep(step);
    setWaved(step >= 2 || (step === 1 && prevStep >= 2));
    setFromTemplate(prevStep <= 0);
  }

  const waiting = mode === "chapter" && !reduced && step === 1 && !waved && entered && inView;
  useEffect(() => {
    if (!waiting) return;
    const timer = window.setTimeout(
      () => setWaved(true),
      fromTemplate ? holds.chapterBuild : holds.chapterSettle,
    );
    return () => window.clearTimeout(timer);
  }, [waiting, fromTemplate]);

  if (mode === "chapter") {
    if (step <= 0) return { phase: "template", freeze: false };
    if (step >= 2) return { phase: "path", freeze: false };
    if (reduced) return { phase: "dutch", freeze: true };
    return { phase: waved ? "dutch" : "wall", freeze: false };
  }
  if (!plays) return { phase: "path", freeze: false };
  return { phase: seq ?? "path", freeze: false };
}
