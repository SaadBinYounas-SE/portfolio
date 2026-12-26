import type { SceneMode } from "../_shared/types";

/** A page heading in both languages. */
export type Title = { en: string; nl: string };

/** The three pages on the lit path. */
export const pathTitles = {
  first: { en: "Technical SEO", nl: "Technische SEO" },
  second: { en: "Utrecht", nl: "Utrecht" },
  lifted: { en: "SEO for logistics", nl: "SEO voor logistiek" },
} satisfies Record<string, Title>;

export const startLabel = "Start free";

/** Believable, generic headings: services, industries, countries and Dutch cities. */
const titles: Title[] = [
  { en: "Local SEO", nl: "Lokale SEO" },
  { en: "Rotterdam", nl: "Rotterdam" },
  { en: "SEO for hotels", nl: "SEO voor hotels" },
  { en: "Belgium", nl: "België" },
  { en: "SEO audit", nl: "SEO-audit" },
  { en: "The Hague", nl: "Den Haag" },
  { en: "SEO for law firms", nl: "SEO voor advocaten" },
  { en: "Germany", nl: "Duitsland" },
  { en: "Amsterdam", nl: "Amsterdam" },
  { en: "SEO for dentists", nl: "SEO voor tandartsen" },
  { en: "France", nl: "Frankrijk" },
  { en: "Online shops", nl: "Webshops" },
  { en: "Leiden", nl: "Leiden" },
  { en: "SEO for retail", nl: "SEO voor retail" },
  { en: "Spain", nl: "Spanje" },
  { en: "Haarlem", nl: "Haarlem" },
  { en: "SEO for bakeries", nl: "SEO voor bakkers" },
  { en: "Austria", nl: "Oostenrijk" },
  { en: "Eindhoven", nl: "Eindhoven" },
  { en: "SEO for florists", nl: "SEO voor bloemisten" },
  { en: "Italy", nl: "Italië" },
  { en: "Groningen", nl: "Groningen" },
  { en: "SEO for builders", nl: "SEO voor bouwers" },
];

export type PageRole = "centre" | "first" | "second";

export type WallPage = Title & {
  key: string;
  /** Delay before this copy is printed, in ms. Copies spread outwards from the template. */
  print: number;
  /** Position on the diagonal language wave, in steps. */
  wave: number;
  /** Direction away from the template (-1, 0 or 1 on each axis). */
  fromX: number;
  fromY: number;
  /** Still English when the wave is frozen half way. */
  late: boolean;
  role?: PageRole;
};

export type Layout = {
  cols: number;
  rows: number;
  /** The page pitch is the smaller of width / fitX and height / fitY. */
  fitX: number;
  fitY: number;
  /** The lone template's width is at most this % of the frame width and this % of the frame height. */
  templateW: number;
  templateH: number;
  pages: WallPage[];
};

const PRINT_SPAN = 2800;

function buildPages(cols: number, rows: number): WallPage[] {
  const c0 = (cols - 1) / 2;
  const r0 = (rows - 1) / 2;
  const waveOffset = Math.round((cols / 2 + (rows / 2) * 1.3) * 0.75);

  const cells: { c: number; r: number; ring: number; angle: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const dc = c - c0;
      const dr = r - r0;
      cells.push({ c, r, ring: Math.max(Math.abs(dc), Math.abs(dr)), angle: Math.atan2(dr, dc) });
    }
  }
  const order = [...cells].sort((a, b) => a.ring - b.ring || a.angle - b.angle);
  const rank = new Map(order.map((cell, i) => [`${cell.c}-${cell.r}`, i]));
  const last = Math.max(1, cells.length - 1);

  return cells.map(({ c, r }) => {
    const key = `${c}-${r}`;
    const dc = c - c0;
    const dr = r - r0;
    let role: PageRole | undefined;
    let title = titles[(c * 5 + r * 3 + ((c * r) % 4)) % titles.length];
    if (dc === 0 && dr === 0) {
      role = "centre";
      title = pathTitles.lifted;
    } else if (dc === -2 && dr === -1) {
      role = "first";
      title = pathTitles.first;
    } else if (dc === -1 && dr === 0) {
      role = "second";
      title = pathTitles.second;
    }
    const diagonal = dc + dr * 1.3;
    return {
      ...title,
      key,
      print: Math.round(PRINT_SPAN * Math.sqrt((rank.get(key) ?? 0) / last)),
      wave: Math.max(0, Math.round((diagonal + waveOffset) * 10) / 10),
      fromX: Math.sign(dc),
      fromY: Math.sign(dr),
      late: diagonal > 0,
      role,
    };
  });
}

function layout(cols: number, rows: number, fitX: number, fitY: number, templateW = 48, templateH = 43): Layout {
  return { cols, rows, fitX, fitY, templateW, templateH, pages: buildPages(cols, rows) };
}

/** Wall size and scale for each place the scene appears. */
export const layouts: Record<SceneMode, Layout> = {
  hero: layout(15, 7, 7.5, 4.35),
  card: layout(11, 7, 5.2, 4.2),
  chapter: layout(11, 7, 5.2, 4.6, 62, 58),
  thumb: layout(11, 5, 5.2, 3.7),
};

/** How long each phase holds before the next one, in ms. */
export const holds = {
  start: 60,
  template: 1100,
  wall: 3200,
  english: 1700,
  dutch: 3300,
  path: 7000,
  chapterBuild: 2600,
  chapterSettle: 700,
} as const;
