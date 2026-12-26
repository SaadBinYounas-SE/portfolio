/**
 * Geometry and fixed data for the Sidago CRM scene.
 * Everything here is deterministic (seeded), so the server and client renders match.
 * The one image: a jammed spreadsheet, its edge bowed and burst, pouring mixed cells
 * across a gap where they sort into three calm brand lanes.
 */
import { palette } from "../_shared/grounds";

export const COLS = 11;
export const ROWS = 17;
export const PITCH = 22;
export const CELL = 14;
export const GRID_W = 242;
export const GRID_H = 374;
/** Top of the grid frame. */
export const GY = 98;
export const LANE_TOPS = [118, 250, 382] as const;
export const LANE_H = 90;
export const LABEL_Y = 504;
/** How far the frame's right edge bows out when jammed (control point offset). */
export const BULGE = 40;
export const JAM_SCALE = 1.28;

export const BRANDS = ["Brand 01", "Brand 02", "Brand 03"] as const;
export const STAGES = ["New", "Called", "Followed up"] as const;
export const GRID_LABEL = "Airtable base";
export const SCENE_LABEL =
  "A spreadsheet grid packed with lead cells bows and bursts at its edge. The cells pour out and sort into three calm brand lanes, moving from new, to called, to followed up.";

/** One grey per brand: mixed together in the old grid, sorted in the lanes. */
export const TINTS = [palette.snow, palette.mist, palette.rock] as const;

export type Layout = {
  /** viewBox width and height. */
  w: number;
  h: number;
  /** Left of the grid frame. */
  gx: number;
  /** Left and width of the lanes. */
  lx: number;
  lw: number;
};

export const STANDARD: Layout = { w: 800, h: 600, gx: 20, lx: 336, lw: 444 };
export const WIDE: Layout = { w: 1200, h: 600, gx: 140, lx: 470, lw: 600 };

/** Shift that centres the grid while it is the only thing on stage (chapters 1 and 2). */
export function centreShift(l: Layout): number {
  return l.w / 2 - (l.gx + GRID_W / 2);
}

type Role = "lane" | "flight" | "pool" | "rest";

export type Cell = {
  id: number;
  col: number;
  row: number;
  /** Overflow cell: only appears once the grid jams. */
  extra: boolean;
  /** 0 to 2. Sets the grey and the lane. */
  brand: number;
  nx: number;
  ny: number;
  spill: number;
  jitter: boolean;
  /** Where the cell ends up once the frame has burst. */
  role: Role;
  /** Lane cells cross in two batches. */
  batch: number;
  rank: number;
};

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Cells per stage in each lane: new, called, followed up. */
const LANE_COUNTS = [
  [20, 12, 8],
  [16, 12, 8],
  [20, 16, 8],
];
const FLIGHT_PER_LANE = 3;
const POOL_COUNTS = [3, 2, 2];
/** Cells filled in the first chapter (rows still being added). */
export const FILL_COUNT = 121;

function build() {
  const rnd = mulberry32(36000);
  const shuffle = <T,>(list: T[]) => {
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  };

  const cells: Cell[] = [];
  const make = (id: number, col: number, row: number, extra: boolean) => {
    cells.push({
      id,
      col,
      row,
      extra,
      brand: Math.floor(rnd() * 3),
      nx: rnd() * 2 - 1,
      ny: rnd() * 2 - 1,
      spill: rnd(),
      jitter: extra || col >= 4 || rnd() < 0.3,
      role: "rest",
      batch: 0,
      rank: 0,
    });
  };
  for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) make(row * COLS + col, col, row, false);
  for (let k = 0; k < 2; k++) for (let row = 0; row < ROWS; row++) make(ROWS * COLS + k * ROWS + row, COLS + k, row, true);

  // Leaving order: the cells nearest the burst edge go first.
  const order = [...cells].sort((a, b) => b.col - a.col || a.row - b.row);

  const laneTotals = LANE_COUNTS.map((c) => c[0] + c[1] + c[2]);
  const laneBrands = shuffle(laneTotals.flatMap((n, brand) => Array.from({ length: n }, () => brand)));
  const half = laneBrands.length / 2;
  const flightBrands = shuffle([0, 1, 2].flatMap((b) => Array.from({ length: FLIGHT_PER_LANE }, () => b)));
  const poolBrands = POOL_COUNTS.flatMap((n, brand) => Array.from({ length: n }, () => brand));

  const laneIds: number[][] = [[], [], []];
  const flight: number[][] = [[], [], []];
  const pools: number[][] = [[], [], []];
  const batchRank = [
    [0, 0, 0],
    [0, 0, 0],
  ];
  let at = 0;
  const take = () => order[at++];

  const takeLane = (from: number, to: number, batch: number) => {
    for (let i = from; i < to; i++) {
      const c = take();
      c.role = "lane";
      c.brand = laneBrands[i];
      c.batch = batch;
      c.rank = batchRank[batch][c.brand]++;
      laneIds[c.brand].push(c.id);
    }
  };

  takeLane(0, half, 0);
  flightBrands.forEach((brand) => {
    const c = take();
    c.role = "flight";
    c.brand = brand;
    flight[brand].push(c.id);
  });
  poolBrands.forEach((brand) => {
    const c = take();
    c.role = "pool";
    c.brand = brand;
    pools[brand].push(c.id);
  });
  /** Cells gone from the grid once the first batch has crossed. */
  const goneAfterFirst = at;
  takeLane(half, laneBrands.length, 1);
  const goneAtRest = at;

  // The cells left behind slide right, towards the break, as the others leave.
  const shiftFor = (gone: number) => COLS - 1 - Math.min(COLS - 1, order[gone].col);

  const lanes = LANE_COUNTS.map((counts, li) => {
    let from = 0;
    return counts.map((n) => {
      const slice = laneIds[li].slice(from, from + n);
      from += n;
      return slice;
    });
  });

  return { cells, lanes, flight, pools, shifts: [shiftFor(goneAfterFirst), shiftFor(goneAtRest)] };
}

const built = build();
export const cells: readonly Cell[] = built.cells;

/** Who sits where on the new side. */
export type Flow = {
  t: number;
  /** True until the lanes start moving; lets the crossing keep its batch stagger. */
  fresh: boolean;
  lanes: number[][][];
  /** Cells in the air between the break and each lane, nearest the lane first. */
  flight: number[][];
  /** Hidden cells waiting at the break. The last one has just left at the lane's far end. */
  pools: number[][];
};

export const initialFlow: Flow = { t: 0, fresh: true, lanes: built.lanes, flight: built.flight, pools: built.pools };

export type FlowAction = { type: "tick" } | { type: "rest" } | { type: "reset" };

/**
 * One tick moves one lead per stage in one lane: one leaves, one is followed up, one is
 * called, one lands from the gap. Everything else stays put, so the lanes always look tidy.
 */
export function flowReducer(state: Flow, action: FlowAction): Flow {
  if (action.type === "reset") return initialFlow;
  if (action.type === "rest") return state.fresh ? state : { ...state, fresh: true };
  const li = state.t % 3;
  const round = Math.floor(state.t / 3);
  const [n, c, f] = state.lanes[li].map((s) => [...s]);
  const air = [...state.flight[li]];
  const pool = [...state.pools[li]];
  const landing = air.shift();
  const next = pool.shift();
  if (landing === undefined || next === undefined) return state;
  const ni = round % n.length;
  const ci = round % c.length;
  const fi = round % f.length;
  pool.push(f[fi]);
  f[fi] = c[ci];
  c[ci] = n[ni];
  n[ni] = landing;
  air.push(next);
  const swap = <T,>(list: T[], value: T) => list.map((v, i) => (i === li ? value : v));
  return {
    t: state.t + 1,
    fresh: false,
    lanes: swap(state.lanes, [n, c, f]),
    flight: swap(state.flight, air),
    pools: swap(state.pools, pool),
  };
}

/** s is the cell's scale: jammed cells swell until they touch. */
export type Placement = { x: number; y: number; o: number; s?: number };

const r1 = (v: number) => Math.round(v * 10) / 10;

/** Slot position inside a stage: tidy columns of four, from the left. */
function slot(l: Layout, lane: number, stage: number, i: number): { x: number; y: number } {
  const colW = l.lw / 3;
  return {
    x: r1(l.lx + stage * colW + 12 + Math.floor(i / 4) * 20),
    y: LANE_TOPS[lane] + 8 + (i % 4) * 20,
  };
}

const FLIGHT_AT = [0.8, 0.52, 0.24];

/** A point on the way from the break in the frame to a lane's entry. */
function flightPoint(l: Layout, lane: number, f: number): { x: number; y: number } {
  const sx = l.gx + GRID_W - 8;
  const sy = GY + GRID_H / 2 - CELL / 2 + (lane - 1) * 46;
  const ex = l.lx - 18;
  const ey = LANE_TOPS[lane] + 38;
  return { x: r1(sx + (ex - sx) * f), y: r1(sy + (ey - sy) * f) };
}

/** Positions on the new side for every cell that has left the grid. */
export function lanePlacements(flow: Flow, l: Layout): Map<number, Placement> {
  const map = new Map<number, Placement>();
  flow.lanes.forEach((lane, li) => {
    lane.forEach((stage, si) => {
      stage.forEach((id, i) => map.set(id, { ...slot(l, li, si, i), o: 1 }));
    });
    flow.flight[li].forEach((id, i) => map.set(id, { ...flightPoint(l, li, FLIGHT_AT[i] ?? 0.24), o: 1 }));
    const pool = flow.pools[li];
    pool.forEach((id, i) => {
      const leaving = flow.t > 0 && i === pool.length - 1;
      const p = leaving ? { x: l.lx + l.lw + 2, y: LANE_TOPS[li] + 38 } : flightPoint(l, li, 0);
      map.set(id, { ...p, o: 0 });
    });
  });
  return map;
}

/** Position of a cell while it is still in the grid. */
function gridPlacement(cell: Cell, phase: number, filled: boolean, l: Layout): Placement {
  const t = (cell.row + 0.5) / ROWS;
  const profile = 4 * t * (1 - t);
  const y0 = GY + 4 + cell.row * PITCH;

  if (phase === 0) {
    const on = filled && !cell.extra && cell.id < FILL_COUNT;
    const col = Math.min(cell.col, COLS - 1);
    return { x: l.gx + 4 + col * PITCH + centreShift(l), y: y0, o: on ? 1 : 0 };
  }

  // Jammed: columns squeezed against the right edge, rows out of line, overflow on top.
  const shifted = cell.col + (phase === 3 ? built.shifts[0] : phase >= 4 ? built.shifts[1] : 0);
  const over = Math.max(0, shifted - (COLS - 1));
  const col = Math.min(shifted, COLS - 1);
  const cf = col / (COLS - 1);
  // Once cells start leaving, the ones left behind close ranks against the break.
  const pitch = phase >= 4 ? 17 : phase === 3 ? 20 : PITCH;
  let x = l.gx + 4 + (COLS - 1) * PITCH - (COLS - 1 - col) * pitch + cf * cf * (3 + profile * 13) + cell.nx * 3 + over * 9.5 - 2;
  const y = y0 + cell.ny * 3 - 2;
  if (phase === 1) return { x: r1(x + centreShift(l)), y: r1(y), o: 1, s: JAM_SCALE };

  // The edge has given way: cells by the break push out into the gap.
  x += cf * cf * cf * cf * profile * cell.spill * 22;
  x = Math.min(x, l.gx + GRID_W + 24);
  return { x: r1(x), y: r1(y), o: 1, s: JAM_SCALE };
}

export type CellView = Placement & { delayMove: number; delayFade: number };

export function cellView(
  cell: Cell,
  phase: number,
  filled: boolean,
  flow: Flow,
  placed: Map<number, Placement>,
  l: Layout,
): CellView {
  const crossed =
    cell.role === "lane" ? phase >= 4 || (phase === 3 && cell.batch === 0) : cell.role !== "rest" && phase >= 3;
  if (crossed) {
    const p = placed.get(cell.id) ?? { ...flightPoint(l, cell.brand, 0), o: 0 };
    let delay = 0;
    if (cell.role === "lane") {
      const stagger = cell.brand * 300 + cell.rank * 10;
      if (phase === 3) delay = stagger;
      else if (flow.fresh && cell.batch === 1) delay = stagger;
    }
    return { ...p, delayMove: delay, delayFade: delay };
  }
  const p = gridPlacement(cell, phase, filled, l);
  let delayFade = 0;
  if (phase === 0) delayFade = cell.id * 5;
  else if (phase === 1 && cell.extra) delayFade = 100 + Math.round(cell.spill * 400);
  return { ...p, delayMove: 0, delayFade };
}

/** One frame of the play-once sequence. */
export type Frame = { phase: number; filled: boolean; instant?: boolean; hold?: number };

export const TIMELINE: readonly Frame[] = [
  { phase: 0, filled: false, instant: true, hold: 80 },
  { phase: 0, filled: true, hold: 900 },
  { phase: 1, filled: true, hold: 1000 },
  { phase: 2, filled: true, hold: 800 },
  { phase: 3, filled: true, hold: 1100 },
  { phase: 4, filled: true },
];
export const REST = TIMELINE.length - 1;
