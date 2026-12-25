"use client";

import SceneFrame from "../_shared/SceneFrame";
import type { SceneProps } from "../_shared/types";

/** Placeholder. Replaced by the real scene in Phase 2. */
export default function Scene({ mode, step = 0 }: SceneProps) {
  return (
    <SceneFrame ground="ink" label="A night map of a town where shopfronts light up and fill a list.">
      <div className="flex h-full w-full flex-col items-center justify-center gap-3">
        <span className="text-[clamp(1.25rem,4cqw,3rem)] font-medium tracking-[-0.03em]">Prospect Engine</span>
        <span className="data opacity-60">
          {mode}
          {mode === "chapter" ? ` / ${step + 1}` : ""}
        </span>
      </div>
    </SceneFrame>
  );
}
