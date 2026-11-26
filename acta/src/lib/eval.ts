import { ask, corpusStats, retrieve, type Answer, type RetrievalMode } from "./retrieval";

export type EvalCase = {
  id: string;
  question: string;
  /** Expected location. Omitted when the question has no answer in the corpus. */
  expected?: { documentId: string; sectionId: string };
  note?: string;
};

export const evalCases: EvalCase[] = [
  {
    id: "q01",
    question: "¿Cuánto es el viático nacional por día?",
    expected: { documentId: "viaticos", sectionId: "viaticos-2" },
  },
  {
    id: "q02",
    question: "¿Quién aprueba un viaje internacional?",
    expected: { documentId: "viaticos", sectionId: "viaticos-1" },
  },
  {
    id: "q03",
    question: "¿En cuánto tiempo debo presentar los comprobantes de viaje?",
    expected: { documentId: "viaticos", sectionId: "viaticos-3" },
  },
  {
    id: "q04",
    question: "¿Se reembolsan las bebidas alcohólicas?",
    expected: { documentId: "viaticos", sectionId: "viaticos-4" },
  },
  {
    id: "q05",
    question: "¿Cuántas cotizaciones necesito para una compra de 2,000 dólares?",
    expected: { documentId: "compras", sectionId: "compras-1" },
  },
  {
    id: "q06",
    question: "¿Cuándo se declara un conflicto de interés con un proveedor?",
    expected: { documentId: "compras", sectionId: "compras-3" },
  },
  {
    id: "q07",
    question: "¿A cuántos días se paga una factura de proveedor?",
    expected: { documentId: "compras", sectionId: "compras-4" },
  },
  {
    id: "q08",
    question: "¿Cuántos días puedo trabajar remoto por semana?",
    expected: { documentId: "teletrabajo", sectionId: "teletrabajo-1" },
  },
  {
    id: "q09",
    question: "¿Cuál es el horario núcleo del teletrabajo?",
    expected: { documentId: "teletrabajo", sectionId: "teletrabajo-2" },
  },
  {
    id: "q10",
    question: "¿Cuánto es el subsidio mensual de internet?",
    expected: { documentId: "teletrabajo", sectionId: "teletrabajo-3" },
  },
  {
    id: "q11",
    question: "¿Cuántos días de vacaciones acumulo al año?",
    expected: { documentId: "vacaciones", sectionId: "vacaciones-1" },
  },
  {
    id: "q12",
    question: "¿Cuántos días de vacaciones puedo trasladar al año siguiente?",
    expected: { documentId: "vacaciones", sectionId: "vacaciones-2" },
  },
  {
    id: "q13",
    question: "¿Dónde reporto un incidente de seguridad?",
    expected: { documentId: "seguridad", sectionId: "seguridad-3" },
  },
  {
    id: "q14",
    question: "¿Cuánto tiempo se conservan los respaldos de los sistemas?",
    expected: { documentId: "seguridad", sectionId: "seguridad-4" },
  },
  {
    id: "q15",
    question: "¿Cuál es el presupuesto de mercadeo para 2027?",
    note: "Fuera del corpus: debe abstenerse.",
  },
  {
    id: "q16",
    question: "¿Cómo solicito una visa de trabajo para otro país?",
    note: "Fuera del corpus: debe abstenerse.",
  },
  {
    id: "q17",
    question: "¿Cuántos empleados tiene la empresa?",
    note: "Fuera del corpus: debe abstenerse.",
  },
];

export type ModeRun = {
  retrieved: string[];
  topSection: string | null;
  topDocument: string | null;
  status: Answer["status"];
  topScore: number;
  coverage: number;
  citations: number;
  answerText: string;
  topDocumentAt1: boolean | null;
  sectionAt3: boolean | null;
  citationAt1: boolean | null;
  abstentionCorrect: boolean;
};

export type CaseResult = {
  id: string;
  question: string;
  expected?: string;
  modes: Record<RetrievalMode, ModeRun>;
};

export type ModeMetrics = {
  sectionAt3: number;
  citationAt1: number;
  topDocumentAt1: number;
  abstention: number;
  answeredWithCitation: number;
  answered: number;
  abstained: number;
};

export type EvalReport = {
  corpus: { documents: number; sections: number; chunks: number; terms: number };
  questions: number;
  answerable: number;
  unanswerable: number;
  modes: Record<RetrievalMode, ModeMetrics>;
  cases: Array<{
    id: string;
    question: string;
    expected?: string;
    lexical: { topSection: string | null; status: Answer["status"]; score: number };
    hybrid: { topSection: string | null; status: Answer["status"]; score: number };
  }>;
};

const MODES: RetrievalMode[] = ["lexical", "hybrid"];

const ratio = (hits: number, total: number) =>
  total === 0 ? 0 : Math.round((hits / total) * 1000) / 1000;

/**
 * Runs every case against the real pipeline in both modes. No mocks: this is
 * the same `ask()` the site calls, so a regression in retrieval shows up as a
 * lower score instead of a nicer README.
 */
export function runEval(cases: EvalCase[] = evalCases): {
  report: EvalReport;
  results: CaseResult[];
} {
  const results: CaseResult[] = cases.map((item) => {
    const modes = Object.fromEntries(
      MODES.map((mode) => {
        const ranked = retrieve(item.question, 3, mode);
        const answer = ask(item.question, mode);
        const answered = answer.status === "answered";

        const run: ModeRun = {
          retrieved: ranked.map((result) => result.chunk.sectionId),
          topSection: ranked[0]?.chunk.sectionId ?? null,
          topDocument: ranked[0]?.chunk.documentId ?? null,
          status: answer.status,
          topScore: answer.topScore,
          coverage: answer.coverage,
          citations: answer.citations.length,
          answerText: answer.answer,
          topDocumentAt1: item.expected
            ? ranked[0]?.chunk.documentId === item.expected.documentId
            : null,
          sectionAt3: item.expected
            ? ranked.some((result) => result.chunk.sectionId === item.expected!.sectionId)
            : null,
          citationAt1: item.expected
            ? answer.citations[0]?.sectionId === item.expected.sectionId
            : null,
          abstentionCorrect: item.expected ? answered : !answered,
        };

        return [mode, run] as const;
      }),
    ) as Record<RetrievalMode, ModeRun>;

    return {
      id: item.id,
      question: item.question,
      expected: item.expected?.sectionId,
      modes,
    };
  });

  const answerable = results.filter((result) => result.expected);

  const modes = Object.fromEntries(
    MODES.map((mode) => {
      const runs = results.map((result) => result.modes[mode]);
      const answerableRuns = answerable.map((result) => result.modes[mode]);
      const answered = runs.filter((run) => run.status === "answered");

      const metrics: ModeMetrics = {
        topDocumentAt1: ratio(
          answerableRuns.filter((run) => run.topDocumentAt1).length,
          answerableRuns.length,
        ),
        sectionAt3: ratio(
          answerableRuns.filter((run) => run.sectionAt3).length,
          answerableRuns.length,
        ),
        citationAt1: ratio(
          answerableRuns.filter((run) => run.citationAt1).length,
          answerableRuns.length,
        ),
        abstention: ratio(runs.filter((run) => run.abstentionCorrect).length, runs.length),
        answeredWithCitation: ratio(
          answered.filter((run) => run.citations > 0).length,
          answered.length,
        ),
        answered: answered.length,
        abstained: runs.filter((run) => run.status === "abstained").length,
      };

      return [mode, metrics] as const;
    }),
  ) as Record<RetrievalMode, ModeMetrics>;

  const report: EvalReport = {
    corpus: corpusStats,
    questions: results.length,
    answerable: answerable.length,
    unanswerable: results.length - answerable.length,
    modes,
    cases: results.map((result) => ({
      id: result.id,
      question: result.question,
      expected: result.expected,
      lexical: {
        topSection: result.modes.lexical.topSection,
        status: result.modes.lexical.status,
        score: result.modes.lexical.topScore,
      },
      hybrid: {
        topSection: result.modes.hybrid.topSection,
        status: result.modes.hybrid.status,
        score: result.modes.hybrid.topScore,
      },
    })),
  };

  return { report, results };
}
