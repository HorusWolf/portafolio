import { documents } from "../content/documents";
import { buildIndex, type RankedChunk } from "./bm25";
import { chunkDocuments, type Chunk } from "./chunk";
import { embed } from "./embed";
import { splitSentences, tokenize } from "./text";
import { buildVectorIndex } from "./vector";

/** Minimum share of query terms the winning chunk must contain. */
export const MIN_COVERAGE = 0.34;
/** Minimum BM25 score for a confident answer. Tuned against the eval set. */
export const MIN_SCORE = 3;
/** Reciprocal rank fusion constant, from the original RRF paper. */
export const RRF_K = 60;

export const chunks: Chunk[] = chunkDocuments(documents, {
  maxWords: 70,
  overlapSentences: 1,
});

export const index = buildIndex(chunks);
export const vectorIndex = buildVectorIndex(chunks);

export type RetrievalMode = "lexical" | "hybrid";

export const retrievalModes: Array<{ value: RetrievalMode; label: string; hint: string }> = [
  { value: "lexical", label: "Léxico", hint: "BM25 sobre términos" },
  { value: "hybrid", label: "Híbrido", hint: "BM25 + vectorial, fusionados" },
];

export type Citation = {
  documentId: string;
  documentTitle: string;
  sectionId: string;
  sectionTitle: string;
  quote: string;
  score: number;
};

export type Answer = {
  status: "answered" | "abstained";
  answer: string;
  citations: Citation[];
  /** Share of distinct query terms present in the best chunk. */
  coverage: number;
  topScore: number;
  matchedTerms: string[];
  mode: RetrievalMode;
};

function tokensIn(chunk: Chunk, tokens: string[]): string[] {
  const set = new Set(chunk.tokens);
  return tokens.filter((token) => set.has(token));
}

/**
 * Hybrid ranking: reciprocal rank fusion of the lexical list and the vector
 * list. RRF only needs the order of each list, so BM25 scores in the tens and
 * cosine similarities between 0 and 1 never need rescaling.
 */
function fuse(tokens: string[], question: string, limit: number): RankedChunk[] {
  const lexical = index.search(tokens, 12);
  const vectors = vectorIndex.search(embed(question), 12);

  const hits = new Map<string, { chunk: Chunk; score: number; matched: string[]; rrf: number }>();

  lexical.forEach((result, position) => {
    hits.set(result.chunk.id, {
      chunk: result.chunk,
      score: result.score,
      matched: result.matched,
      rrf: 1 / (RRF_K + position + 1),
    });
  });

  vectors.forEach((result, position) => {
    const existing = hits.get(result.chunk.id);
    const contribution = 1 / (RRF_K + position + 1);

    if (existing) {
      existing.rrf += contribution;
    } else {
      hits.set(result.chunk.id, {
        chunk: result.chunk,
        // A vector-only hit displays its cosine, which is what put it here.
        score: result.score,
        matched: tokensIn(result.chunk, tokens),
        rrf: contribution,
      });
    }
  });

  return [...hits.values()]
    .sort((a, b) => b.rrf - a.rrf || a.chunk.order - b.chunk.order)
    .slice(0, limit)
    .map((hit) => ({ chunk: hit.chunk, score: hit.score, matched: hit.matched }));
}

export function retrieve(
  question: string,
  limit = 5,
  mode: RetrievalMode = "lexical",
): RankedChunk[] {
  const tokens = [...new Set(tokenize(question))];
  if (tokens.length === 0) return [];
  if (mode === "hybrid") return fuse(tokens, question, limit);
  return index.search(tokens, limit);
}

/** Picks the sentence that best answers the question inside a chunk. */
export function bestSentence(text: string, queryTokens: string[]): string {
  const sentences = splitSentences(text);
  const unique = [...new Set(queryTokens)];

  let best = sentences[0] ?? text;
  let bestScore = -1;

  sentences.forEach((sentence, position) => {
    const tokens = new Set(tokenize(sentence));
    const hits = unique.filter((token) => tokens.has(token)).length;
    // Earlier sentences win ties: section openings usually carry the rule.
    const score = hits + (position === 0 ? 0.25 : 0);

    if (score > bestScore) {
      best = sentence;
      bestScore = score;
    }
  });

  return best;
}

function toCitation(result: RankedChunk, queryTokens: string[]): Citation {
  return {
    documentId: result.chunk.documentId,
    documentTitle: result.chunk.documentTitle,
    sectionId: result.chunk.sectionId,
    sectionTitle: result.chunk.sectionTitle,
    quote: bestSentence(result.chunk.text, queryTokens),
    score: Math.round(result.score * 100) / 100,
  };
}

function abstain(answer: string, extra: Partial<Answer> = {}): Answer {
  return {
    status: "abstained",
    answer,
    citations: [],
    coverage: 0,
    topScore: 0,
    matchedTerms: [],
    mode: "lexical",
    ...extra,
  };
}

/**
 * The abstention gate always reads the lexical signal. Vector similarity rises
 * for any shared function word, so letting it decide alone would make the
 * assistant answer questions the corpus does not cover.
 */
export function ask(question: string, mode: RetrievalMode = "lexical"): Answer {
  const tokens = [...new Set(tokenize(question))];

  if (tokens.length === 0) {
    return abstain(
      "No encontré evidencia suficiente en los documentos. Prueba con una pregunta más específica.",
      { mode },
    );
  }

  const lexical = index.search(tokens, 6);

  if (lexical.length === 0) {
    return abstain(
      "No encontré evidencia suficiente en los documentos. Ninguno de los textos disponibles trata ese tema, y la abstención es intencional: es preferible a inventar una respuesta.",
      { mode },
    );
  }

  const gate = lexical[0];
  const coverage = gate.matched.length / tokens.length;
  const confident = gate.score >= MIN_SCORE && coverage >= MIN_COVERAGE;

  if (!confident) {
    return abstain(
      "No encontré evidencia suficiente en los documentos para responder con una cita. La abstención es intencional: es preferible a inventar una respuesta.",
      {
        coverage: Math.round(coverage * 100) / 100,
        topScore: Math.round(gate.score * 100) / 100,
        matchedTerms: gate.matched,
        mode,
      },
    );
  }

  const results = retrieve(question, 6, mode);

  // One citation per section, best first. Repeating the same section adds noise.
  const seen = new Set<string>();
  const citations: Citation[] = [];

  for (const result of results) {
    if (result.score < results[0].score * 0.34) break;
    if (seen.has(result.chunk.sectionId)) continue;
    seen.add(result.chunk.sectionId);
    citations.push(toCitation(result, tokens));
    if (citations.length === 3) break;
  }

  if (citations.length === 0) {
    return abstain(
      "No encontré evidencia suficiente en los documentos para responder con una cita. La abstención es intencional: es preferible a inventar una respuesta.",
      {
        coverage: Math.round(coverage * 100) / 100,
        topScore: Math.round(gate.score * 100) / 100,
        matchedTerms: gate.matched,
        mode,
      },
    );
  }

  return {
    status: "answered",
    answer: citations[0].quote,
    citations,
    coverage: Math.round(coverage * 100) / 100,
    topScore: Math.round(results[0].score * 100) / 100,
    matchedTerms: gate.matched,
    mode,
  };
}

export const corpusStats = {
  documents: documents.length,
  sections: documents.reduce((sum, doc) => sum + doc.sections.length, 0),
  chunks: chunks.length,
  terms: new Set(chunks.flatMap((chunk) => chunk.tokens)).size,
};
