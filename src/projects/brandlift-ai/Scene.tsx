"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SceneFrame from "../_shared/SceneFrame";
import { useReducedMotion, useSceneView } from "../_shared/hooks";
import type { SceneProps } from "../_shared/types";
import AddressBar from "./AddressBar";
import { CALENDAR_DROP, CHAPTER_PHASES, HOLDS, ORDER, STAGE_OF, VIEW, type Phase } from "./data";
import { ApartLabels, PageGhost, BoardBack, BoardFrame, PageSkeleton, PostDetails, Prompt, WeekGrid } from "./Layers";
import Pieces from "./Pieces";
import { ReadRail, StageRail } from "./Rails";
import styles from "./scene.module.css";

/*
 * The one image: a single web address at the top, and under it a week whose Monday, Wednesday and
 * Friday hold posts in one brand's green, cream and ochre, with one question waiting: "Post this today?"
 * The same eleven pieces are the page, the scatter, the moodboard and the posts.
 */

const LABEL = "A web address turns into a moodboard, a week of posts and one question: post this today?";
const LAST = ORDER.length - 1;
/** How far the bar drops when it stands alone, with the empty page outline hanging under it. */
const BAR_CENTRE = 96;

export default function Scene({ mode, step = 0 }: SceneProps) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { inView } = useSceneView(root);
  const plays = mode === "card" || mode === "hero";

  // -1: not started, resting on the last frame. Otherwise a running count through ORDER.
  const [tick, setTick] = useState(-1);
  const at = tick < 0 ? LAST : tick % ORDER.length;

  useEffect(() => {
    if (!plays || reduced || !inView) return;
    if (tick < 0) {
      const t = setTimeout(() => setTick(0), 150);
      return () => clearTimeout(t);
    }
    if (at === LAST && mode === "card") return;
    const t = setTimeout(() => setTick((n) => n + 1), HOLDS[mode === "hero" ? "hero" : "card"][ORDER[at]]);
    return () => clearTimeout(t);
  }, [plays, reduced, inView, tick, at, mode]);

  let phase: Phase = "due";
  if (mode === "chapter") {
    phase = CHAPTER_PHASES[Math.min(CHAPTER_PHASES.length - 1, Math.max(0, Math.round(step)))];
  } else if (plays && !reduced) {
    phase = ORDER[at];
  }

  const still = reduced || mode === "thumb";
  const fade = (delay = 0) => (still ? { duration: 0 } : { duration: 0.45, ease: "linear" as const, delay });
  const move = still ? { duration: 0 } : { duration: 0.9, ease: [0.65, 0, 0.35, 1] as const };

  const week = phase === "calendar" || phase === "due";
  const typing = plays && !reduced && tick >= 0 && phase === "address";

  return (
    <SceneFrame ground="snow" label={LABEL} ref={root}>
      <div className={styles.stage}>
        {mode === "hero" ? <StageRail active={STAGE_OF[phase]} /> : null}

        <svg
          className={styles.art}
          viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
          preserveAspectRatio="xMidYMid meet"
          fill="none"
        >
          <motion.g initial={false} animate={{ opacity: phase === "address" ? 1 : 0 }} transition={fade()}>
            <PageGhost top={88 + BAR_CENTRE} />
          </motion.g>

          <motion.g
            initial={false}
            animate={{ opacity: phase === "page" ? 1 : phase === "apart" ? 0.16 : 0 }}
            transition={fade()}
          >
            <PageSkeleton />
          </motion.g>

          <motion.g initial={false} animate={{ opacity: phase === "board" ? 1 : 0 }} transition={fade(phase === "board" ? 0.5 : 0)}>
            <BoardBack />
          </motion.g>

          <motion.g
            initial={false}
            animate={{ opacity: week ? 1 : 0, y: phase === "due" ? 0 : CALENDAR_DROP }}
            transition={{ opacity: fade(), y: move }}
          >
            <WeekGrid />
          </motion.g>

          <Pieces phase={phase} still={still} />

          <motion.g
            initial={false}
            animate={{ opacity: week ? 1 : 0, y: phase === "due" ? 0 : CALENDAR_DROP }}
            transition={{ opacity: fade(week ? 0.7 : 0), y: move }}
          >
            <PostDetails />
          </motion.g>

          <motion.g initial={false} animate={{ opacity: phase === "board" ? 1 : 0 }} transition={fade(phase === "board" ? 0.5 : 0)}>
            <BoardFrame />
          </motion.g>

          <motion.g initial={false} animate={{ opacity: phase === "apart" ? 1 : 0 }} transition={fade(phase === "apart" ? 0.5 : 0)}>
            <ApartLabels />
          </motion.g>

          <motion.g
            initial={false}
            animate={{ opacity: phase === "due" ? 1 : 0, y: phase === "due" ? 0 : 14 }}
            transition={{ opacity: fade(phase === "due" ? 0.5 : 0), y: still ? { duration: 0 } : { ...move, delay: phase === "due" ? 0.5 : 0 } }}
          >
            <Prompt />
          </motion.g>

          <motion.g initial={false} animate={{ y: phase === "address" ? BAR_CENTRE : 0 }} transition={move}>
            <AddressBar
              typing={typing}
              typeKey={tick}
              paused={!inView}
              speed={mode === "hero" ? 55 : 42}
              caret={phase === "address" && mode !== "thumb"}
            />
          </motion.g>
        </svg>

        {mode === "hero" ? <ReadRail shown={STAGE_OF[phase] >= 1} /> : null}
      </div>
    </SceneFrame>
  );
}
