import { describe, expect, it } from "vitest";
import { buildIndex } from "../src/lib/bm25";
import { chunkDocument, chunkDocuments } from "../src/lib/chunk";
import { documents } from "../src/content/documents";
import { ask, corpusStats, retrieve } from "../src/lib/retrieval";
import { cosine, embed } from "../src/lib/embed";
import { normalize, splitSentences, stem, tokenize } from "../src/lib/text";

describe("text normalization", () => {
  it("strips accents and case", () => {
    expect(normalize("Viáticos en Panamá")).toBe("viaticos en panama");
  });

  it("removes stopwords and very short tokens", () => {
    expect(tokenize("¿Cuál es el viático de viaje por día?")).toEqual([
      "viatico",
      "viaje",
      "dia",
    ]);
  });

  it("normalizes plurals without stemming every word", () => {
    expect(stem("viáticos")).toBe("viatico");
    expect(stem("cotizaciones")).toBe("cotizacion");
    expect(stem("viaje")).toBe("viaje");
  });

  it("splits sentences without breaking on decimals", () => {
    const sentences = splitSentences(
      "El monto es 35.50 dólares. Se paga al 50 por ciento. Fin.",
    );
    expect(sentences).toHaveLength(3);
    expect(sentences[0]).toContain("35.50");
  });
});

describe("chunking", () => {
  it("never merges content from different sections", () => {
    const chunks = chunkDocument(documents[0], { maxWords: 20, overlapSentences: 0 });
    const sections = new Set(chunks.map((chunk) => chunk.sectionId));

    expect(sections.size).toBe(documents[0].sections.length);
    for (const chunk of chunks) {
      const section = documents[0].sections.find((item) => item.id === chunk.sectionId);
      expect(section).toBeDefined();
      expect(chunk.documentTitle).toBe(documents[0].title);
    }
  });

  it("respects the word limit when a section is long", () => {
    const chunks = chunkDocument(documents[1], { maxWords: 25, overlapSentences: 0 });

    for (const chunk of chunks) {
      // A single sentence may exceed the limit; the chunk doesn't add more.
      const words = chunk.text.split(/\s+/).length;
      expect(words).toBeLessThan(80);
    }
  });

  it("keeps overlap between consecutive chunks of the same section", () => {
    const chunks = chunkDocument(documents[1], { maxWords: 25, overlapSentences: 1 });
    const grouped = new Map<string, string[]>();

    for (const chunk of chunks) {
      grouped.set(chunk.sectionId, [...(grouped.get(chunk.sectionId) ?? []), chunk.text]);
    }

    const overlapSection = [...grouped.values()].find((texts) => texts.length > 1);
    expect(overlapSection).toBeDefined();

    if (overlapSection) {
      const [first, second] = overlapSection;
      const lastSentence = splitSentences(first).at(-1)!;
      expect(second.startsWith(lastSentence)).toBe(true);
    }
  });

  it("builds a stable index over the whole corpus", () => {
    const chunks = chunkDocuments(documents);
    expect(chunks.length).toBe(corpusStats.chunks);
    expect(chunks.every((chunk) => chunk.tokens.length > 0)).toBe(true);
  });
});

describe("bm25", () => {
  const index = buildIndex(chunkDocuments(documents));

  it("ranks the section that contains the answer first", () => {
    const [top] = index.search(tokenize("viático nacional por día"), 3);
    expect(top.chunk.sectionId).toBe("viaticos-2");
    expect(top.matched).toEqual(expect.arrayContaining(["viatico", "nacional", "dia"]));
  });

  it("returns nothing for terms that do not exist", () => {
    expect(index.search(tokenize("presupuesto mercadeo blockchain"), 5)).toEqual([]);
  });

  it("works with an empty query", () => {
    expect(index.search([], 5)).toEqual([]);
  });
});

describe("answer contract", () => {
  it("answers with a citation to the exact section", () => {
    const answer = ask("¿Cuánto es el subsidio mensual de internet?");
    expect(answer.status).toBe("answered");
    expect(answer.citations[0].sectionId).toBe("teletrabajo-3");
    expect(answer.answer).toContain("25 dólares");
  });

  it("abstains instead of guessing", () => {
    const answer = ask("¿Cuál es el presupuesto de mercadeo para 2027?");
    expect(answer.status).toBe("abstained");
    expect(answer.citations).toEqual([]);
    expect(answer.answer).toContain("No encontré evidencia");
  });

  it("returns at most three citations, one per section", () => {
    const answer = ask("¿Cómo funciona el teletrabajo y el horario núcleo?");
    const sections = answer.citations.map((citation) => citation.sectionId);
    expect(new Set(sections).size).toBe(sections.length);
    expect(answer.citations.length).toBeLessThanOrEqual(3);
  });

  it("handles an empty question", () => {
    const answer = ask("   ");
    expect(answer.status).toBe("abstained");
    expect(answer.topScore).toBe(0);
  });

  it("retrieves the expected section for a paraphrased question", () => {
    const results = retrieve("¿qué pasa si tengo un familiar trabajando en el proveedor?");
    expect(results[0].chunk.sectionId).toBe("compras-3");
  });
});

describe("vector signal", () => {
  it("embeds deterministically and normalizes", () => {
    const a = embed("viático nacional por día");
    const b = embed("viático nacional por día");
    expect(cosine(a, b)).toBeCloseTo(1, 6);
  });

  it("scores spelling variants higher than unrelated text", () => {
    const query = embed("viatico");
    const variant = embed("viáticos");
    const unrelated = embed("respaldos cifrado dispositivos");

    expect(cosine(query, variant)).toBeGreaterThan(cosine(query, unrelated));
  });

  it("keeps abstention identical in both modes", () => {
    const lexical = ask("¿Cuál es el presupuesto de mercadeo para 2027?", "lexical");
    const hybrid = ask("¿Cuál es el presupuesto de mercadeo para 2027?", "hybrid");

    expect(lexical.status).toBe("abstained");
    expect(hybrid.status).toBe("abstained");
  });

  it("returns ranked results in hybrid mode", () => {
    const results = retrieve("¿Cuánto es el viático nacional por día?", 3, "hybrid");
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].chunk.sectionId).toBe("viaticos-2");
    expect(results[0].score).toBeGreaterThan(0);
  });
});
