/** The four block colours a scene can sit on, with the ink that reads on each. */
export type Ground = "granite" | "snow" | "ice" | "ink";

export const palette = {
  snow: "#eef0ee",
  ice: "#c3cacc",
  mist: "#98a2a6",
  rock: "#5a6367",
  granite: "#1b1f22",
  ink: "#14171a",
} as const;

export type GroundColours = {
  /** Block fill. */
  bg: string;
  /** Main drawing and text colour. */
  fg: string;
  /** Secondary colour: quiet lines, labels. */
  soft: string;
  /** Hairline rule colour. */
  line: string;
  dark: boolean;
};

export const grounds: Record<Ground, GroundColours> = {
  granite: { bg: palette.granite, fg: palette.snow, soft: palette.mist, line: "rgba(238,240,238,0.16)", dark: true },
  ink: { bg: palette.ink, fg: palette.snow, soft: palette.mist, line: "rgba(238,240,238,0.16)", dark: true },
  snow: { bg: palette.snow, fg: palette.ink, soft: palette.rock, line: "rgba(20,23,26,0.22)", dark: false },
  ice: { bg: palette.ice, fg: palette.ink, soft: palette.rock, line: "rgba(20,23,26,0.26)", dark: false },
};

/** Tailwind classes for page blocks that share a project's ground. */
export const groundClass: Record<Ground, string> = {
  granite: "bg-granite text-snow",
  ink: "bg-ink text-snow",
  snow: "bg-snow text-ink",
  ice: "bg-ice text-ink",
};

/** Secondary text colour on each ground. */
export const softClass: Record<Ground, string> = {
  granite: "text-mist",
  ink: "text-mist",
  snow: "text-rock",
  ice: "text-ink/70",
};

/** Hairline border colour on each ground. */
export const lineClass: Record<Ground, string> = {
  granite: "border-snow/15",
  ink: "border-snow/15",
  snow: "border-ink/25",
  ice: "border-ink/25",
};
