"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import SceneFrame from "../_shared/SceneFrame";
import { useReducedMotion, useSceneView } from "../_shared/hooks";
import type { SceneProps } from "../_shared/types";
import Artwork from "./Artwork";
import { REST, SCENE_LABEL, STANDARD, TIMELINE, WIDE, flowReducer, initialFlow } from "./data";

/**
 * Sidago CRM. Pressure, then release: a spreadsheet packed with leads presses against
 * its own frame, the frame gives way, and the same cells settle into three brand lanes.
 */
export default function Scene({ mode, step = 0 }: SceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { inView, entered } = useSceneView(ref);

  // card and hero play the sequence once; until then they show the finished frame.
  const plays = (mode === "card" || mode === "hero") && !reduced;
  const [frame, setFrame] = useState(REST);
  const [played, setPlayed] = useState(false);
  const [flow, dispatch] = useReducer(flowReducer, initialFlow);

  useEffect(() => {
    if (!plays || !entered || played) return;
    const id = window.setTimeout(() => {
      setPlayed(true);
      setFrame(0);
    }, 0);
    return () => window.clearTimeout(id);
  }, [plays, entered, played]);

  useEffect(() => {
    if (!plays || !inView) return;
    const hold = TIMELINE[frame].hold;
    if (hold === undefined) return;
    const id = window.setTimeout(() => setFrame((f) => Math.min(f + 1, REST)), hold);
    return () => window.clearTimeout(id);
  }, [plays, inView, frame]);

  const current = plays ? TIMELINE[frame] : TIMELINE[REST];
  const phase = mode === "chapter" ? Math.max(0, Math.min(4, Math.round(step))) : current.phase;
  const filled = mode === "chapter" ? true : current.filled;
  const still = reduced || mode === "thumb" || Boolean(current.instant);
  const live = inView && !reduced && mode !== "thumb";

  // Lanes keep moving in the hero and in the last chapter, only while on screen.
  const flowing = live && phase === 4 && (mode === "hero" || mode === "chapter");
  useEffect(() => {
    if (!flowing) return;
    const id = window.setTimeout(() => dispatch({ type: "tick" }), flow.fresh ? 2800 : 1300);
    return () => window.clearTimeout(id);
  }, [flowing, flow.fresh, flow.t]);

  // Away from the last state, mark the lanes rested so the next crossing staggers again.
  useEffect(() => {
    if (phase === 4 || flow.fresh) return;
    const id = window.setTimeout(() => dispatch({ type: "rest" }), 0);
    return () => window.clearTimeout(id);
  }, [phase, flow.fresh]);

  const replay = () => {
    dispatch({ type: "reset" });
    setFrame(0);
  };

  const shared = { phase, filled, flow, still, stutter: live && phase === 1 };

  return (
    <SceneFrame
      ground="granite"
      label={SCENE_LABEL}
      ref={ref}
      controls={
        mode === "hero" && plays ? (
          <button
            type="button"
            onClick={replay}
            aria-label="Replay the animation"
            className="data absolute bottom-3 left-3 border border-snow/30 px-2.5 py-1.5 text-snow/80 transition-colors hover:border-snow hover:text-snow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-snow md:bottom-5 md:left-5"
          >
            Replay
          </button>
        ) : null
      }
    >
      {mode === "hero" ? (
        <>
          <Artwork {...shared} layout={STANDARD} labels="auto" className="md:hidden" />
          <Artwork {...shared} layout={WIDE} labels="always" className="max-md:hidden" />
        </>
      ) : (
        <Artwork {...shared} layout={STANDARD} labels="auto" />
      )}
    </SceneFrame>
  );
}
