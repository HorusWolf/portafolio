import { countWords, splitSentences, tokenize } from "./text";
import type { Document } from "../content/documents";

export type Chunk = {
  id: string;
  documentId: string;
  documentTitle: string;
  sectionId: string;
  sectionTitle: string;
  text: string;
  tokens: string[];
  order: number;
};

type ChunkOptions = {
  /** Soft limit. A sentence is never split, so chunks can exceed it slightly. */
  maxWords?: number;
  /** Sentences repeated from the previous chunk to keep context across cuts. */
  overlapSentences?: number;
};

const DEFAULTS: Required<ChunkOptions> = {
  maxWords: 70,
  overlapSentences: 1,
};

/**
 * Section-aware chunking: chunks never cross a section boundary, and each one
 * keeps the reference needed to cite it. Overlap keeps a definition that starts
 * at the end of one chunk reachable from the next.
 */
export function chunkDocument(doc: Document, options: ChunkOptions = {}): Chunk[] {
  const { maxWords, overlapSentences } = { ...DEFAULTS, ...options };
  const chunks: Chunk[] = [];
  let order = 0;

  for (const section of doc.sections) {
    const sentences = section.paragraphs.flatMap((paragraph) => splitSentences(paragraph));

    let buffer: string[] = [];
    let bufferWords = 0;

    const flush = () => {
      if (buffer.length === 0) return;

      const text = buffer.join(" ");
      chunks.push({
        id: `${section.id}#${chunks.length}`,
        documentId: doc.id,
        documentTitle: doc.title,
        sectionId: section.id,
        sectionTitle: section.title,
        text,
        tokens: tokenize(text),
        order: order++,
      });

      buffer = overlapSentences > 0 ? buffer.slice(-overlapSentences) : [];
      bufferWords = buffer.reduce((total, sentence) => total + countWords(sentence), 0);
    };

    for (const sentence of sentences) {
      const words = countWords(sentence);

      // A single sentence longer than the limit still becomes its own chunk.
      if (bufferWords > 0 && bufferWords + words > maxWords) flush();
      buffer.push(sentence);
      bufferWords += words;
    }

    flush();
    // Sections are independent: don't carry overlap into the next one.
    buffer = [];
    bufferWords = 0;
  }

  return chunks;
}

export function chunkDocuments(docs: Document[], options?: ChunkOptions): Chunk[] {
  return docs.flatMap((doc) => chunkDocument(doc, options));
}
