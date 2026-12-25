/** Everything the Prospect Engine scene draws. All names and streets are invented. */

export const QUERY = "bakeries, Austin";

export const FILTER_LABEL = "East";

export type Shop = {
  name: string;
  /** Centre of the shopfront in map units. */
  x: number;
  y: number;
  side: "East" | "West";
};

/** In the order the search finds them. The order also draws the constellation. */
export const shops: Shop[] = [
  { name: "Copper Loaf", x: 70, y: 80, side: "West" },
  { name: "Third Rise", x: 236, y: 38, side: "East" },
  { name: "Oat & Ember", x: 142, y: 96, side: "West" },
  { name: "Salt Crumb", x: 300, y: 130, side: "East" },
  { name: "Night Oven", x: 98, y: 190, side: "West" },
  { name: "Plain Flour Co.", x: 260, y: 174, side: "East" },
  { name: "Rye Corner", x: 158, y: 248, side: "West" },
  { name: "Little Proof", x: 326, y: 232, side: "East" },
  { name: "Morning Batch", x: 198, y: 282, side: "East" },
];

export const SHOP_SIZE = 11;

/** Shop `i` is lit once `lit` shops have been found. */
export const shopLit = (i: number, lit: number) => i < lit;

/** The part of the map that must always be visible. Streets run on well past it. */
export const VIEWBOX = "50 20 296 280";

/** The hand-made list in chapter one: three names done, the fourth abandoned mid-word. */
export const handRows: { text: string; tilt: number; shift: number }[] = [
  { text: "Copper Loaf", tilt: -1.2, shift: 0 },
  { text: "Third Rise", tilt: 0.8, shift: 0.35 },
  { text: "Oat & Ember", tilt: -0.5, shift: 0.1 },
  { text: "Salt Cr", tilt: 1, shift: 0.3 },
];

/** The listing someone is copying out by hand in chapter one. */
export const HAND_FOCUS = 3;

/* ---------- Streets ---------- */

const X0 = -520;
const X1 = 870;
const Y0 = -360;
const Y1 = 680;

type Street = { at: number; from?: number; to?: number; major?: boolean };

const vertical: Street[] = [
  { at: -460 }, { at: -400 }, { at: -338 }, { at: -280 }, { at: -214, major: true }, { at: -160 },
  { at: -96 }, { at: -38 }, { at: 20, from: 30 }, { at: 78, from: -82, to: 240 }, { at: 150 },
  { at: 190, major: true }, { at: 268 }, { at: 334 }, { at: 392, to: 398 }, { at: 452 }, { at: 506 },
  { at: 570, major: true }, { at: 628 }, { at: 690 }, { at: 750 }, { at: 810 },
];

const horizontal: Street[] = [
  { at: -310 }, { at: -250 }, { at: -196, major: true }, { at: -136 }, { at: -82 }, { at: -24 },
  { at: 30, to: 334 }, { at: 88 }, { at: 138, from: 78 }, { at: 182, major: true }, { at: 240 },
  { at: 290 }, { at: 346 }, { at: 398, from: -214 }, { at: 460 }, { at: 512, major: true }, { at: 574 },
  { at: 630 },
];

/** One diagonal avenue, y = AV_C + AV_M * x. It gives the grid its character. */
const AV_M = 0.944;
const AV_C = -10;

function streetsPath(major: boolean): string {
  const v = vertical
    .filter((s) => Boolean(s.major) === major)
    .map((s) => `M${s.at} ${s.from ?? Y0}V${s.to ?? Y1}`);
  const h = horizontal
    .filter((s) => Boolean(s.major) === major)
    .map((s) => `M${s.from ?? X0} ${s.at}H${s.to ?? X1}`);
  return [...v, ...h].join("");
}

export const streetPath = streetsPath(false);
export const avenuePath = `${streetsPath(true)}M${X0} ${AV_C + AV_M * X0}L${X1} ${AV_C + AV_M * X1}`;

/* ---------- Unlit buildings: one path, from a fixed seed so server and client agree ---------- */

function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildBuildings(): string {
  const rand = seeded(2026);
  const parts: string[] = [];
  for (const street of horizontal) {
    if (street.at < -160 || street.at > 480) continue;
    let x = -270;
    while (x < 640) {
      const w = 8 + Math.round(rand() * 8);
      const h = 6 + Math.round(rand() * 5);
      const above = rand() > 0.5;
      const keep = rand() < 0.34;
      const y = above ? street.at - h - 3 : street.at + 3;
      const cx = x + w / 2;
      const cy = y + h / 2;
      const onStreet = vertical.some((s) => s.at > x - 3 && s.at < x + w + 3);
      const onAvenue = Math.abs(cy - (AV_C + AV_M * cx)) < 14;
      const onShop = shops.some((s) => Math.abs(s.x - cx) < 18 && Math.abs(s.y - cy) < 16);
      if (keep && !onStreet && !onAvenue && !onShop) parts.push(`M${x} ${y}h${w}v${h}h${-w}z`);
      x += w + 6 + Math.round(rand() * 14);
    }
  }
  return parts.join("");
}

export const buildingPath = buildBuildings();

/* ---------- Timeline for card and hero ---------- */

export type Frame = { typed: number; lit: number; filter: boolean; hold: number };

function buildFrames(): Frame[] {
  const f: Frame[] = [{ typed: 0, lit: 0, filter: false, hold: 520 }];
  for (let c = 1; c <= QUERY.length; c++) {
    f.push({ typed: c, lit: 0, filter: false, hold: c === QUERY.length ? 440 : 58 });
  }
  for (let n = 1; n <= shops.length; n++) {
    f.push({ typed: QUERY.length, lit: n, filter: false, hold: n === shops.length ? 2800 : 360 });
  }
  return f;
}

const playFrames = buildFrames();

/** The frame a card rests on: full search, every shop lit, full list. */
export const REST = playFrames.length - 1;

/** The hero carries on past the resting frame: filter, clear, then start again. */
export const frames: Frame[] = [
  ...playFrames,
  { typed: QUERY.length, lit: shops.length, filter: true, hold: 3200 },
  { typed: QUERY.length, lit: shops.length, filter: false, hold: 2000 },
];
