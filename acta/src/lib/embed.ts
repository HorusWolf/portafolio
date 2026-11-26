import { tokenize } from "./text";

/**
 * Deterministic text embeddings.
 *
 * This is not a neural encoder and the site never pretends it is. Each token
 * contributes a hashed word feature plus hashed character 4-grams, which makes
 * the vector tolerant to small spelling and inflection differences
 * ("viatico" / "viaticos", "cotizacion" / "cotizaciones"). The result is a
 * normalized sparse vector in a fixed number of dimensions: no network call,
 * no model download, identical output on every machine.
 */
export const DIMENSIONS = 1024;

function hash(value: string): number {
  let h = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    h ^= value.charCodeAt(index);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function add(vector: Float64Array, key: string, weight: number): void {
  vector[hash(key) % DIMENSIONS] += weight;
}

export function embed(text: string): Float64Array {
  const vector = new Float64Array(DIMENSIONS);
  const tokens = tokenize(text);

  for (const token of tokens) {
    add(vector, `w:${token}`, 1);

    // Padded character 4-grams: "^via", "viat", "iati", "atic", "tico", "ico$".
    const padded = `^${token}$`;
    for (let index = 0; index + 4 <= padded.length; index += 1) {
      add(vector, `c:${padded.slice(index, index + 4)}`, 0.4);
    }
  }

  let norm = 0;
  for (let index = 0; index < DIMENSIONS; index += 1) norm += vector[index] ** 2;
  norm = Math.sqrt(norm);

  if (norm > 0) {
    for (let index = 0; index < DIMENSIONS; index += 1) vector[index] /= norm;
  }

  return vector;
}

export function cosine(a: Float64Array, b: Float64Array): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let index = 0; index < DIMENSIONS; index += 1) {
    dot += a[index] * b[index];
    normA += a[index] ** 2;
    normB += b[index] ** 2;
  }

  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}
