# Acta

Asistente de documentos que responde con la cita exacta y se abstiene cuando no hay evidencia.

Cinco documentos de ejemplo, recuperación BM25 con un segundo modo vectorial medido, cero
claves de API y un arnés de evaluación que corre en las pruebas.

![Acta](docs/home.png)

## Demo

- Sitio: `ia.francisco-mejia.dev`
- Reporte de evaluación: [`eval/report.json`](eval/report.json)
- Corpus: [`src/content/documents.ts`](src/content/documents.ts)

## El problema

Un asistente sin recuperación responde sobre documentos que nunca leyó. El fallo no es de
redacción: es de contexto. Si el pasaje recuperado es incorrecto, la respuesta será incorrecta
y convincente.

Acta separa el problema en dos pasos y hace visible cada uno:

1. **Recuperar** el fragmento que contiene la respuesta.
2. **Responder** únicamente con ese fragmento, citándolo.

Si el paso 1 no encuentra nada por encima del umbral, el paso 2 no ocurre. Un «no lo sé» es una
función del producto, no un error.

## Arquitectura

```
src/
  content/documents.ts   5 documentos · 20 secciones · contenido de demostración
  lib/text.ts            Normalización, stopwords, stems, oraciones
  lib/chunk.ts           Chunking por sección, con solapamiento
  lib/bm25.ts            Índice léxico (idf, saturación, longitud)
  lib/embed.ts           Vectores deterministas de n-gramas de caracteres
  lib/vector.ts          Similitud coseno exacta sobre los fragmentos
  lib/retrieval.ts       Fusión RRF, umbral de abstención, citas
  lib/eval.ts            17 preguntas con respuesta conocida
  app/page.tsx           Interfaz server-rendered, estado en la URL
tests/
  retrieval.test.ts      20 pruebas de texto, chunking, BM25 y contrato
  eval.test.ts           5 pruebas de regresión sobre la evaluación
eval/report.json         Reporte que consume el sitio
```

### Del documento a la cita

```
documento
  └─ sección            el chunk nunca cruza una sección
      └─ oración        una oración nunca se parte
          └─ chunk      ~70 palabras, 1 oración de solapamiento
              ├─ tokens normalizados (sin tildes, stems simples)
              ├─ vector de 1.024 dimensiones
              └─ referencia: documento + sección + texto original
```

La referencia es lo que permite citar. Sin ella, el sistema podría responder bien y aun así no
poder mostrar de dónde salió la respuesta.

### Dos modos de recuperación

| Modo | Señal | Ranking |
| --- | --- | --- |
| Léxico (predeterminado) | BM25 sobre términos normalizados | Score BM25 |
| Híbrido | BM25 + similitud vectorial | Reciprocal rank fusion |

Los vectores no son un modelo neuronal y el sitio no lo insinúa: cada token aporta una
característica hasheada y sus n-gramas de caracteres, normalizadas a norma 1. Eso tolera
variantes de escritura («viatico» / «viáticos»), no sinónimos lejanos. Se calculan en memoria, sin
red y con el mismo resultado en cualquier máquina.

## Evaluación

```bash
npm test        # 25 pruebas
npm run eval    # solo el conjunto de evaluación
npm run typecheck
```

Diecisiete preguntas escritas a mano: catorce con sección esperada y tres fuera del corpus. El
mismo `ask()` que responde en el sitio es el que se evalúa. Las métricas actuales:

| Métrica | Léxico | Híbrido |
| --- | --- | --- |
| Sección esperada en el top 3 | 100% | 100% |
| Sección esperada como primera cita | 100% | 93% |
| Abstención correcta (17 preguntas) | 100% | 100% |
| Respuestas emitidas con cita | 100% | 100% |

El modo híbrido **no** mejora la recuperación en este corpus y pierde una cita, así que el
predeterminado es BM25. El segundo modo se queda en el código y en la tabla porque una idea que
no supera a la simple se descarta con datos, no con opiniones. Los números se regeneran en cada
`npm test`; no están escritos a mano en el README del sitio.

El conjunto es pequeño y no es un benchmark: es un contrato de regresión para este proyecto y
para este corpus.

![Evaluación](docs/evaluation.png)

### Abstención

```ts
const confident = gate.score >= MIN_SCORE && coverage >= MIN_COVERAGE;
```

- `MIN_SCORE = 3`: score BM25 mínimo del mejor fragmento.
- `MIN_COVERAGE = 0.34`: proporción mínima de términos de la pregunta presentes en ese fragmento.

La compuerta siempre lee la señal léxica, incluso en modo híbrido. La similitud vectorial sube
con cualquier palabra compartida; dejar que decida sola haría que el asistente respondiera
preguntas que el corpus no cubre.

![Abstención](docs/abstention.png)

## Ejecutar en local

```bash
npm install
npm run dev        # http://localhost:3000
```

Sin `.env`, sin base de datos, sin claves. El reporte de evaluación se genera al correr las
pruebas y el build lo importa: si `eval/report.json` no existe, ejecuta `npm test` primero.

## Desplegar (Vercel, capa gratuita)

```bash
npx vercel --prod
```

Sin variables de entorno. Todo el corpus y el reporte viven en el bundle.

Subdominio sugerido: `ia.francisco-mejia.dev` (CNAME a `cname.vercel-dns.com`).

## Decisiones y límites

- **BM25 implementado a mano.** El corpus son 22 fragmentos; una fórmula pública y visible vale
  más que una dependencia que nadie audita.
- **Sin LLM generativo.** La respuesta es extractiva: la oración que mejor coincide con la
  pregunta. Se pierde fluidez y se gana verificabilidad. Añadir un modelo obligaría a medir la
  fidelidad de cada frase, y eso no está hecho.
- **Vectores deterministas, no semánticos.** Se midieron y no mejoraron el resultado en este
  corpus. Están documentados como lo que son.
- **Los umbrales se ajustaron contra el conjunto de evaluación.** Es sobreajuste consciente y
  declarado: la alternativa era un umbral inventado.
- **Contenido ficticio.** Políticas internas de una empresa de ejemplo. No es asesoría legal.

## Stack

Next.js 16 (App Router, render en servidor) · React 19 · TypeScript · Tailwind CSS 4 ·
Vitest · BM25 · RRF

---

Construido por [Francisco Mejía](https://francisco-mejia.dev).
