/** Which parts of the picture are on, and when they arrive, for each state of the scene. */

export type View = "hidden" | "full" | "ring" | "call" | "sent";

export type Cue = {
  on: boolean;
  /** Seconds before it starts. */
  delay: number;
  duration: number;
  /** Opacity once it is on. */
  level: number;
};

export type Plan = {
  ring: boolean;
  wave: Cue;
  words: Cue[];
  slot: Cue;
  messages: Cue[];
};

export const EASE: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function transitionFor(cue: Cue, extraDelay = 0) {
  return { delay: cue.duration === 0 ? 0 : cue.delay + (cue.on ? extraDelay : 0), duration: cue.duration, ease: EASE };
}

export function makePlan(view: View, instant: boolean): Plan {
  const cue = (on: boolean, delay = 0, duration = 0.8, level = 1): Cue => ({
    on,
    delay: instant || !on ? 0 : delay,
    duration: instant ? 0 : on ? duration : 0.35,
    level,
  });
  const off = cue(false);

  switch (view) {
    case "full":
      return {
        ring: false,
        wave: cue(true, 0.2, 3.4),
        words: [cue(true, 0.7, 0.9), cue(true, 1.5, 0.9), cue(true, 2.3, 0.9)],
        slot: cue(true, 3.7, 0.7),
        messages: [0, 1, 2, 3].map((i) => cue(true, 4.5 + i * 0.55, 1)),
      };
    case "call":
      return {
        ring: false,
        wave: cue(true, 0.1, 2),
        words: [cue(true, 0.4, 0.8), cue(true, 0.9, 0.8), cue(true, 1.4, 0.8)],
        slot: cue(true, 2.1, 0.7),
        messages: [off, off, off, off],
      };
    case "sent":
      return {
        ring: false,
        wave: cue(true, 0, 0.7, 0.35),
        words: [cue(true, 0, 0.7, 0.3), cue(true, 0, 0.7, 0.3), cue(true, 0, 0.7, 0.3)],
        slot: cue(true, 0, 0.5),
        messages: [0, 1, 2, 3].map((i) => cue(true, 0.3 + i * 0.5, 1)),
      };
    case "ring":
      return { ring: true, wave: off, words: [off, off, off], slot: off, messages: [off, off, off, off] };
    default:
      return { ring: false, wave: off, words: [off, off, off], slot: off, messages: [off, off, off, off] };
  }
}
