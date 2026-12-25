/** Real figures from citytown.info: a registered nurse on median pay, per year, in USD. */
export type City = {
  id: string;
  name: string;
  /** Short form for the narrow picker. */
  short: string;
  salary: number;
  tax: number;
  rent: number;
  everyday: number;
  kept: number;
};

export const cities: City[] = [
  { id: "austin", name: "Austin", short: "Austin", salary: 97890, tax: 20195, rent: 19608, everyday: 16574, kept: 41513 },
  { id: "new-york-city", name: "New York City", short: "NYC", salary: 119720, tax: 37475, rent: 35112, everyday: 20134, kept: 26999 },
  { id: "san-francisco", name: "San Francisco", short: "SF", salary: 186610, tax: 63216, rent: 35712, everyday: 21384, kept: 66298 },
  { id: "chicago", name: "Chicago", short: "Chicago", salary: 100490, tax: 25794, rent: 22272, everyday: 18234, kept: 34190 },
  { id: "seattle", name: "Seattle", short: "Seattle", salary: 128260, tax: 31107, rent: 28788, everyday: 18442, kept: 49923 },
];

export const defaultCity = cities[0];

export const SOURCE = "Registered nurse, median pay, one-bedroom rent. Source: citytown.info, October 2026 data";

export const SCENE_LABEL = "A paycheck with tax, rent and everyday costs torn away, showing what is kept.";

/** Indexed pages, start and end of the 18 days. */
export const PAGES_FROM = 3;
export const PAGES_TO = 341;

export function usd(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}
