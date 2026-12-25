export type SceneMode = "card" | "hero" | "chapter" | "thumb";

export type SceneProps = {
  /** card: home page. hero: top of the case study. chapter: pinned beside the story. thumb: Work index. */
  mode: SceneMode;
  /** Active chapter, starting at 0. Only used when mode is "chapter". */
  step?: number;
};
