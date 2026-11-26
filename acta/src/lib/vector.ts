import type { Chunk } from "./chunk";
import { cosine, embed } from "./embed";

export type VectorHit = {
  chunk: Chunk;
  /** Cosine similarity, 0–1. */
  score: number;
};

export type VectorIndex = {
  size: number;
  search: (query: Float64Array, limit?: number) => VectorHit[];
};

/**
 * Exact nearest neighbours over the chunk set. At this corpus size a linear
 * scan costs less than maintaining an approximate index and keeps the result
 * deterministic: no parameters to tune, no recall to lose.
 */
export function buildVectorIndex(chunks: Chunk[]): VectorIndex {
  const vectors = chunks.map((chunk) => embed(chunk.text));

  return {
    size: chunks.length,

    search(query, limit = 5) {
      const hits: VectorHit[] = [];

      chunks.forEach((chunk, position) => {
        const score = cosine(query, vectors[position]);
        if (score > 0) hits.push({ chunk, score: Math.round(score * 1000) / 1000 });
      });

      return hits.sort((a, b) => b.score - a.score || a.chunk.order - b.chunk.order).slice(0, limit);
    },
  };
}
