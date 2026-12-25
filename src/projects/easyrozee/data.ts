/**
 * EasyRozee scene data.
 * The one image: a single ceramic lamp, and three phones that each frame it differently.
 * Stock to the seller, something to share to the affiliate, something to buy to the customer.
 */

export const VIEW_BOX = "16 14 368 248";

export const PHONE = { w: 100, h: 196, top: 30 } as const;

export type Role = "seller" | "affiliate" | "customer";

export const phones: { role: Role; label: string; x: number }[] = [
  { role: "seller", label: "SELLER", x: 32 },
  { role: "affiliate", label: "AFFILIATE", x: 150 },
  { role: "customer", label: "CUSTOMER", x: 268 },
];

/**
 * The story runs through five stages.
 * 0 the lamp alone between three empty phones
 * 1 the seller's screen draws around it
 * 2 the affiliate's screen draws around it
 * 3 the customer's screen draws around it
 * 4 a purchase: the seller's sales line moves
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
export const slots: Record<"centre" | Role, Slot> = {
  centre: { x: 200, y: 128, scale: 1.9 },
  seller: { x: 59, y: 70.5, scale: 0.5 },
  affiliate: { x: 200, y: 99, scale: 1.05 },
  customer: { x: 318, y: 98, scale: 1.5 },
};

/** The slot each phone's lamp holds at each stage. Lamps that share a slot read as one lamp. */
export function lampSlot(role: Role, stage: number): Slot {
  if (stage <= 0) return slots.centre;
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
  rise: "M69 146 L91 118",
  from: { x: 69, y: 146 },
  to: { x: 91, y: 118 },
} as const;

/** Six units of stock. The last one leaves after a purchase. */
export const stockUnits = [0, 1, 2, 3, 4, 5].map((i) => ({ x: 51 + i * 7, y: 45 }));

/** The purchase travels from the Buy button to the end of the sales line (viewBox units). */
export const purchase = {
  from: { x: 318, y: 196 },
  to: { x: 32 + sales.from.x, y: PHONE.top + sales.from.y },
} as const;

export const LABEL =
  "Three phones show the same ceramic lamp: as stock with a sales line for the seller, as something to share for the affiliate, and as something to buy for the customer.";
