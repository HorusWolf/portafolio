import raw from "@/data/observations.json";
import manifestJson from "../../public/data/manifest.json";
import config from "../../data/indicators.config.json";
import type { Observation, Point, Unit } from "./series";

export type Indicator = {
  slug: string;
  code: string;
  name: string;
  short: string;
  unit: Unit;
  decimals: number;
  direction: "up" | "down" | "neutral";
  note: string;
};

export type Country = {
  iso3: string;
  name: string;
  focus?: boolean;
};

type Row = [string, string, number, number];

export const indicators: Indicator[] = config.indicators as Indicator[];
export const countries: Country[] = config.countries as Country[];

export const manifest = manifestJson;
export const focusCountry = countries.find((country) => country.focus) ?? countries[0];

const rows = raw as Row[];

const byKey = new Map<string, Point[]>();

for (const [slug, iso3, year, value] of rows) {
  const key = `${slug}|${iso3}`;
  const points = byKey.get(key) ?? [];
  points.push({ year, value });
  byKey.set(key, points);
}

const cache = new Map<string, Point[]>();

export function seriesFor(slug: string, iso3: string): Point[] {
  const key = `${slug}|${iso3}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const points = byKey.get(key);
  if (!points) return [];

  const sorted = [...points].sort((a, b) => a.year - b.year);
  cache.set(key, sorted);
  return sorted;
}

export function indicatorBySlug(slug: string | undefined): Indicator {
  return indicators.find((item) => item.slug === slug) ?? indicators[0];
}

export function countryByIso3(iso3: string | undefined): Country {
  const match = countries.find((country) => country.iso3 === iso3);
  if (!match || match.focus) {
    return countries.find((country) => !country.focus) ?? countries[0];
  }
  return match;
}

export function allObservations(): Observation[] {
  return rows.map(([indicator, country, year, value]) => ({
    indicator,
    country,
    year,
    value,
  }));
}

export function yearsInRange(from: number, to: number): number[] {
  const years: number[] = [];
  for (let year = from; year <= to; year += 1) years.push(year);
  return years;
}

/** Sliced series, keeping the requested years even when a value is missing. */
export function windowedSeries(slug: string, iso3: string, from: number, to: number): Point[] {
  const points = seriesFor(slug, iso3);
  const lookup = new Map(points.map((point) => [point.year, point.value]));

  return yearsInRange(from, to).map((year) => ({
    year,
    value: lookup.get(year) ?? null,
  }));
}
