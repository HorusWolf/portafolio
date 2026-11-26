import type { Chunk } from "./chunk";

export type RankedChunk = {
  chunk: Chunk;
  score: number;
  /** Distinct query terms found in the chunk. Used for the abstention rule. */
  matched: string[];
};

export type Index = {
  size: number;
  search: (tokens: string[], limit?: number) => RankedChunk[];
  documentFrequency: (token: string) => number;
};

/**
 * BM25 over the chunk set. Implemented directly instead of pulling a search
 * engine: the corpus is small, the formula is public, and every number that
 * affects a citation stays visible.
 */
export function buildIndex(chunks: Chunk[], k1 = 1.2, b = 0.75): Index {
  const documentFrequency = new Map<string, number>();
  const termFrequency: Map<string, number>[] = [];
  const lengths: number[] = [];

  for (const chunk of chunks) {
    const counts = new Map<string, number>();
    for (const token of chunk.tokens) {
      counts.set(token, (counts.get(token) ?? 0) + 1);
    }

    for (const token of counts.keys()) {
      documentFrequency.set(token, (documentFrequency.get(token) ?? 0) + 1);
    }

    termFrequency.push(counts);
    lengths.push(chunk.tokens.length);
  }

  const total = chunks.length;
  const averageLength =
    lengths.reduce((sum, length) => sum + length, 0) / Math.max(1, total);

  function idf(token: string): number {
    const df = documentFrequency.get(token) ?? 0;
    return Math.log(1 + (total - df + 0.5) / (df + 0.5));
  }

  return {
    size: total,
    documentFrequency: (token) => documentFrequency.get(token) ?? 0,

    search(tokens, limit = 5) {
      const unique = [...new Set(tokens)];
      if (unique.length === 0) return [];

      const results: RankedChunk[] = [];

      chunks.forEach((chunk, position) => {
        const counts = termFrequency[position];
        const length = lengths[position];
        const matched: string[] = [];
        let score = 0;

        for (const token of unique) {
          const tf = counts.get(token);
          if (!tf) continue;

          matched.push(token);

          const denominator =
            tf + k1 * (1 - b + b * (length / Math.max(1, averageLength)));

          score += idf(token) * ((tf * (k1 + 1)) / denominator);
        }

        if (score > 0) results.push({ chunk, score, matched });
      });

      return results
        .sort((a, b) => b.score - a.score || a.chunk.order - b.chunk.order)
        .slice(0, limit);
    },
  };
}
