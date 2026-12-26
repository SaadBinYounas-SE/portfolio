/** Geometry and copy for the ShiftGrit scene. Everything is drawn in an 800 x 600 box. */

export const VIEW = { w: 800, h: 600 } as const;

/** The line the call travels along. */
export const BASE_Y = 330;

/** The booked slot: Thursday at three. */
export const SLOT = { x: 490, y: 295, w: 130, h: 70 } as const;

/** One day of the calendar, an hour per row. `taken` rows are already full. */
export const DAY = {
  label: "Thu",
  x: SLOT.x,
  w: SLOT.w,
  top: 155,
  rowH: 70,
  rows: [{ taken: true }, { taken: false }, { taken: false }, { taken: true }, { taken: false }],
} as const;

export const SLOT_TEXT = "3:00";

/** Three bursts of speech along the line. */
const BURSTS = [
  { x: 115, spread: 34, height: 46 },
  { x: 255, spread: 30, height: 34 },
  { x: 395, spread: 24, height: 26 },
] as const;

const WAVE_START = 40;
const WAVE_END = 470;

function waveY(x: number): number {
  let env = 0;
  for (const b of BURSTS) {
    const d = (x - b.x) / b.spread;
    env += b.height * Math.exp(-0.5 * d * d);
  }
  const taper = Math.min(1, (x - WAVE_START) / 30, (WAVE_END - x) / 30);
  const voice = 0.62 * Math.sin(x * 0.285) + 0.38 * Math.sin(x * 0.131 + 1.1);
  return BASE_Y + env * Math.max(0, taper) * voice;
}

/** One unbroken stroke: the voice, then the outline of the slot it books. */
export const CALL_PATH = (() => {
  const parts: string[] = [`M${WAVE_START} ${BASE_Y}`];
  for (let x = WAVE_START + 2; x <= WAVE_END; x += 2) {
    parts.push(`L${x} ${waveY(x).toFixed(1)}`);
  }
  const { x, y, w, h } = SLOT;
  parts.push(`L${x} ${BASE_Y}`, `V${y}`, `H${x + w}`, `V${y + h}`, `H${x}`, `V${BASE_Y}`);
  return parts.join("");
})();

export type Phrase = {
  text: string;
  /** Left edge and baseline of the words. */
  x: number;
  y: number;
  /** The thin line tying the words back to the voice. */
  leader: { x: number; y1: number; y2: number };
};

export const PHRASES: Phrase[] = [
  { text: "I\u2019d like to book a first session.", x: 50, y: 170, leader: { x: 115, y1: 184, y2: 276 } },
  { text: "Thursday at three?", x: 160, y: 440, leader: { x: 255, y1: 414, y2: 372 } },
  { text: "That works.", x: 335, y: 235, leader: { x: 395, y1: 249, y2: 298 } },
];

export type MessageKind = "ticket" | "email" | "text" | "team";

export const MESSAGES: { kind: MessageKind; label: string; y: number }[] = [
  { kind: "ticket", label: "Ticket", y: 222 },
  { kind: "email", label: "Email", y: 294 },
  { kind: "text", label: "Text", y: 366 },
  { kind: "team", label: "Team", y: 438 },
];

/** Where the four messages branch off and come to rest. */
export const SEND = { from: SLOT.x + SLOT.w + 6, spine: 642, glyph: 662, label: 708, lane: 790 } as const;

/** Paper slips on the front desk, before the agent. x, y, turn in degrees. */
export const NOTES: { x: number; y: number; turn: number; tick?: boolean }[] = [
  { x: 60, y: 112, turn: -5 },
  { x: 236, y: 158, turn: 4, tick: true },
  { x: 120, y: 420, turn: 5 },
  { x: 318, y: 404, turn: -3 },
  { x: 668, y: 176, turn: 5, tick: true },
  { x: 684, y: 296, turn: -4 },
  { x: 660, y: 412, turn: 3 },
];

export const RING = { x: 115, y: BASE_Y, label: "Ringing" } as const;

export const LABEL =
  "A phone call drawn as one sound wave. Three lines of the conversation lift out of it, the wave bends into a Thursday three o'clock calendar slot, and four messages leave the slot: ticket, email, text and team.";
