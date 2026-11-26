import { mkdir, writeFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { runEval } from "../src/lib/eval";

/**
 * The thresholds below are the contract. If a change in tokenization, chunking
 * or scoring makes retrieval worse, CI fails instead of quietly shipping it.
 */
const MIN_SECTION_AT_3 = 0.9;
const MIN_CITATION_AT_1 = 0.8;
const MIN_ABSTENTION = 1;

const { report, results } = runEval();

describe("retrieval evaluation", () => {
  it("finds the right section within the top 3 chunks in both modes", () => {
    console.log(
      [
        `lexical  section@3 ${report.modes.lexical.sectionAt3} · citation@1 ${report.modes.lexical.citationAt1} · abstention ${report.modes.lexical.abstention}`,
        `hybrid   section@3 ${report.modes.hybrid.sectionAt3} · citation@1 ${report.modes.hybrid.citationAt1} · abstention ${report.modes.hybrid.abstention}`,
      ].join("\n"),
    );

    expect(report.modes.lexical.sectionAt3).toBeGreaterThanOrEqual(MIN_SECTION_AT_3);
    expect(report.modes.hybrid.sectionAt3).toBeGreaterThanOrEqual(MIN_SECTION_AT_3);
  });

  it("cites the expected section first", () => {
    expect(report.modes.lexical.citationAt1).toBeGreaterThanOrEqual(MIN_CITATION_AT_1);
    expect(report.modes.hybrid.citationAt1).toBeGreaterThanOrEqual(MIN_CITATION_AT_1);
  });

  it("abstains on every question outside the corpus in both modes", () => {
    expect(report.modes.lexical.abstention).toBeGreaterThanOrEqual(MIN_ABSTENTION);
    expect(report.modes.hybrid.abstention).toBeGreaterThanOrEqual(MIN_ABSTENTION);
  });

  it("never answers without a citation", () => {
    for (const result of results) {
      for (const run of Object.values(result.modes)) {
        if (run.status === "answered") {
          expect(run.citations).toBeGreaterThan(0);
          expect(run.answerText.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("writes the report consumed by the site", async () => {
    await mkdir(new URL("../eval", import.meta.url), { recursive: true });
    await writeFile(
      new URL("../eval/report.json", import.meta.url),
      `${JSON.stringify(report, null, 2)}\n`,
      "utf8",
    );

    expect(report.questions).toBe(17);
  });
});
