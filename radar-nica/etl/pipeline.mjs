#!/usr/bin/env node
/**
 * Radar Nica · data pipeline
 *
 * Reads the indicator catalog, queries the World Bank API for Nicaragua and its
 * comparison countries, validates the shape of every series and writes a
 * deterministic CSV plus a manifest with provenance.
 *
 * The output is committed. Diffs show exactly which observations changed, and
 * the site never talks to the API at runtime.
 *
 * Usage:
 *   node etl/pipeline.mjs                 # writes public/data/indicadores.csv + manifest.json
 *   node etl/pipeline.mjs --years=2010:2024
 */

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

const command = `node etl/pipeline.mjs`;
const args = process.argv.slice(2);
const yearsArg = args.find((arg) => arg.startsWith("--years="));
const range = yearsArg ? yearsArg.slice("--years=".length) : null;

const config = JSON.parse(
  await readFile(join(root, "data", "indicators.config.json"), "utf8"),
);

const [from, to] = (range ? range.split(":") : config.years).map(Number);
if (!Number.isInteger(from) || !Number.isInteger(to) || to < from) {
  throw new Error(`Invalid year range: ${range}`);
}

const API = config.api;
const RETRIES = 3;

async function request(path) {
  let lastError;

  for (let attempt = 1; attempt <= RETRIES; attempt += 1) {
    try {
      const response = await fetch(path, {
        headers: { accept: "application/json" },
        signal: AbortSignal.timeout(45_000),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status} for ${path}`);
      }

      return await response.json();
    } catch (error) {
      lastError = error;
      if (attempt < RETRIES) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 1_500));
      }
    }
  }

  throw new Error(`Request failed after ${RETRIES} attempts: ${path}`, {
    cause: lastError,
  });
}

/** World Bank payloads are [meta, rows] and both can be missing on errors. */
function validatePayload(payload, context) {
  if (!Array.isArray(payload) || payload.length !== 2) {
    throw new Error(`Unexpected payload shape for ${context}`);
  }

  const [meta, rows] = payload;

  if (!meta || typeof meta.total !== "number" || !Array.isArray(rows)) {
    throw new Error(`Missing metadata for ${context}`);
  }

  return { meta, rows };
}

function normalizeRow(row, context) {
  if (
    !row ||
    typeof row.date !== "string" ||
    typeof row.countryiso3code !== "string" ||
    typeof row.indicator?.id !== "string"
  ) {
    throw new Error(`Malformed row for ${context}: ${JSON.stringify(row)?.slice(0, 120)}`);
  }

  const year = Number(row.date);
  if (!Number.isInteger(year)) {
    throw new Error(`Non-numeric year for ${context}: ${row.date}`);
  }

  // `null` is how the API says "no observation". Anything else must be finite.
  if (row.value === null) return null;
  if (typeof row.value !== "number" || !Number.isFinite(row.value)) {
    throw new Error(`Non-numeric value for ${context} in ${year}`);
  }

  return { iso3: row.countryiso3code, year, value: row.value };
}

const iso3List = config.countries.map((country) => country.iso3).join(";");
const observations = [];
const coverage = [];

console.log(`Radar Nica · ${from}–${to} · ${config.countries.length} countries`);

for (const indicator of config.indicators) {
  const url =
    `${API}/country/${iso3List}/indicator/${indicator.code}` +
    `?format=json&per_page=20000&date=${from}:${to}`;

  const payload = await request(url);
  const { meta, rows } = validatePayload(payload, indicator.code);

  const parsed = rows.map((row) => normalizeRow(row, indicator.code)).filter(Boolean);

  for (const row of parsed) {
    observations.push({
      indicator: indicator.slug,
      iso3: row.iso3,
      year: row.year,
      value: row.value,
    });
  }

  const perCountry = Object.fromEntries(
    config.countries.map((country) => [
      country.iso3,
      parsed.filter((row) => row.iso3 === country.iso3).length,
    ]),
  );

  // A series that suddenly loses most of its history is a source problem, not a
  // design choice. Fail the build instead of charting a fragment.
  if (perCountry.NIC < 10) {
    throw new Error(
      `Only ${perCountry.NIC} observations for Nicaragua in ${indicator.code}. ` +
        `Refusing to publish an incomplete series.`,
    );
  }

  coverage.push({
    slug: indicator.slug,
    code: indicator.code,
    total: meta.total,
    observations: perCountry,
  });

  console.log(
    `  ${indicator.slug.padEnd(20)} ${String(parsed.length).padStart(4)} rows  (NIC ${perCountry.NIC})`,
  );
}

// Deterministic order keeps the diff readable.
observations.sort(
  (a, b) =>
    a.indicator.localeCompare(b.indicator) ||
    a.iso3.localeCompare(b.iso3) ||
    a.year - b.year,
);

const header = "indicator,country,year,value";
const lines = observations.map(
  (row) => `${row.indicator},${row.iso3},${row.year},${row.value}`,
);
const csv = `${header}\n${lines.join("\n")}\n`;
const sha256 = createHash("sha256").update(csv).digest("hex");

const manifest = {
  source: config.source,
  sourceUrl: config.sourceUrl,
  api: `${API}/country/{countries}/indicator/{code}`,
  license: "CC BY 4.0",
  fetchedAt: new Date().toISOString(),
  years: [from, to],
  rows: observations.length,
  sha256,
  command,
  countries: config.countries,
  indicators: config.indicators.map((indicator) => {
    const found = coverage.find((item) => item.slug === indicator.slug);
    return {
      slug: indicator.slug,
      code: indicator.code,
      name: indicator.name,
      observations: found?.observations ?? {},
    };
  }),
};

await mkdir(join(root, "public", "data"), { recursive: true });
await writeFile(join(root, "public", "data", "indicadores.csv"), csv, "utf8");
await writeFile(
  join(root, "public", "data", "manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
  "utf8",
);

console.log(`\n${observations.length} observations · sha256 ${sha256.slice(0, 12)}…`);
console.log("Wrote public/data/indicadores.csv and public/data/manifest.json");
