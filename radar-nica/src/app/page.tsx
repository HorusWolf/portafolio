import Link from "next/link";
import { LineChart } from "@/components/line-chart";
import {
  countries,
  countryByIso3,
  focusCountry,
  indicatorBySlug,
  indicators,
  manifest,
  seriesFor,
  windowedSeries,
} from "@/lib/dataset";
import {
  changeOverTime,
  extent,
  formatNumber,
  formatValue,
  latestPoint,
  lineSegments,
  type Point,
  type Unit,
} from "@/lib/series";

type SearchParams = Promise<{ i?: string; p?: string; r?: string }>;

const RANGES = [
  { value: "25", label: "25 años" },
  { value: "10", label: "Últimos 10" },
] as const;

const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

function longDate(iso: string): string {
  const date = new Date(iso);
  return `${date.getUTCDate()} de ${MONTHS[date.getUTCMonth()]} de ${date.getUTCFullYear()}`;
}

function deltaSuffix(unit: Unit): string {
  if (unit === "percent") return "pp";
  if (unit === "usd") return "USD";
  if (unit === "people") return "personas";
  return "años";
}

function Sparkline({ points, color }: { points: Point[]; color: string }) {
  const values = points.flatMap((point) => (point.value === null ? [] : [point.value]));
  if (values.length < 2) return null;

  const [min, max] = extent(values);
  const span = max - min || 1;
  const width = 64;
  const height = 16;

  const x = (year: number) => ((year - points[0].year) / Math.max(1, points.length - 1)) * width;
  const y = (value: number) => height - ((value - min) / span) * height;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      aria-hidden="true"
      className="shrink-0"
    >
      {lineSegments(points, x, y).map((path, index) => (
        <path key={index} d={path} fill="none" stroke={color} strokeWidth="1.4" />
      ))}
    </svg>
  );
}

export default async function Home({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const indicator = indicatorBySlug(params.i);
  const compare = countryByIso3(params.p);
  const range = params.r === "10" ? 10 : 25;

  const lastYear = manifest.years[1];
  const firstYear = lastYear - range + 1;

  const nicaragua = windowedSeries(indicator.slug, focusCountry.iso3, firstYear, lastYear);
  const comparison = windowedSeries(indicator.slug, compare.iso3, firstYear, lastYear);

  const observed = nicaragua.filter(
    (point): point is { year: number; value: number } => point.value !== null,
  );
  const latest = latestPoint(nicaragua);
  const change = changeOverTime(nicaragua);

  const highest =
    observed.length > 0
      ? observed.reduce((best, point) => (point.value > best.value ? point : best))
      : null;
  const lowest =
    observed.length > 0
      ? observed.reduce((best, point) => (point.value < best.value ? point : best))
      : null;

  const href = (next: { i?: string; p?: string; r?: string }) => {
    const query = new URLSearchParams({
      i: next.i ?? indicator.slug,
      p: next.p ?? compare.iso3,
      r: next.r ?? String(range),
    });
    return `/?${query.toString()}`;
  };

  const stats = [
    {
      label: "Último dato",
      value: latest && latest.year >= firstYear ? formatValue(latest.value, indicator.unit, indicator.decimals) : "—",
      detail: latest ? String(latest.year) : "sin dato",
    },
    {
      label: "Máximo del periodo",
      value: highest ? formatValue(highest.value, indicator.unit, indicator.decimals) : "—",
      detail: highest ? String(highest.year) : "sin dato",
    },
    {
      label: "Mínimo del periodo",
      value: lowest ? formatValue(lowest.value, indicator.unit, indicator.decimals) : "—",
      detail: lowest ? String(lowest.year) : "sin dato",
    },
    {
      label: "Cambio en el periodo",
      value: change
        ? `${change.absolute > 0 ? "+" : ""}${formatNumber(change.absolute, indicator.decimals)} ${deltaSuffix(indicator.unit)}`
        : "—",
      detail: change ? `${change.from.year} → ${change.to.year}` : "sin datos suficientes",
    },
  ];

  return (
    <main>
      <section className="shell pt-12 pb-8 md:pt-16">
        <p className="eyebrow">Observatorio de datos · Nicaragua</p>
        <h1 className="mt-4 max-w-[20ch] text-[clamp(2.4rem,5.6vw,4.2rem)] leading-[0.98] tracking-[-0.045em]">
          Nicaragua, en <span className="serif-accent">25 años</span> de datos.
        </h1>
        <div className="mt-5 grid gap-6 md:grid-cols-[1.25fr_1fr] md:items-end">
          <p className="max-w-[54ch] text-[15.5px] leading-relaxed text-muted">
            Diez indicadores del Banco Mundial, un dataset versionado en Git y gráficas SVG
            escritas a mano. Elige un indicador, compara con otro país y comparte el enlace:
            todo el estado vive en la URL.
          </p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-4 md:border-0 md:pt-0">
            {[
              [String(manifest.indicators.length), "indicadores"],
              [String(manifest.countries.length), "países"],
              ["25", "años por serie"],
              [formatNumber(manifest.rows), "observaciones"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-mono text-[15px] tabular-nums">{value}</dd>
                <dd className="eyebrow mt-0.5">{label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell grid gap-6 pb-10 lg:grid-cols-[19rem_1fr] lg:items-start">
        <aside className="order-2 space-y-6 lg:order-none lg:sticky lg:top-20 lg:col-start-1 lg:row-start-1">
          <div className="panel p-3">
            <p className="eyebrow px-2 pb-2 pt-1">Indicadores</p>
            <ul className="space-y-0.5">
              {indicators.map((item) => {
                const points = seriesFor(item.slug, focusCountry.iso3);
                const value = latestPoint(points);
                const active = item.slug === indicator.slug;

                return (
                  <li key={item.slug}>
                    <Link
                      href={href({ i: item.slug })}
                      scroll={false}
                      aria-current={active ? "true" : undefined}
                      className="indicator-link flex items-center gap-3"
                    >
                      <span className="min-w-0 flex-1">
                        <span
                          className={`block truncate text-[12.5px] ${active ? "font-medium text-ink" : "text-muted"}`}
                        >
                          {item.short}
                        </span>
                        <span className="mt-0.5 block font-mono text-[10px] tabular-nums text-faint">
                          {value
                            ? `${formatValue(value.value, item.unit, item.decimals)} · ${value.year}`
                            : "sin dato"}
                        </span>
                      </span>
                      <Sparkline
                        points={points}
                        color={active ? "#a8490e" : "#b9b2a0"}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Comparar con</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {countries
                .filter((country) => !country.focus)
                .map((country) => (
                  <Link
                    key={country.iso3}
                    href={href({ p: country.iso3 })}
                    scroll={false}
                    aria-current={country.iso3 === compare.iso3 ? "true" : undefined}
                    className="chip"
                  >
                    {country.name}
                  </Link>
                ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Periodo</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {RANGES.map((option) => (
                <Link
                  key={option.value}
                  href={href({ r: option.value })}
                  scroll={false}
                  aria-current={String(range) === option.value ? "true" : undefined}
                  className="chip"
                >
                  {option.label}
                </Link>
              ))}
            </div>
          </div>
        </aside>

        <div className="order-1 space-y-6 lg:order-none lg:col-start-2 lg:row-start-1">
          <article className="panel overflow-hidden">
            <header className="flex flex-wrap items-start justify-between gap-4 border-b border-line px-5 py-4">
              <div>
                <h2 className="text-[1.35rem] leading-tight tracking-[-0.025em]">
                  {indicator.name}
                </h2>
                <p className="mt-1 max-w-[62ch] text-[12.5px] leading-relaxed text-muted">
                  {indicator.note}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-faint">
                  Nicaragua
                </p>
                <p className="mt-0.5 font-mono text-[13px] tabular-nums">
                  {indicator.code}
                </p>
              </div>
            </header>

            <div className="px-4 py-5 sm:px-5">
              <LineChart
                series={[
                  {
                    name: "Nicaragua",
                    points: nicaragua,
                    color: "#a8490e",
                  },
                  {
                    name: compare.name,
                    points: comparison,
                    color: "#2f6b63",
                    dashed: true,
                  },
                ]}
                unit={indicator.unit}
                decimals={indicator.decimals}
                caption={`${firstYear}–${lastYear}`}
              />
            </div>

            <dl className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-paper px-4 py-3.5">
                  <dt className="eyebrow leading-tight">{stat.label}</dt>
                  <dd className="mt-1.5 font-mono text-[15px] tabular-nums leading-none">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 font-mono text-[10px] text-faint">{stat.detail}</dd>
                </div>
              ))}
            </dl>
          </article>

          <details className="panel group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-3.5 text-[12.5px] text-muted">
              <span>
                Tabla de datos · {indicator.short}, {firstYear}–{lastYear}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint group-open:hidden">
                Abrir +
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-faint group-open:inline">
                Cerrar −
              </span>
            </summary>

            <div className="max-h-[26rem] overflow-auto border-t border-line px-2 py-2">
              <table className="data-table">
                <thead>
                  <tr>
                    <th scope="col">Año</th>
                    <th scope="col">{focusCountry.name}</th>
                    <th scope="col">{compare.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {nicaragua.map((point, index) => {
                    const other = comparison[index];
                    return (
                      <tr key={point.year}>
                        <th scope="row" className="font-normal text-muted">
                          {point.year}
                        </th>
                        <td>
                          {point.value === null
                            ? "—"
                            : formatValue(point.value, indicator.unit, indicator.decimals)}
                        </td>
                        <td className="text-muted">
                          {other?.value === null || other === undefined
                            ? "—"
                            : formatValue(other.value, indicator.unit, indicator.decimals)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </details>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                title: "Un pipeline, no un dashboard",
                body: "etl/pipeline.mjs consulta la API, valida la forma de cada serie y escribe un CSV ordenado. Si el dato no cuadra, el proceso falla en lugar de graficar basura.",
              },
              {
                title: "Procedencia visible",
                body: `Fuente: ${manifest.source}, licencia ${manifest.license}. Extracción del ${longDate(manifest.fetchedAt)}. Cada gráfica muestra su rango de años y su unidad.`,
              },
              {
                title: "Límites del dato",
                body: "Los valores son estimaciones del Banco Mundial y algunas series se modelan (el desempleo, por ejemplo). El último año puede ser preliminar.",
              },
            ].map((item) => (
              <section key={item.title}>
                <h3 className="text-[12.5px] font-medium">{item.title}</h3>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">{item.body}</p>
              </section>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="font-mono text-[10px] leading-relaxed text-faint">
              {formatNumber(manifest.rows)} filas · sha256 {manifest.sha256.slice(0, 12)}…
            </p>
            <a
              href="/data/indicadores.csv"
              download
              className="font-mono text-[10px] uppercase tracking-[0.1em] text-accent hover:underline"
            >
              Descargar el CSV ↓
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
