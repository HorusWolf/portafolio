#!/usr/bin/env node
/**
 * Turns the versioned CSV into the JSON module the app imports.
 *
 * The CSV stays the auditable artifact (one line per observation, stable order,
 * reviewed in diffs). The JSON exists so the site bundles the data with the
 * build instead of reading the filesystem at runtime.
 *
 * Usage: node etl/snapshot.mjs   (runs automatically before dev/build)
 */

import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");

const [csv, manifestRaw, configRaw] = await Promise.all([
  readFile(join(root, "public", "data", "indicadores.csv"), "utf8"),
  readFile(join(root, "public", "data", "manifest.json"), "utf8"),
  readFile(join(root, "data", "indicators.config.json"), "utf8"),
]);

const manifest = JSON.parse(manifestRaw);
const config = JSON.parse(configRaw);

const sha256 = createHash("sha256").update(csv).digest("hex");
if (sha256 !== manifest.sha256) {
  throw new Error(
    "indicators.csv does not match the manifest sha256. Run `npm run data` to refresh both.",
  );
}

const knownIndicators = new Set(config.indicators.map((item) => item.slug));
const knownCountries = new Set(config.countries.map((item) => item.iso3));

const lines = csv.trim().split(/\r?\n/);
const header = lines.shift();

if (header !== "indicator,country,year,value") {
  throw new Error(`Unexpected CSV header: ${header}`);
}

const rows = lines.map((line, index) => {
  const parts = line.split(",");
  if (parts.length !== 4) {
    throw new Error(`Line ${index + 2}: expected 4 columns`);
  }

  const [indicator, country, yearRaw, valueRaw] = parts;
  const year = Number(yearRaw);
  const value = Number(valueRaw);

  if (!knownIndicators.has(indicator)) {
    throw new Error(`Line ${index + 2}: unknown indicator ${indicator}`);
  }
  if (!knownCountries.has(country)) {
    throw new Error(`Line ${index + 2}: unknown country ${country}`);
  }
  if (!Number.isInteger(year) || !Number.isFinite(value)) {
    throw new Error(`Line ${index + 2}: invalid year or value`);
  }

  return [indicator, country, year, value];
});

if (rows.length !== manifest.rows) {
  throw new Error(
    `Manifest says ${manifest.rows} rows, CSV has ${rows.length}. Run \`npm run data\`.`,
  );
}

await mkdir(join(root, "src", "data"), { recursive: true });
await writeFile(
  join(root, "src", "data", "observations.json"),
  `${JSON.stringify(rows)}\n`,
  "utf8",
);

console.log(`snapshot: ${rows.length} observations → src/data/observations.json`);
