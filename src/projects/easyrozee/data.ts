/**
 * EasyRozee scene data.
 * The one image: a single ceramic lamp, and three phones that each frame it differently.
 * Stock to the seller, something to share to the affiliate, something to buy to the customer.
 */

export const PHONE = { w: 100, baseH: 196, top: 56 } as const;

/** Text size for the small marks, in viewBox units. */
export const MARK_SIZE = 11;

/** How much the phones shrink while the lamp waits above them. */
export const WAITING_SCALE = 0.82;

/**
 * Two shapes of the same picture. In near-square and tall containers the phones grow taller
 * so the scene fills the block instead of leaving bands of ground.
 */
export type Layout = { extra: number; phoneH: number; bottom: number; viewBox: string };

export function layoutFor(tall: boolean): Layout {
  const extra = tall ? 40 : 0;
  const bottom = 288 + extra;
  return { extra, phoneH: PHONE.baseH + extra, bottom, viewBox: `16 6 368 ${bottom - 6}` };
}

/** Containers narrower than this (width / height) get the tall layout. */
export const TALL_BELOW = 1.22;

export type Role = "seller" | "affiliate" | "customer";

export const phones: { role: Role; label: string; x: number }[] = [
  { role: "seller", label: "SELLER", x: 32 },
  { role: "affiliate", label: "AFFILIATE", x: 150 },
  { role: "customer", label: "CUSTOMER", x: 268 },
];

/**
 * The story runs through five stages.
 * 0 the lamp alone above three empty phones
 * 1 the seller's screen draws around it
 * 2 the affiliate's screen draws around it
 * 3 the customer's screen draws around it
 * 4 a purchase: the lamp is traced back to the seller, whose sales line steps up
 */
export const REST = 4;
export const STAGE_COUNT = 5;

/** Chapter step to stage. */
export const CHAPTER_STAGES = [0, 3, 4] as const;

/** Card: [milliseconds after entering, stage]. */
export const CARD_TIMELINE: [number, number][] = [
  [50, 0],
  [800, 1],
  [1900, 2],
  [3000, 3],
  [4200, 4],
];

/** Hero loop: how long each stage holds, in milliseconds. */
export const HERO_DWELL = [1000, 1300, 1300, 1500, 4200] as const;
export const HERO_FIRST_HOLD = 1400;

export type Slot = { x: number; y: number; scale: number };

/** Where the lamp sits, in viewBox units. */
export function slotsFor(extra: number): Record<"waiting" | Role, Slot> {
  const big = extra > 0;
  return {
    waiting: { x: 200, y: big ? 55 : 52, scale: big ? 1.4 : 1.25 },
    seller: { x: 59, y: PHONE.top + 40.5, scale: 0.5 },
    affiliate: { x: 200, y: PHONE.top + 69 + extra / 2, scale: big ? 1.3 : 1.05 },
    customer: { x: 318, y: PHONE.top + 68 + extra / 2, scale: big ? 1.7 : 1.5 },
  };
}

/** The slot each phone's lamp holds at each stage. Lamps that share a slot read as one lamp. */
export function lampSlot(role: Role, stage: number, extra: number): Slot {
  const slots = slotsFor(extra);
  if (stage <= 0) return slots.waiting;
  if (role === "seller" || stage === 1) return slots.seller;
  if (role === "affiliate" || stage === 2) return slots.affiliate;
  return slots.customer;
}

export function isDrawn(role: Role, stage: number): boolean {
  if (role === "seller") return stage >= 1;
  if (role === "affiliate") return stage >= 2;
  return stage >= 3;
}

/** Seller sales line, in phone-local units. The last segment appears after a purchase. */
export const sales = {
  base: "M9 166 L21 160 L33 163 L45 152 L57 156 L69 146",
  rise: "M69 146 L91 112",
  from: { x: 69, y: 146 },
  to: { x: 91, y: 112 },
} as const;

/** Six units of stock. The last one leaves after a purchase. */
export const stockUnits = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 51 + i * 7, y: 45 }));

/** After a purchase, the lamp's way back from the customer to the seller (viewBox units). */
export const trace = {
  out: `M318 ${PHONE.top} V30 H232`,
  back: `M168 30 H82 V${PHONE.top - 7}`,
  arrow: `82,${PHONE.top} 77.5,${PHONE.top - 8} 86.5,${PHONE.top - 8}`,
  label: { x: 200, y: 34, text: "SOLD" },
} as const;

export const LABEL =
  "Three phones show the same ceramic lamp: as stock with a sales line for the seller, as something to share for the affiliate, and as something to buy for the customer.";
