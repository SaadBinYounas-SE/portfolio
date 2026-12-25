"use client";

import { useEffect, useRef, useState } from "react";
import SceneFrame from "../_shared/SceneFrame";
import { useReducedMotion, useSceneView } from "../_shared/hooks";
import type { SceneProps } from "../_shared/types";
import Calendar from "./Calendar";
import Messages from "./Messages";
import Ringing from "./Ringing";
import Wave from "./Wave";
import Words from "./Words";
import { LABEL, VIEW } from "./data";
import { makePlan, type View } from "./plan";

const CHAPTER_VIEWS: View[] = ["ring", "call", "sent"];
/** Hero only: how long the finished picture rests before the call is drawn again. */
const REPLAY_MS = 16000;

/**
 * One image: a phone call, drawn as a single line, that turns into a booked
 * calendar slot and sends out four follow-ups.
 */
export default function Scene({ mode, step = 0 }: SceneProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { inView, entered } = useSceneView(rootRef);
  const [phase, setPhase] = useState<"idle" | "hidden" | "shown">("idle");

  const plays = (mode === "card" || mode === "hero") && !reduced;
  const instant = reduced || mode === "thumb";
  const clearing = plays && ((phase === "idle" && entered) || phase === "hidden");
  const resting = plays && mode === "hero" && phase === "shown" && inView;

  // Clear the resting frame briefly, then draw the call from its start.
  useEffect(() => {
    if (!clearing) return;
    const t = setTimeout(() => setPhase("shown"), 550);
    return () => clearTimeout(t);
  }, [clearing]);

  // Hero: replay now and then, only while on screen.
  useEffect(() => {
    if (!resting) return;
    const t = setTimeout(() => setPhase("hidden"), REPLAY_MS);
    return () => clearTimeout(t);
  }, [resting]);

  let view: View = "full";
  if (mode === "chapter") {
    view = CHAPTER_VIEWS[Math.max(0, Math.min(CHAPTER_VIEWS.length - 1, Math.round(step)))];
  } else if (clearing) {
    view = "hidden";
  }

  const plan = makePlan(view, instant);

  return (
    <SceneFrame ground="granite" label={LABEL} ref={rootRef}>
      <svg
        viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
        preserveAspectRatio="xMidYMid meet"
        className="h-full w-full"
        style={{ overflow: "visible" }}
      >
        {/* Heavier in the small modes so the line holds at tile size. */}
        <Wave cue={plan.wave} weight={mode === "card" || mode === "thumb" ? 3.75 : 2.5} />
        <Calendar cue={plan.slot} />
        <Ringing on={plan.ring} pulse={plan.ring && inView && !instant} instant={instant} />
        <Words cues={plan.words} />
        <Messages cues={plan.messages} />
      </svg>
    </SceneFrame>
  );
}
