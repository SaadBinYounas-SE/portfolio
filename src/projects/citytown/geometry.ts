import type { City } from "./data";

/** The drawing board. Everything in the scene is placed in these units. */
export const VIEW = { w: 800, h: 590 };

/** The untorn paycheck. Its full height stands for the whole salary. */
export const PAPER = { x: 160, y: 66, w: 480, h: 430 };

const STEP = 12;
const COUNT = PAPER.w / STEP;

function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** One torn edge: a rough zigzag across the paper. Both sides of a tear share it. */
function makeSeam(seed: number): number[] {
  const rnd = seeded(seed);
  return Array.from({ length: COUNT + 1 }, (_, j) => {
    const wobble = 1.4 + rnd() * 3.2;
    if (j === 0 || j === COUNT) return 0;
    return r1((j % 2 ? 1 : -1) * wobble);
  });
}

const SEAMS = [makeSeam(11), makeSeam(23), makeSeam(37)];
const FLAT = Array.from({ length: COUNT + 1 }, () => 0);

function edgePoints(seam: number[], y: number, reverse: boolean): string[] {
  const pts = seam.map((dy, j) => `${j * STEP} ${r1(y + dy)}`);
  return reverse ? pts.reverse() : pts;
}

export type Piece = {
  key: "kept" | "everyday" | "rent" | "tax";
  label: string;
  amount: number;
  /** Top of the piece inside the paper. */
  y: number;
  h: number;
  /** Outline, in the piece's own coordinates. */
  path: string;
  /** The torn top edge on its own, for the perforation line. */
  seam: string;
};

/** Top to bottom: what is kept, then everyday costs, rent and tax. Heights are in true proportion to the money. */
export function layoutPieces(city: City): Piece[] {
  const parts = [
    { key: "kept", label: "You keep", amount: city.kept },
    { key: "everyday", label: "Everyday costs", amount: city.everyday },
    { key: "rent", label: "Rent", amount: city.rent },
    { key: "tax", label: "Tax", amount: city.tax },
  ] as const;

  let y = 0;
  return parts.map((part, i) => {
    const h = r1((part.amount / city.salary) * PAPER.h);
    const top = i === 0 ? FLAT : SEAMS[i - 1];
    const bottom = i === parts.length - 1 ? FLAT : SEAMS[i];
    const topPts = edgePoints(top, 0, false);
    const path = `M${topPts.join("L")}L${edgePoints(bottom, h, true).join("L")}Z`;
    const piece: Piece = { ...part, y: r1(y), h, path, seam: `M${topPts.join("L")}` };
    y += h;
    return piece;
  });
}

/** Where the headline sits on the kept piece, sized to the paper that is left. */
export function headline(keptHeight: number) {
  const size = Math.round(Math.min(88, (keptHeight - 54) / 0.72));
  const extra = Math.max(0, (keptHeight - 54 - size * 0.72) / 2);
  return {
    size,
    labelY: r1(12 + extra + 19),
    numberY: r1(12 + extra + 28 + size * 0.72),
  };
}

/** Where each torn strip comes to rest, by position from the top (1 to 3). */
export const FALL = [
  { x: 0, y: 0, rotate: 0 },
  { x: 20, y: 20, rotate: 1.6 },
  { x: -30, y: 40, rotate: -2.4 },
  { x: 34, y: 60, rotate: 3.4 },
];

/** The field of pages: 31 by 11 is exactly 341. */
export const FIELD = { cols: 31, rows: 11, x: 40, y: 214, pitchX: 720 / 31, pitchY: 31, w: 16, h: 22 };

export const MINI_PATH = "M0 0H16V21L14 22.6L12 21L10 22.6L8 21L6 22.6L4 21L2 22.6L0 21Z";
