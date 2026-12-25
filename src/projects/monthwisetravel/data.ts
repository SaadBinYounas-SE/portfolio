/** Verdict per destination, January to December. 3 great, 2 good, 1 mixed, 0 avoid. */
const RAW: [string, string][] = [
  ["Bali", "000111211110"],
  ["Kyoto", "111221011222"],
  ["Lisbon", "223333333332"],
  ["Reykjavik", "011101111010"],
  ["Bangkok", "221101110022"],
  ["Cape Town", "333332123333"],
  ["Barcelona", "222333333332"],
  ["Marrakech", "333321001233"],
  ["Queenstown", "223111111112"],
  ["Dubrovnik", "111223222101"],
  ["Santorini", "222333333332"],
  ["Cusco", "111122333111"],
  ["Hanoi", "332210000233"],
  ["Zanzibar", "221012221111"],
  ["Banff", "001122332110"],
];

export type Verdict = 0 | 1 | 2 | 3;

export const DESTINATIONS: { name: string; verdicts: Verdict[] }[] = RAW.map(([name, row]) => ({
  name,
  verdicts: row.split("").map((ch) => Number(ch) as Verdict),
}));

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const VERDICT_WORDS = ["avoid", "mixed", "good", "great"] as const;

/** Legend order: strongest first. */
export const LEGEND: Verdict[] = [3, 2, 1, 0];

export const ROWS = DESTINATIONS.length;
export const COLS = MONTHS.length;

/** 180 destination-month pages plus one more row and one more column of pages: 13 by 16. */
export const PAGE_COUNT = (ROWS + 1) * (COLS + 1);

/** The cell picked out by default: Lisbon in May. */
export const DEFAULT_ROW = 2;
export const DEFAULT_COL = 4;

/** In the still for "the year sweeping across", months before this one have their verdict. */
export const STILL_SWEEP_COL = 8;

export function answer(row: number, col: number): string {
  const d = DESTINATIONS[row];
  return `${d.name} in ${MONTHS[col]}: ${VERDICT_WORDS[d.verdicts[col]]}`;
}
