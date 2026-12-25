import type { ComponentType } from "react";
import type { SceneProps } from "./_shared/types";
import SidagoCrm from "./sidago-crm/Scene";
import SidagoCompare from "./sidago-crm/Compare";
import BrandliftAi from "./brandlift-ai/Scene";
import CityTown from "./citytown/Scene";
import PseoNl from "./pseo-nl/Scene";
import ShiftGrit from "./shiftgrit/Scene";
import EasyRozee from "./easyrozee/Scene";
import ProspectEngine from "./prospect-engine/Scene";
import MonthWiseTravel from "./monthwisetravel/Scene";

export type { SceneProps, SceneMode } from "./_shared/types";

/** Slug to scene. Every project in profile.ts has exactly one. */
export const scenes: Record<string, ComponentType<SceneProps>> = {
  "sidago-crm": SidagoCrm,
  "brandlift-ai": BrandliftAi,
  citytown: CityTown,
  "pseo-nl": PseoNl,
  shiftgrit: ShiftGrit,
  easyrozee: EasyRozee,
  "prospect-engine": ProspectEngine,
  monthwisetravel: MonthWiseTravel,
};

/** Optional extra block a case study shows after its chapters. */
export const extras: Record<string, { title: string; Component: ComponentType }> = {
  "sidago-crm": { title: "Before and after", Component: SidagoCompare },
};
