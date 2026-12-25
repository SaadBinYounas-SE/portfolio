"use client";

import SceneFrame from "../_shared/SceneFrame";
import type { SceneProps } from "../_shared/types";

/** Placeholder. Replaced by the real scene in Phase 2. */
export default function Scene({ mode, step = 0 }: SceneProps) {
  return (
    <SceneFrame ground="snow" label="A web address turns into a moodboard, a week of posts and one question: post this today?">
      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
        <span className="text-[clamp(1.25rem,4cqw,3rem)] font-medium tracking-[-0.03em]">BrandLift AI</span>
        <span className="data opacity-60">
          {mode}
          {mode === "chapter" ? ` / ${step + 1}` : ""}
        </span>
      </div>
    </SceneFrame>
  );
}
