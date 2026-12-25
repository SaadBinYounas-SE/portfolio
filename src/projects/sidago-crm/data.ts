/**
 * Geometry and fixed data for the Sidago CRM scene.
 * Everything here is deterministic (seeded), so the server and client renders match.
 * The one image: a jammed spreadsheet with a burst edge, emptied into three calm lanes.
 */

export const COLS = 11;
export const ROWS = 17;
export const PITCH = 22;
export const CELL = 14;
export const GRID_W = 242;
export const GRID_H = 374;
/** Top of the grid frame. */
export const GY = 96;
export const LANE_TOPS = [128, 250, 372] as const;
export const LANE_H = 98;
export const LABEL_Y = 502;
/** How far the frame's right edge bows out when jammed (control point offset). */
export const BULGE = 26;

export const BRANDS = ["Brand 01", "Brand 02", "Brand 03"] as const;
export const STAGES = ["New", "Called", "Followed up"] as const;
export const GRID_LABEL = "Airtable base";
export const SCENE_LABEL =
  "A spreadsheet grid packed with lead cells bursts at its edge, and the cells settle into three calm brand lanes, moving from new, to called, to followed up.";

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

export const STANDARD: Layout = { w: 800, h: 600, gx: 28, lx: 322, lw: 456 };
export const WIDE: Layout = { w: 1200, h: 600, gx: 150, lx: 470, lw: 600 };

/** Shift that centres the grid while it is the only thing on stage (chapters 1 and 2). */
export function centreShift(l: Layout): number {
  return l.w / 2 - (l.gx + GRID_W / 2);
}

export type Cell = {
  id: number;
  col: number;
  row: number;
  /** Overflow cell: only appears once the grid jams. */
  extra: boolean;
  shade: number;
  nx: number;
  ny: number;
  spill: number;
  jitter: boolean;
  /** Crossing batch, 0 to 3, rightmost columns first. */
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

const SHADES = [0.5, 0.68, 0.9];
/** Cells per stage in each lane: new, called, followed up. */
const LANE_COUNTS = [
  [20, 12, 8],
  [16, 12, 8],
  [20, 16, 8],
];
/** Cells filled in the first chapter (rows still being added). */
export const FILL_COUNT = 150;

function build() {
  const rnd = mulberry32(36000);
  const cells: Cell[] = [];
  const make = (id: number, col: number, row: number, extra: boolean) => {
    cells.push({
      id,
      col,
      row,
      extra,
      shade: SHADES[Math.floor(rnd() * 3)],
      nx: rnd() * 2 - 1,
      ny: rnd() * 2 - 1,
      spill: rnd(),
      jitter: extra || col >= 6 || rnd() < 0.25,
      batch: 0,
      rank: 0,
    });
  };
  for (let row = 0; row < ROWS; row++) for (let col = 0; col < COLS; col++) make(row * COLS + col, col, row, false);
  for (let row = 0; row < ROWS; row++) make(ROWS * COLS + row, COLS, row, true);

  // Crossing order: the cells nearest the burst edge leave first.
  const order = [...cells].sort((a, b) => b.col - a.col || a.row - b.row);
  const batchSize = Math.ceil(order.length / 4);
  order.forEach((c, i) => {
    c.batch = Math.floor(i / batchSize);
    c.rank = i % batchSize;
  });

  // Which cells survive the clean-up. The rest are duplicates and fade on the way over.
  const keepTotal = LANE_COUNTS.flat().reduce((a, b) => a + b, 0);
  const ids = cells.map((c) => c.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  const kept = new Set(ids.slice(0, keepTotal));

  const keptOrder = order.filter((c) => kept.has(c.id)).map((c) => c.id);
  const spare = order.filter((c) => !kept.has(c.id)).map((c) => c.id);

  let at = 0;
  const lanes = LANE_COUNTS.map((counts) =>
    counts.map((n) => {
      const slice = keptOrder.slice(at, at + n);
      at += n;
      return slice;
    }),
  );
  const pools: number[][] = [[], [], []];
  spare.forEach((id, i) => pools[i % 3].push(id));

  return { cells, lanes, pools };
}

const built = build();
export const cells: readonly Cell[] = built.cells;

/** Who sits where in the lanes. Slot order in each stage is oldest first. */
export type Flow = {
  t: number;
  /** True until the lanes start moving; lets the crossing keep its batch stagger. */
  fresh: boolean;
  lanes: number[][][];
  /** Hidden cells waiting at each lane's entry. The last one has just left at the exit. */
  pools: number[][];
};

export const initialFlow: Flow = { t: 0, fresh: true, lanes: built.lanes, pools: built.pools };

export type FlowAction = { type: "tick" } | { type: "rest" } | { type: "reset" };

/** One tick moves one lane forward a step: a lead leaves, each queue shuffles up, a new lead arrives. */
export function flowReducer(state: Flow, action: FlowAction): Flow {
  if (action.type === "reset") return initialFlow;
  if (action.type === "rest") return state.fresh ? state : { ...state, fresh: true };
  const li = state.t % 3;
  const [n, c, f] = state.lanes[li].map((s) => [...s]);
  const pool = [...state.pools[li]];
  const out = f.shift();
  const fromCalled = c.shift();
  const fromNew = n.shift();
  const arriving = pool.shift();
  if (out === undefined || fromCalled === undefined || fromNew === undefined || arriving === undefined) return state;
  f.push(fromCalled);
  c.push(fromNew);
  n.push(arriving);
  pool.push(out);
  return {
    t: state.t + 1,
    fresh: false,
    lanes: state.lanes.map((lane, i) => (i === li ? [n, c, f] : lane)),
    pools: state.pools.map((p, i) => (i === li ? pool : p)),
  };
}

export type Placement = { x: number; y: number; o: number };

const r1 = (v: number) => Math.round(v * 10) / 10;

/** Slot position inside a stage. Slots snake up and down so a queue step is always one cell long. */
function slot(l: Layout, lane: number, stage: number, i: number): { x: number; y: number } {
  const colW = l.lw / 3;
  const col = Math.floor(i / 4);
  const inCol = i % 4;
  const row = col % 2 === 0 ? inCol : 3 - inCol;
  return {
    x: r1(l.lx + (stage + 1) * colW - 12 - CELL - col * 20),
    y: LANE_TOPS[lane] + 12 + row * 20,
  };
}

/** Lane positions for every cell, from the current flow. */
export function lanePlacements(flow: Flow, l: Layout): Map<number, Placement> {
  const map = new Map<number, Placement>();
  flow.lanes.forEach((lane, li) => {
    lane.forEach((stage, si) => {
      stage.forEach((id, i) => map.set(id, { ...slot(l, li, si, i), o: 0.94 }));
    });
    const y = LANE_TOPS[li] + 42;
    const pool = flow.pools[li];
    pool.forEach((id, i) => {
      const leaving = flow.t > 0 && i === pool.length - 1;
      map.set(id, { x: leaving ? l.lx + l.lw + 4 : l.lx - 24, y, o: 0 });
    });
  });
  return map;
}

/** Position of a cell while it is still in the grid. */
function gridPlacement(cell: Cell, phase: number, filled: boolean, l: Layout): Placement {
  const col = Math.min(cell.col, COLS - 1);
  const t = (cell.row + 0.5) / ROWS;
  const profile = 4 * t * (1 - t);
  const cf = col / (COLS - 1);
  let x = l.gx + 4 + col * PITCH;
  let y = GY + 4 + cell.row * PITCH;

  if (phase === 0) {
    const on = filled && !cell.extra && cell.id < FILL_COUNT;
    return { x: x + centreShift(l), y, o: on ? cell.shade : 0 };
  }

  x += cf * cf * (3 + profile * 10) + cell.nx * 1.5 + (cell.extra ? 7 : 0);
  y += cell.ny * 2;
  if (phase === 1) return { x: r1(x + centreShift(l)), y: r1(y), o: cell.shade };

  // The frame has given way: cells near the break spill into the gap.
  x += cf * cf * cf * cf * profile * cell.spill * 30 + (cell.extra ? 6 + cell.spill * 14 * profile : 0);
  x = Math.min(x, l.gx + GRID_W + 32);
  return { x: r1(x), y: r1(y), o: cell.shade };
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
  const crossed = phase >= 4 || (phase === 3 && cell.batch < 2);
  if (crossed) {
    const p = placed.get(cell.id) ?? { x: l.lx - 24, y: LANE_TOPS[0] + 42, o: 0 };
    let delay = 0;
    if (phase === 3) delay = cell.batch * 550 + cell.rank * 6;
    else if (flow.fresh) delay = Math.max(0, cell.batch - 2) * 550 + cell.rank * 6;
    return { ...p, delayMove: delay, delayFade: delay };
  }
  const p = gridPlacement(cell, phase, filled, l);
  let delayFade = 0;
  if (phase === 0) delayFade = cell.id * 7;
  else if (phase === 1 && cell.extra) delayFade = 150 + Math.round(cell.spill * 500);
  return { ...p, delayMove: 0, delayFade };
}

/** One frame of the play-once sequence. */
export type Frame = { phase: number; filled: boolean; instant?: boolean; hold?: number };

export const TIMELINE: readonly Frame[] = [
  { phase: 0, filled: false, instant: true, hold: 80 },
  { phase: 0, filled: true, hold: 1800 },
  { phase: 1, filled: true, hold: 1900 },
  { phase: 2, filled: true, hold: 1600 },
  { phase: 3, filled: true, hold: 2000 },
  { phase: 4, filled: true },
];
export const REST = TIMELINE.length - 1;
