import Link from "next/link";
import { AnswerPanel } from "@/components/answer-panel";
import { documents } from "@/content/documents";
import reportJson from "../../eval/report.json";
import { formatNumber, percent } from "@/lib/format";
import { ask, corpusStats, retrievalModes, retrieve } from "@/lib/retrieval";
import type { EvalReport } from "@/lib/eval";

const report = reportJson as EvalReport;

const samples = [
  { label: "Viático nacional", question: "¿Cuánto es el viático nacional por día?" },
  { label: "Compras de 2,000", question: "¿Cuántas cotizaciones pide una compra de 2,000 dólares?" },
  { label: "Vacaciones", question: "¿Cuántos días de vacaciones puedo trasladar al siguiente año?" },
  { label: "Incidentes", question: "¿Dónde reporto un incidente de seguridad?" },
  { label: "Fuera del corpus", question: "¿Cuál es el presupuesto de mercadeo para 2027?" },
];

type PageProps = { searchParams: Promise<{ q?: string; m?: string }> };

export default async function Home({ searchParams }: PageProps) {
  const params = await searchParams;
  const question = (params.q ?? "").trim().slice(0, 300);
  const mode = params.m === "hybrid" ? "hybrid" : "lexical";

  const answer = question ? ask(question, mode) : null;
  const ranked = question ? retrieve(question, 3, mode) : [];

  const links = (target: "lexical" | "hybrid") => {
    const query = new URLSearchParams();
    if (question) query.set("q", question);
    query.set("m", target);
    return `/?${query.toString()}`;
  };

  return (
    <main>
      <section className="shell pt-12 md:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">Recuperación aumentada · sin claves de API</p>
            <h1 className="mt-4 max-w-[18ch] text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.96] tracking-[-0.045em]">
              Pregunta. Cita. <span className="serif text-accent">Verifica.</span>
            </h1>
            <p className="mt-5 max-w-[52ch] text-[15.5px] leading-relaxed text-muted">
              Acta responde únicamente con pasajes de los documentos y muestra la cita exacta.
              Si la evidencia no alcanza, se abstiene. Cada afirmación se puede comprobar en el
              texto original.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-4">
            {[
              [String(corpusStats.documents), "documentos"],
              [String(corpusStats.sections), "secciones"],
              [String(corpusStats.chunks), "fragmentos"],
              [String(formatNumber(report.questions)), "preguntas de prueba"],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col bg-panel px-3 py-3">
                <dt className="eyebrow order-2 mt-1.5 leading-tight">{label}</dt>
                <dd className="order-1 font-mono text-[1.15rem] leading-none">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <form action="/" method="get" className="panel mt-9 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label htmlFor="q" className="eyebrow">
              Tu pregunta
            </label>
            <div className="flex items-center gap-1.5">
              <span className="eyebrow mr-1">Modo</span>
              {retrievalModes.map((option) => (
                <Link
                  key={option.value}
                  href={links(option.value)}
                  scroll={false}
                  aria-current={option.value === mode ? "true" : undefined}
                  title={option.hint}
                  className={`rounded border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                    option.value === mode
                      ? "border-accent/60 bg-accent-soft text-accent"
                      : "border-line text-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  {option.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <input type="hidden" name="m" value={mode} />
            <input
              id="q"
              name="q"
              type="search"
              defaultValue={question}
              maxLength={300}
              autoComplete="off"
              placeholder="¿Cuántos días de vacaciones acumulo al año?"
              className="ask-input"
            />
            <button type="submit" className="btn btn-accent shrink-0">
              Preguntar <span aria-hidden="true">↓</span>
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="eyebrow mr-1">Prueba con</span>
            {samples.map((sample) => (
              <Link
                key={sample.label}
                href={`/?q=${encodeURIComponent(sample.question)}&m=${mode}`}
                title={sample.question}
                className="rounded border border-line px-2 py-1 text-[11.5px] text-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                {sample.label}
              </Link>
            ))}
          </div>
        </form>

        {question && answer && (
          <div className="mt-5 space-y-4">
            <p className="font-mono text-[11px] text-faint">
              &gt; {question}
              <span className="ml-2 text-faint/70">
                ({mode === "hybrid" ? "híbrido" : "léxico"})
              </span>
            </p>
            <AnswerPanel answer={answer} />
            {ranked.length > 0 && (
              <details className="panel group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.09em] text-faint">
                  <span>
                    Fragmentos considerados ({ranked.length}) · abrir
                  </span>
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </summary>
                <ol className="space-y-px border-t border-line bg-line">
                  {ranked.map((result) => (
                    <li key={result.chunk.id} className="bg-panel px-5 py-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-[12.5px] text-muted">
                          {result.chunk.documentTitle} · {result.chunk.sectionTitle}
                        </p>
                        <span className="font-mono text-[10px] text-faint">
                          {formatNumber(result.score, 2)} · {result.matched.length} términos
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-faint">
                        {result.chunk.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </details>
            )}
          </div>
        )}
      </section>

      <section className="shell mt-14 grid gap-4 md:grid-cols-3">
        {[
          {
            step: "01",
            title: "Fragmentos con referencia",
            body: "Cada documento se parte por sección y por oración. El fragmento conserva el documento, la sección y el texto original, que es lo que permite citar.",
          },
          {
            step: "02",
            title: "BM25, no una caja negra",
            body: "La recuperación usa BM25 sobre términos normalizados en español. El modo híbrido añade similitud vectorial sobre n-gramas de caracteres y fusiona ambos rankings con RRF. Los dos se miden con el mismo conjunto.",
          },
          {
            step: "03",
            title: "Abstención con umbral",
            body: "Si el mejor fragmento no alcanza el score mínimo o no cubre suficientes términos de la pregunta, Acta no responde. Preferible a una respuesta segura y falsa.",
          },
        ].map((item) => (
          <article key={item.step} className="panel p-5">
            <p className="font-mono text-[10px] text-accent">{item.step}</p>
            <h2 className="mt-2 text-[15px] font-medium tracking-tight">{item.title}</h2>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{item.body}</p>
          </article>
        ))}
      </section>

      <section id="evaluacion" className="shell mt-16 scroll-mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Evaluación</p>
            <h2 className="mt-2 text-[1.7rem] tracking-[-0.03em]">
              Lo que se mide, no lo que se promete.
            </h2>
            <p className="mt-2 max-w-[62ch] text-[13.5px] leading-relaxed text-muted">
              Diecisiete preguntas con respuesta conocida, tres de ellas fuera del corpus. El
              mismo <code className="font-mono text-ink">ask()</code> que responde en esta página
              se ejecuta en las pruebas: si la recuperación empeora, el build falla.
            </p>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
            npm run eval
          </p>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {(["lexical", "hybrid"] as const).map((modeKey) => {
            const metrics = report.modes[modeKey];
            const option = retrievalModes.find((item) => item.value === modeKey)!;
            const isDefault = modeKey === "lexical";

            return (
              <section key={modeKey} className="panel overflow-hidden">
                <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`pill ${isDefault ? "pill-ok" : ""}`}
                    >
                      {option.label}
                    </span>
                    <span className="font-mono text-[10px] text-faint">{option.hint}</span>
                  </div>
                  {isDefault && (
                    <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-faint">
                      predeterminado
                    </span>
                  )}
                </header>

                <dl className="grid grid-cols-3 gap-px bg-line">
                  {[
                    { label: "Sección en el top 3", value: percent(metrics.sectionAt3) },
                    { label: "Primera cita", value: percent(metrics.citationAt1) },
                    { label: "Abstención", value: percent(metrics.abstention) },
                  ].map((metric) => (
                    <div key={metric.label} className="flex flex-col bg-panel px-3 py-3">
                      <dt className="eyebrow order-2 mt-1.5 leading-tight">{metric.label}</dt>
                      <dd className="order-1 font-mono text-[1.3rem] leading-none">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="border-t border-line px-4 py-3 font-mono text-[10px] leading-relaxed text-faint">
                  {metrics.answered} respuestas · {metrics.abstained} abstenciones ·{" "}
                  {percent(metrics.answeredWithCitation)} de las respuestas traen cita
                </p>
              </section>
            );
          })}
        </div>

        <p className="mt-4 max-w-[78ch] text-[12.5px] leading-relaxed text-muted">
          El modo híbrido no mejora la recuperación en este corpus y pierde una cita frente al
          léxico, así que el predeterminado es BM25. El segundo modo se queda medido y visible:
          una idea que no supera a la simple se descarta con datos, no con opiniones.
        </p>

        <details className="panel mt-4 group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-[12.5px] text-muted">
            <span>Las {report.questions} preguntas del conjunto de evaluación</span>
            <span className="font-mono text-[10px] uppercase tracking-[0.09em] text-faint group-open:hidden">
              Abrir +
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.09em] text-faint group-open:inline">
              Cerrar −
            </span>
          </summary>
          <div className="overflow-x-auto border-t border-line p-2">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Pregunta</th>
                  <th scope="col">Esperada</th>
                  <th scope="col">Léxico</th>
                  <th scope="col">Híbrido</th>
                </tr>
              </thead>
              <tbody>
                {report.cases.map((item) => (
                  <tr key={item.id}>
                    <td className="font-mono text-faint">{item.id}</td>
                    <td className="max-w-[36ch]">{item.question}</td>
                    <td className="font-mono text-[10.5px] text-faint">
                      {item.expected ?? "fuera del corpus"}
                    </td>
                    {[item.lexical, item.hybrid].map((run, index) => (
                      <td key={index} className="font-mono text-[10.5px]">
                        <span
                          className={
                            run.status === "answered" ? "text-ok" : "text-warn"
                          }
                        >
                          {run.status === "answered" ? "responde" : "abstiene"}
                        </span>
                        <span className="ml-1.5 text-faint">
                          {run.topSection ?? "—"}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>

        <p className="mt-3 max-w-[78ch] font-mono text-[10px] leading-relaxed text-faint">
          Umbral de abstención: score léxico ≥ 3 y cobertura ≥ 34% de los términos de la
          pregunta, en ambos modos. Los umbrales se ajustaron contra este conjunto y están
          declarados en el código, no escondidos en una configuración remota.
        </p>
      </section>

      <section className="shell mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Corpus</p>
            <h2 className="mt-2 text-[1.7rem] tracking-[-0.03em]">Cinco documentos, un dominio.</h2>
          </div>
          <p className="max-w-[38ch] text-[12px] leading-relaxed text-faint">
            Políticas internas de una empresa ficticia. Contenido de demostración, no asesoría
            legal.
          </p>
        </div>

        <ul className="mt-4 grid gap-px overflow-hidden rounded border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {documents.map((document) => (
            <li key={document.id} className="bg-panel p-4">
              <p className="text-[13.5px] font-medium leading-snug">{document.title}</p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.07em] text-faint">
                v{document.version} · {document.sections.length} secciones
              </p>
              <p className="mt-2 text-[11.5px] text-muted">
                Responsable: {document.owner}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell mt-16">
        <div className="panel border-l-2 border-l-accent px-5 py-5">
          <p className="eyebrow">Límites declarados</p>
          <ul className="mt-3 grid gap-3 text-[12.5px] leading-relaxed text-muted md:grid-cols-3">
            <li>
              <span className="text-ink">El modo híbrido es vectorial, no semántico.</span> Los
              vectores salen de n-gramas de caracteres hasheados: toleran variantes de escritura,
              no sinónimos lejanos. Por eso el predeterminado es BM25 y la comparación queda
              abierta en la página.
            </li>
            <li>
              <span className="text-ink">La respuesta es extractiva.</span> Acta cita la oración
              que mejor responde; no redacta una síntesis nueva. Eso elimina la invención, a
              costa de fluidez.
            </li>
            <li>
              <span className="text-ink">Los números son de este corpus.</span> 17 preguntas no
              son un benchmark. Son un contrato de regresión para este proyecto.
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
