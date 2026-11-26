import type { Answer } from "@/lib/retrieval";
import { formatNumber } from "@/lib/format";

export function AnswerPanel({ answer }: { answer: Answer }) {
  const answered = answer.status === "answered";

  return (
    <article
      className={`panel overflow-hidden border-l-2 ${answered ? "border-l-accent" : "border-l-warn"}`}
      aria-live="polite"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className={answered ? "pill pill-ok" : "pill pill-warn"}>
            {answered ? "Respuesta con evidencia" : "Sin evidencia suficiente"}
          </span>
          {answered && (
            <span className="font-mono text-[10px] text-faint">
              {answer.citations.length} {answer.citations.length === 1 ? "cita" : "citas"}
            </span>
          )}
        </div>

        <dl className="flex items-center gap-4 font-mono text-[10px] text-faint">
          <div className="flex items-center gap-1.5">
            <dt className="uppercase tracking-[0.08em]">cobertura</dt>
            <dd className="text-muted">{Math.round(answer.coverage * 100)}%</dd>
          </div>
          <div className="flex items-center gap-1.5">
            <dt className="uppercase tracking-[0.08em]">score</dt>
            <dd className="text-muted">{formatNumber(answer.topScore, 2)}</dd>
          </div>
        </dl>
      </header>

      <div className="px-5 py-5">
        <p
          className={
            answered
              ? "max-w-[68ch] text-[17px] leading-relaxed text-ink"
              : "max-w-[64ch] text-[14.5px] leading-relaxed text-muted"
          }
        >
          {answer.answer}
        </p>

        {!answered && (
          <p className="mt-2 max-w-[64ch] text-[13px] leading-relaxed text-faint">
            La pregunta no coincide con ningún fragmento por encima del umbral léxico (score{" "}
            {formatNumber(answer.topScore, 2)}, cobertura{" "}
            {Math.round(answer.coverage * 100)}%). Puedes probar una de las preguntas de ejemplo
            o reformular con los términos del documento.
          </p>
        )}
      </div>

      {answered && (
        <ol className="space-y-px border-t border-line bg-line">
          {answer.citations.map((citation, index) => (
            <li key={citation.sectionId} className="bg-panel px-5 py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.09em] text-faint">
                  [{index + 1}] {citation.documentTitle} · {citation.sectionTitle}
                </p>
                <span className="font-mono text-[10px] text-faint">
                  score {formatNumber(citation.score, 2)}
                </span>
              </div>
              <blockquote className="mt-2 max-w-[72ch] border-l border-line-strong pl-3 text-[13.5px] leading-relaxed text-muted">
                “{citation.quote}”
              </blockquote>
            </li>
          ))}
        </ol>
      )}

      {answer.matchedTerms.length > 0 && (
        <footer className="flex flex-wrap items-center gap-2 border-t border-line px-5 py-3">
          <span className="eyebrow">Términos que coincidieron</span>
          {answer.matchedTerms.map((term) => (
            <span
              key={term}
              className="rounded border border-line bg-raised px-1.5 py-0.5 font-mono text-[10px] text-muted"
            >
              {term}
            </span>
          ))}
        </footer>
      )}
    </article>
  );
}
