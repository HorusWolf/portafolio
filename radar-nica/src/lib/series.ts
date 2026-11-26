/**
 * Pure helpers behind the charts. No React, no DOM, no filesystem: the parts
 * that are easy to get subtly wrong are the parts that get tests.
 */

export type Point = { year: number; value: number | null };

export type Unit = "percent" | "usd" | "people" | "years";

export type Observation = {
  indicator: string;
  country: string;
  year: number;
  value: number;
};

/**
 * Spanish number formatting without depending on the ICU locale data: comma for
 * decimals, dot for thousands. The same input produces the same string in
 * every runtime, build machine and browser.
 */
export function formatNumber(value: number, decimals = 0): string {
  if (!Number.isFinite(value)) return "—";

  const fixed = value.toFixed(decimals);
  const [rawInteger, decimalPart] = fixed.split(".");
  const negative = rawInteger.startsWith("-");
  const digits = negative ? rawInteger.slice(1) : rawInteger;
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const sign = negative && Number(fixed) !== 0 ? "-" : "";

  return decimalPart ? `${sign}${grouped},${decimalPart}` : `${sign}${grouped}`;
}

export function formatValue(
  value: number,
  unit: Unit,
  decimals = 1,
): string {
  if (!Number.isFinite(value)) return "—";

  switch (unit) {
    case "usd":
      return `$${formatNumber(value, decimals)}`;
    case "people":
      return formatPeople(value);
    case "years":
      return `${formatNumber(value, decimals)} años`;
    case "percent":
    default:
      return `${formatNumber(value, decimals)}%`;
  }
}

export function formatPeople(value: number): string {
  if (!Number.isFinite(value)) return "—";

  if (Math.abs(value) >= 1_000_000) {
    return `${formatNumber(value / 1_000_000, 1)} M`;
  }
  if (Math.abs(value) >= 10_000) {
    return `${formatNumber(value / 1000, 1)} mil`;
  }
  return formatNumber(value, 0);
}

/** Compact label for axis ticks: no currency symbol, no unit suffix. */
export function formatTick(value: number, unit: Unit, decimals = 1): string {
  if (unit === "people") {
    if (Math.abs(value) >= 1_000_000) return `${formatNumber(value / 1_000_000, 1).replace(",0", "")} M`;
    if (Math.abs(value) >= 1_000) return `${formatNumber(value / 1000, 1).replace(",0", "")} mil`;
    return formatNumber(value, 0);
  }

  return formatNumber(value, Number.isInteger(value) ? 0 : decimals);
}

export function latestPoint(points: Point[]): { year: number; value: number } | null {
  for (let index = points.length - 1; index >= 0; index -= 1) {
    const point = points[index];
    if (point.value !== null) return { year: point.year, value: point.value };
  }
  return null;
}

export function valueInYear(points: Point[], year: number): number | null {
  return points.find((point) => point.year === year)?.value ?? null;
}

/** Change between the first and last observation, in absolute terms. */
export function changeOverTime(
  points: Point[],
): { from: { year: number; value: number }; to: { year: number; value: number }; absolute: number } | null {
  const observed = points.filter(
    (point): point is { year: number; value: number } => point.value !== null,
  );

  if (observed.length < 2) return null;

  const from = observed[0];
  const to = observed[observed.length - 1];

  return { from, to, absolute: to.value - from.value };
}

/**
 * Compound annual growth rate. Only meaningful for strictly positive series,
 * so it returns null instead of pretending for rates and percentages.
 */
export function cagr(points: Point[]): number | null {
  const observed = points.filter(
    (point): point is { year: number; value: number } =>
      point.value !== null && point.value > 0,
  );

  if (observed.length < 2) return null;

  const first = observed[0];
  const last = observed[observed.length - 1];
  const years = last.year - first.year;

  if (years <= 0) return null;

  return (Math.pow(last.value / first.value, 1 / years) - 1) * 100;
}

export function extent(values: number[]): [number, number] {
  if (values.length === 0) return [0, 1];

  let min = values[0];
  let max = values[0];

  for (const value of values) {
    if (value < min) min = value;
    if (value > max) max = value;
  }

  return [min, max];
}

/**
 * Axis domain with a little breathing room. Percentage series stay anchored at
 * zero when they are non-negative so that small rates don't look dramatic.
 */
export function domainFor(values: number[], unit: Unit): [number, number] {
  const [min, max] = extent(values);

  if (min === max) {
    const pad = Math.abs(min) * 0.1 || 1;
    return [min - pad, max + pad];
  }

  const span = max - min;
  const pad = span * 0.08;

  const low = min >= 0 && unit === "percent" ? 0 : min - pad;
  const high = max + pad;

  return [low, high];
}

/** Ticks on 1 / 2 / 2.5 / 5 / 10 steps, always inside the domain. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max) || max < min) return [];

  if (min === max) return [min];

  const rawStep = (max - min) / Math.max(1, count);
  const magnitude = Math.pow(10, Math.floor(Math.log10(rawStep)));
  const normalized = rawStep / magnitude;

  const nice =
    normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 2.5 ? 2.5 : normalized <= 5 ? 5 : 10;

  const step = nice * magnitude;
  const start = Math.ceil(min / step) * step;

  const ticks: number[] = [];
  for (let value = start; value <= max + step * 1e-9; value += step) {
    ticks.push(Number(value.toFixed(10)));
  }

  return ticks;
}

/**
 * SVG path data, split at gaps. Missing observations must leave a hole instead
 * of drawing a straight line across years that the source never reported.
 */
export function lineSegments(
  points: Point[],
  x: (year: number) => number,
  y: (value: number) => number,
): string[] {
  const segments: string[] = [];
  let current: string[] = [];

  for (const point of points) {
    if (point.value === null) {
      if (current.length > 0) segments.push(current.join(" "));
      current = [];
      continue;
    }

    const command = current.length === 0 ? "M" : "L";
    current.push(`${command}${round(x(point.year))},${round(y(point.value))}`);
  }

  if (current.length > 0) segments.push(current.join(" "));

  return segments;
}

export function round(value: number): number {
  return Math.round(value * 100) / 100;
}
