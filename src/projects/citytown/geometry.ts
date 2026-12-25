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

/** The till roll: one printed line per indexed page, 341 in all. */
export const ROLL = { x: 450, y: 54, w: 270, pitch: 1.4, top: 14, bottom: 16 };

const ROLL_COUNT = 341;
const ROLL_HEIGHT = ROLL.top + ROLL_COUNT * ROLL.pitch + ROLL.bottom;

/** Paper outline with a torn bottom edge. */
export const rollPaper = (() => {
  const rnd = seeded(53);
  const teeth = 27;
  const step = ROLL.w / teeth;
  const pts: string[] = [];
  for (let j = teeth; j >= 0; j--) {
    const dy = j === 0 || j === teeth ? 0 : (j % 2 ? 1 : -1) * (1.5 + rnd() * 3);
    pts.push(`${r1(ROLL.x + j * step)} ${r1(ROLL.y + ROLL_HEIGHT + dy)}`);
  }
  return `M${ROLL.x} ${ROLL.y}H${ROLL.x + ROLL.w}L${pts.join("L")}Z`;
})();

/** Every printed line: a description of uneven length and a short amount on the right. */
export const rollLines = (() => {
  const rnd = seeded(71);
  let d = "";
  for (let i = 0; i < ROLL_COUNT; i++) {
    const y = r1(ROLL.y + ROLL.top + (i + 0.5) * ROLL.pitch);
    const len = Math.round(112 + rnd() * 52);
    const amount = Math.round(24 + rnd() * 16);
    d += `M${ROLL.x + 18} ${y}h${len}M${ROLL.x + ROLL.w - 18 - amount} ${y}h${amount}`;
  }
  return d;
})();
