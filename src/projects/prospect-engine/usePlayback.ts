"use client";

import { useEffect, useState } from "react";
import type { SceneMode } from "../_shared/types";
import { QUERY, REST, frames, shops } from "./data";

/** What the scene is showing right now. */
export type View = {
  /** Chapter one: nothing searched yet, the list is being copied out by hand. */
  hand: boolean;
  /** Characters of the search typed so far. */
  typed: number;
  /** Shopfronts lit so far. */
  lit: number;
  filter: boolean;
  /** Chapter mode lights the shops in a quick run when the step changes. */
  stagger: boolean;
  /** No transitions at all: thumb and reduced motion. */
  still: boolean;
};

type Args = { mode: SceneMode; step: number; entered: boolean; inView: boolean; reduced: boolean };

/**
 * card: plays once to the resting frame. hero: plays, holds on the resting frame, repeats.
 * chapter: follows `step`. thumb and reduced motion: the resting frame.
 * The first render is always the resting frame, so the server picture is the finished one.
 */
export function usePlayback({ mode, step, entered, inView, reduced }: Args): View {
  const [idx, setIdx] = useState(REST);
  const [started, setStarted] = useState(false);
  const animated = (mode === "card" || mode === "hero") && !reduced;

  useEffect(() => {
    if (!animated || !entered || !inView) return;
    let next: number;
    let delay: number;
    if (!started) {
      next = 0;
      delay = 120;
    } else if (idx < REST || mode === "hero") {
      next = (idx + 1) % frames.length;
      delay = frames[idx].hold;
    } else {
      return;
    }
    const timer = window.setTimeout(() => {
      setStarted(true);
      setIdx(next);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [animated, entered, inView, started, idx, mode]);

  if (mode === "chapter") {
    return {
      hand: step <= 0,
      typed: step <= 0 ? 0 : QUERY.length,
      lit: step <= 0 ? 0 : shops.length,
      filter: step >= 2,
      stagger: true,
      still: reduced,
    };
  }

  const frame = frames[animated ? idx : REST];
  return {
    hand: false,
    typed: frame.typed,
    lit: frame.lit,
    filter: frame.filter,
    stagger: false,
    still: !animated,
  };
}
