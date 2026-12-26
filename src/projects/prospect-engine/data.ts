/** Everything the Prospect Engine scene draws. All names and streets are invented. */

export const QUERY = "bakeries, Austin";

export const FILTER_LABEL = "East";

export type Face = "N" | "S" | "E" | "W";

export type Shop = {
  name: string;
  side: "East" | "West";
  /** The shopfront's footprint in map units. It sits on the edge of a block. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** The street side: where the awning goes. The number tag goes on the other side. */
  face: Face;
};

/** In the order the search finds them. */
export const shops: Shop[] = [
  { name: "Copper Loaf", side: "West", x: 50, y: 76, w: 14, h: 9, face: "S" },
  { name: "Third Rise", side: "East", x: 226, y: 33, w: 14, h: 9, face: "N" },
  { name: "Oat & Ember", side: "West", x: 81, y: 108, w: 9, h: 14, face: "W" },
  { name: "Salt Crumb", side: "East", x: 296, y: 126, w: 14, h: 9, face: "S" },
  { name: "Night Oven", side: "West", x: 92, y: 187, w: 14, h: 9, face: "N" },
  { name: "Plain Flour Co.", side: "East", x: 256, y: 150, w: 9, h: 14, face: "E" },
  { name: "Rye Corner", side: "West", x: 153, y: 258, w: 9, h: 14, face: "W" },
  { name: "Little Proof", side: "East", x: 322, y: 205, w: 9, h: 14, face: "E" },
  { name: "Morning Batch", side: "East", x: 218, y: 278, w: 14, h: 9, face: "S" },
];

export const TAG_SIZE = 13;

/** Shop `i` is lit once `lit` shops have been found. */
export const shopLit = (i: number, lit: number) => i < lit;

/** The part of the map that must always be visible. The town runs on well past it. */
export const VIEWBOX = "38 20 304 280";

/** The hand-made list in chapter one: three names done, the fourth abandoned mid-word. */
export const handRows: { text: string; tilt: number; shift: number }[] = [
  { text: "Copper Loaf", tilt: -1.2, shift: 0 },
  { text: "Third Rise", tilt: 0.8, shift: 0.35 },
  { text: "Oat & Ember", tilt: -0.5, shift: 0.1 },
  { text: "Salt Cr", tilt: 1, shift: 0.3 },
];

/** The listing someone is copying out by hand in chapter one. */
export const HAND_FOCUS = 3;

/* ---------- Streets and blocks ---------- */

type Street = { at: number; major?: boolean };

const vertical: Street[] = [
  { at: -520 }, { at: -460 }, { at: -400 }, { at: -338 }, { at: -280 }, { at: -214, major: true }, { at: -160 },
  { at: -96 }, { at: -38 }, { at: 20 }, { at: 78 }, { at: 150 }, { at: 190, major: true }, { at: 268 },
  { at: 334 }, { at: 392 }, { at: 452 }, { at: 506 }, { at: 570, major: true }, { at: 628 }, { at: 690 },
  { at: 750 }, { at: 810 }, { at: 870 },
];

const horizontal: Street[] = [
  { at: -360 }, { at: -310 }, { at: -250 }, { at: -196, major: true }, { at: -136 }, { at: -82 }, { at: -24 },
  { at: 30 }, { at: 88 }, { at: 138 }, { at: 182, major: true }, { at: 240 }, { at: 290 }, { at: 346 },
  { at: 398 }, { at: 460 }, { at: 512, major: true }, { at: 574 }, { at: 630 }, { at: 680 },
];

const half = (s: Street) => (s.major ? 5 : 3);

/** One diagonal avenue, y = AV_C + AV_M * x. It gives the grid its character. */
const AV_M = 0.944;
const AV_C = -10;
export const AVENUE_WIDTH = 8;
export const avenuePath = `M-560 ${AV_C + AV_M * -560}L900 ${AV_C + AV_M * 900}`;

/** One block is left open as a square. */
export const park = { x: 271, y: 33, w: 60, h: 52 };

type Box = { x: number; y: number; w: number; h: number };

function tagBox(s: Shop): Box {
  const t = TAG_SIZE;
  if (s.face === "S") return { x: s.x - 4, y: s.y - t - 4, w: s.w + 8, h: t + 4 };
  if (s.face === "N") return { x: s.x - 4, y: s.y + s.h, w: s.w + 8, h: t + 4 };
  if (s.face === "E") return { x: s.x - t * 1.7 - 4, y: s.y - 2, w: t * 1.7 + 4, h: s.h + 4 };
  return { x: s.x + s.w, y: s.y - 2, w: t * 1.7 + 4, h: s.h + 4 };
}

const keepClear: Box[] = shops.flatMap((s) => [{ x: s.x - 5, y: s.y - 5, w: s.w + 10, h: s.h + 10 }, tagBox(s)]);

const overlaps = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rectPath = (b: Box) => `M${b.x} ${b.y}h${b.w}v${b.h}h${-b.w}z`;

/** Blocks are the filled shapes; streets are the gaps left between them. From a fixed seed, so server and client agree. */
function buildTown(): { blocks: string; buildings: string } {
  const rand = seeded(2026);
  const blocks: string[] = [];
  const buildings: string[] = [];
  for (let i = 0; i < vertical.length - 1; i++) {
    for (let j = 0; j < horizontal.length - 1; j++) {
      const x = vertical[i].at + half(vertical[i]);
      const y = horizontal[j].at + half(horizontal[j]);
      const block: Box = {
        x,
        y,
        w: vertical[i + 1].at - half(vertical[i + 1]) - x,
        h: horizontal[j + 1].at - half(horizontal[j + 1]) - y,
      };
      if (block.x === park.x && block.y === park.y) continue;
      blocks.push(rectPath(block));
      if (block.x < -180 || block.x > 540 || block.y < -160 || block.y > 460) continue;
      for (const top of [true, false]) {
        let bx = block.x;
        for (;;) {
          const w = 7 + Math.round(rand() * 9);
          const d = Math.min(5 + Math.round(rand() * 5), Math.floor(block.h / 2) - 2);
          const keep = rand() < 0.6;
          const gap = 2 + Math.round(rand() * 7);
          if (bx + w > block.x + block.w) break;
          const b: Box = { x: bx, y: top ? block.y : block.y + block.h - d, w, h: d };
          const onAvenue = Math.abs(b.y + b.h / 2 - (AV_C + AV_M * (b.x + b.w / 2))) < 16;
          if (keep && !onAvenue && !keepClear.some((k) => overlaps(k, b))) buildings.push(rectPath(b));
          bx += w + gap;
        }
      }
    }
  }
  return { blocks: blocks.join(""), buildings: buildings.join("") };
}

const town = buildTown();
export const blockPath = town.blocks;
export const buildingPath = town.buildings;

/* ---------- Timeline for card and hero ---------- */

export type Frame = { typed: number; lit: number; filter: boolean; hold: number };

function buildFrames(): Frame[] {
  const f: Frame[] = [{ typed: 0, lit: 0, filter: false, hold: 520 }];
  for (let c = 1; c <= QUERY.length; c++) {
    f.push({ typed: c, lit: 0, filter: false, hold: c === QUERY.length ? 440 : 58 });
  }
  for (let n = 1; n <= shops.length; n++) {
    f.push({ typed: QUERY.length, lit: n, filter: false, hold: n === shops.length ? 7000 : 360 });
  }
  return f;
}

/** The hero replays this from the start after a long hold on the last frame. */
export const frames = buildFrames();

/** The frame a card rests on: full search, every shop lit, full list. */
export const REST = frames.length - 1;
