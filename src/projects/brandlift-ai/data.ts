/** Everything the BrandLift scene draws from. The brand is invented. */

/** The invented brand's own colours. The only colours on the site outside the monochrome palette. */
export const brand = {
  green: "#1f4a3a",
  sage: "#7fa087",
  cream: "#f1e6c8",
  ochre: "#c79a3a",
  bark: "#7a5c1e",
} as const;

export type BrandColour = keyof typeof brand;

export const ADDRESS = "fernandkettle.example";
export const SERIF = "Georgia, 'Times New Roman', serif";

/** The artboard. Every coordinate below is in these units. */
export const VIEW = { w: 800, h: 600 } as const;

export type Phase = "address" | "page" | "apart" | "board" | "calendar" | "due";

/** The order the card and hero play through. */
export const ORDER: Phase[] = ["address", "page", "apart", "board", "calendar", "due"];

/** Chapter step to phase. */
export const CHAPTER_PHASES: Phase[] = ["address", "apart", "board", "calendar", "due"];

/** How long each phase holds before the next one, in milliseconds. */
export const HOLDS: Record<"card" | "hero", Record<Phase, number>> = {
  card: { address: 1500, page: 800, apart: 1300, board: 1500, calendar: 1300, due: 0 },
  hero: { address: 1900, page: 1000, apart: 1900, board: 2200, calendar: 1900, due: 5200 },
};

export type Pose = { x: number; y: number; s: number; r: number; o: number };

const p = (x: number, y: number, s: number, r = 0, o = 1): Pose => ({ x, y, s, r, o });

/** How far the calendar sits below its final place before the prompt arrives. */
export const CALENDAR_DROP = 90;

function poses(page: Pose, apart: Pose, board: Pose, due: Pose): Record<Phase, Pose> {
  return {
    address: { ...page, y: page.y + 24, o: 0 },
    page,
    apart,
    board,
    calendar: { ...due, y: due.y + CALENDAR_DROP },
    due,
  };
}

export type TileArt = "teapot" | "fern" | "cup";

export type Piece = { id: string; poses: Record<Phase, Pose> } & (
  | { kind: "swatch"; colour: BrandColour }
  | { kind: "glyph"; char: string }
  | { kind: "tile"; art: TileArt }
);

/** Week grid. Seven columns of 100 from x = 50. */
export const GRID = { x: 50, y: 146, col: 100, h: 190 } as const;
export const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"] as const;
export const POST_DAYS = [0, 2, 4] as const;

const colX = (i: number) => GRID.x + GRID.col * i + GRID.col / 2;
const IMG_Y = 199;
const CAP_Y = 283;
const IMG_S = 84 / 160;
const CAP_S = 84 / 100;

/** Moodboard box. */
export const BOARD = { x: 160, y: 170, w: 480, h: 320 } as const;

/**
 * Intrinsic sizes: swatch 100, tile 160, glyph 100 (font size). All drawn centred on 0,0.
 * Pieces that fade out in the calendar come first so the ones that stay sit on top.
 */
export const pieces: Piece[] = [
  {
    id: "sw-cream",
    kind: "swatch",
    colour: "cream",
    poses: poses(p(520, 510, 0.6), p(592, 398, 0.7, -4), p(400, 442, 0.96), p(colX(2), CAP_Y, CAP_S, 0, 0)),
  },
  {
    id: "sw-bark",
    kind: "swatch",
    colour: "bark",
    poses: poses(p(640, 510, 0.6), p(690, 335, 0.7, -12), p(592, 442, 0.96), p(colX(4), CAP_Y, CAP_S, 0, 0)),
  },
  {
    id: "sw-green",
    kind: "swatch",
    colour: "green",
    poses: poses(p(400, 510, 0.6), p(430, 400, 0.7, -8), p(208, 442, 0.96), p(colX(0), CAP_Y, CAP_S)),
  },
  {
    id: "sw-sage",
    kind: "swatch",
    colour: "sage",
    poses: poses(p(460, 510, 0.6), p(512, 432, 0.7, 6), p(304, 442, 0.96), p(colX(4), CAP_Y, CAP_S)),
  },
  {
    id: "sw-ochre",
    kind: "swatch",
    colour: "ochre",
    poses: poses(p(580, 510, 0.6), p(668, 440, 0.7, 9), p(496, 442, 0.96), p(colX(2), CAP_Y, CAP_S)),
  },
  {
    id: "tile-teapot",
    kind: "tile",
    art: "teapot",
    poses: poses(p(200, 275, 1.5), p(170, 250, 1.1, -6), p(272, 282, 1.4), p(colX(0), IMG_Y, IMG_S)),
  },
  {
    id: "tile-fern",
    kind: "tile",
    art: "fern",
    poses: poses(p(140, 480, 0.75), p(130, 445, 0.7, 5), p(448, 234, 0.8), p(colX(2), IMG_Y, IMG_S)),
  },
  {
    id: "tile-cup",
    kind: "tile",
    art: "cup",
    poses: poses(p(270, 480, 0.75), p(272, 432, 0.7, -4), p(576, 234, 0.8), p(colX(4), IMG_Y, IMG_S)),
  },
  {
    id: "glyph-f",
    kind: "glyph",
    char: "F",
    poses: poses(p(410, 240, 1), p(420, 220, 1.1, -8), p(440, 346, 0.8), p(colX(0), CAP_Y, 0.3, 0, 0)),
  },
  {
    id: "glyph-and",
    kind: "glyph",
    char: "&",
    poses: poses(p(500, 240, 1), p(505, 252, 1.1, 6), p(512, 346, 0.8), p(colX(2), CAP_Y, 0.3, 0, 0)),
  },
  {
    id: "glyph-k",
    kind: "glyph",
    char: "K",
    poses: poses(p(590, 240, 1), p(592, 215, 1.1, 10), p(584, 346, 0.8), p(colX(4), CAP_Y, 0.3, 0, 0)),
  },
];

/** Caption strokes drawn over each post's colour block once it has landed. */
export const posts: { x: number; ink: string; reel: boolean }[] = [
  { x: colX(0), ink: brand.cream, reel: false },
  { x: colX(2), ink: brand.green, reel: true },
  { x: colX(4), ink: brand.green, reel: false },
];
export const POST_Y = { image: IMG_Y, caption: CAP_Y } as const;

/** Side rails, shown only in the wide hero. */
export const STAGES = ["Address", "Read", "Moodboard", "Campaign", "Approve"] as const;
export const STAGE_OF: Record<Phase, number> = { address: 0, page: 1, apart: 1, board: 2, calendar: 3, due: 4 };
export const READOUT: { colour: BrandColour; name: string }[] = [
  { colour: "green", name: "Fern" },
  { colour: "sage", name: "Sage" },
  { colour: "cream", name: "Cream" },
  { colour: "ochre", name: "Ochre" },
  { colour: "bark", name: "Bark" },
];
