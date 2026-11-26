import { describe, expect, it } from "vitest";
import {
  cagr,
  changeOverTime,
  domainFor,
  extent,
  formatTick,
  formatValue,
  latestPoint,
  lineSegments,
  niceTicks,
  valueInYear,
  type Point,
} from "../src/lib/series";

const series: Point[] = [
  { year: 2000, value: 10 },
  { year: 2001, value: 12 },
  { year: 2002, value: null },
  { year: 2003, value: 16 },
];

describe("observed values", () => {
  it("finds the last non-null observation", () => {
    expect(latestPoint(series)).toEqual({ year: 2003, value: 16 });
    expect(latestPoint([{ year: 2024, value: null }])).toBeNull();
    expect(latestPoint([])).toBeNull();
  });

  it("reads a specific year and distinguishes zero from missing", () => {
    expect(valueInYear(series, 2001)).toBe(12);
    expect(valueInYear(series, 2002)).toBeNull();
    expect(valueInYear([{ year: 2020, value: 0 }], 2020)).toBe(0);
  });

  it("measures change from the first to the last observation", () => {
    const change = changeOverTime(series);
    expect(change?.from).toEqual({ year: 2000, value: 10 });
    expect(change?.to).toEqual({ year: 2003, value: 16 });
    expect(change?.absolute).toBe(6);
  });

  it("refuses to compute change with fewer than two observations", () => {
    expect(changeOverTime([{ year: 2024, value: 5 }])).toBeNull();
    expect(changeOverTime([])).toBeNull();
  });
});

describe("cagr", () => {
  it("computes compound growth only for positive values", () => {
    const result = cagr([
      { year: 2010, value: 100 },
      { year: 2020, value: 200 },
    ]);
    expect(result).toBeCloseTo(7.177, 2);
  });

  it("returns null for rates, percentages and negative values", () => {
    expect(
      cagr([
        { year: 2010, value: -5 },
        { year: 2020, value: 5 },
      ]),
    ).toBeNull();
    expect(cagr([{ year: 2010, value: 5 }])).toBeNull();
  });
});

describe("chart domain", () => {
  it("anchors non-negative percentage series at zero", () => {
    expect(domainFor([3, 5, 6], "percent")[0]).toBe(0);
  });

  it("does not force zero on currency series", () => {
    const [min] = domainFor([1800, 2400, 2600], "usd");
    expect(min).toBeGreaterThan(1000);
  });

  it("survives a flat series", () => {
    const [min, max] = domainFor([5, 5], "percent");
    expect(min).toBeLessThan(5);
    expect(max).toBeGreaterThan(5);
  });

  it("handles empty input without producing NaN", () => {
    const [min, max] = domainFor([], "usd");
    expect(Number.isFinite(min)).toBe(true);
    expect(Number.isFinite(max)).toBe(true);
    expect(extent([])).toEqual([0, 1]);
  });
});

describe("niceTicks", () => {
  it("returns round steps inside the domain", () => {
    const ticks = niceTicks(0, 30, 4);
    expect(ticks).toEqual([0, 10, 20, 30]);
  });

  it("never exceeds the domain", () => {
    const ticks = niceTicks(-4.173, 12.9, 4);
    expect(ticks.length).toBeGreaterThan(1);
    expect(ticks[0]).toBeGreaterThanOrEqual(-4.173);
    expect(ticks[ticks.length - 1]).toBeLessThanOrEqual(12.9);
  });

  it("keeps ticks ascending with a decimal step", () => {
    const ticks = niceTicks(0, 1, 4);
    expect(ticks).toEqual([0, 0.25, 0.5, 0.75, 1]);
  });
});

describe("lineSegments", () => {
  const x = (year: number) => year - 2000;
  const y = (value: number) => 100 - value;

  it("splits the path where data is missing", () => {
    const path = lineSegments(series, x, y);
    expect(path).toHaveLength(2);
    expect(path[0]).toBe("M0,90 L1,88");
    expect(path[1]).toBe("M3,84");
  });

  it("returns nothing when every value is missing", () => {
    expect(lineSegments([{ year: 2020, value: null }], x, y)).toEqual([]);
  });

  it("rounds coordinates to two decimals", () => {
    const [path] = lineSegments([{ year: 2003, value: 1 / 3 }], x, y);
    expect(path).toBe("M3,99.67");
  });
});

describe("formatting", () => {
  it("formats percentages and currency", () => {
    expect(formatValue(4.2, "percent", 1)).toBe("4,2%");
    expect(formatValue(2413.6, "usd", 0)).toBe("$2.414");
  });

  it("compacts population for ticks and values", () => {
    expect(formatValue(6_916_000, "people")).toBe("6,9 M");
    expect(formatTick(6_000_000, "people")).toBe("6 M");
    expect(formatTick(250_000, "people")).toBe("250 mil");
  });

  it("labels years with units", () => {
    expect(formatValue(74.2, "years", 1)).toBe("74,2 años");
  });
});
