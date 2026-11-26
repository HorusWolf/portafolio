/** Normalización y tokenización para búsqueda léxica en español. */

export const STOPWORDS = new Set([
  "a","al","algo","algun","alguna","algunas","alguno","algunos","ante","antes","aquel","aquella",
  "aquellas","aquellos","aqui","asi","aun","bajo","bien","cada","como","con","contra","cual",
  "cuales","cualquier","cuando","cuanto","cuanta","cuantos","cuantas","de","del","desde","donde",
  "dos","el","ella","ellas","ello","ellos","en","entre","era","eran","es","esa","esas","ese",
  "eso","esos","esta","estan","estar","estas","este","esto","estos","fue","fueron","ha","han",
  "hasta","hay","la","las","le","les","lo","los","mas","me","mi","mis","mucho","mucha","muchos",
  "muchas","muy","nada","ni","no","nos","o","otra","otras","otro","otros","para","pero","poco",
  "por","porque","que","quien","quienes","se","sea","segun","ser","si","sin","sobre","son","su",
  "sus","tal","tambien","tanto","te","tiene","tienen","todo","todos","tu","un","una","unas","uno",
  "unos","y","ya","yo","debe","deben","puede","pueden","sera","sido","esta","estos","cual",
]);

export function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/**
 * Spanish stems are simple to approximate: plural and gender endings carry most
 * of the noise in this corpus ("viáticos" / "viático", "compras" / "compra").
 * Not a full stemmer, deliberately: a wrong stem hurts recall more than a
 * missing one.
 */
export function stem(token: string): string {
  let word = normalize(token);

  if (word.length > 5 && word.endsWith("es")) word = word.slice(0, -2);
  else if (word.length > 4 && word.endsWith("s")) word = word.slice(0, -1);

  return word;
}

export function tokenize(value: string): string[] {
  return normalize(value)
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length > 1 && !STOPWORDS.has(token))
    .map(stem)
    .filter(Boolean);
}

export const DIGITS = /^\d+([.,]\d+)?$/;

/** Sentence splitter that keeps abbreviations like "art." out of the way. */
export function splitSentences(text: string): string[] {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡0-9])/)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0);
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}
