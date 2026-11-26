import {
  domainFor,
  extent,
  formatTick,
  lineSegments,
  niceTicks,
  round,
  type Point,
  type Unit,
} from "@/lib/series";

const WIDTH = 760;
const HEIGHT = 340;
const MARGIN = { top: 18, right: 22, bottom: 34, left: 52 };

type ChartSeries = {
  name: string;
  points: Point[];
  color: string;
  dashed?: boolean;
};

export function LineChart({
  series,
  unit,
  decimals,
  caption,
}: {
  series: ChartSeries[];
  unit: Unit;
  decimals: number;
  caption: string;
}) {
  const years = series.flatMap((item) => item.points.map((point) => point.year));
  const firstYear = Math.min(...years);
  const lastYear = Math.max(...years);
  const span = Math.max(1, lastYear - firstYear);

  const values = series.flatMap((item) =>
    item.points.flatMap((point) => (point.value === null ? [] : [point.value])),
  );

  const [domainMin, domainMax] = domainFor(values, unit);
  const ticks = niceTicks(domainMin, domainMax, 4);

  const plotWidth = WIDTH - MARGIN.left - MARGIN.right;
  const plotHeight = HEIGHT - MARGIN.top - MARGIN.bottom;

  const x = (year: number) =>
    MARGIN.left + ((year - firstYear) / span) * plotWidth;
  const y = (value: number) =>
    MARGIN.top + plotHeight - ((value - domainMin) / (domainMax - domainMin)) * plotHeight;

  const xStep = span > 18 ? 5 : span > 10 ? 4 : span > 5 ? 2 : 1;
  const xTicks: number[] = [];
  for (let year = firstYear; year <= lastYear; year += xStep) xTicks.push(year);

  const lastTick = xTicks[xTicks.length - 1];
  if (lastTick !== lastYear && lastYear - lastTick >= xStep * 0.6) xTicks.push(lastYear);

  const [minValue, maxValue] = extent(values);

  return (
    <figure className="min-w-0">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-auto w-full"
        role="img"
        aria-label={`${caption}. Mínimo ${formatTick(minValue, unit, decimals)}, máximo ${formatTick(maxValue, unit, decimals)}.`}
      >
        <rect
          x={MARGIN.left}
          y={MARGIN.top}
          width={plotWidth}
          height={plotHeight}
          fill="transparent"
          stroke="none"
        />

        {ticks.map((tick) => (
          <g key={`y-${tick}`}>
            <line
              x1={MARGIN.left}
              x2={MARGIN.left + plotWidth}
              y1={round(y(tick))}
              y2={round(y(tick))}
              stroke="#e0dac9"
              strokeWidth="1"
              strokeDasharray={tick === 0 ? undefined : "2 4"}
            />
            <text
              x={MARGIN.left - 10}
              y={round(y(tick)) + 3}
              textAnchor="end"
              fontSize="9.5"
              fontFamily="var(--font-geist-mono), monospace"
              fill="#8f8a7b"
            >
              {formatTick(tick, unit, decimals)}
            </text>
          </g>
        ))}

        {xTicks.map((year) => (
          <text
            key={`x-${year}`}
            x={round(x(year))}
            y={HEIGHT - MARGIN.bottom + 16}
            textAnchor={year === firstYear ? "start" : year === lastYear ? "end" : "middle"}
            fontSize="9.5"
            fontFamily="var(--font-geist-mono), monospace"
            fill="#8f8a7b"
          >
            {year}
          </text>
        ))}

        {series.map((item) => (
          <g key={item.name}>
            <title>{item.name}</title>
            {lineSegments(item.points, x, y).map((path, index) => (
              <path
                key={index}
                d={path}
                fill="none"
                stroke={item.color}
                strokeWidth={item.dashed ? 1.75 : 2.5}
                strokeDasharray={item.dashed ? "5 4" : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="draw"
                style={{ animationDelay: item.dashed ? "160ms" : "0ms" }}
              />
            ))}

            {item.points.map((point) =>
              point.value === null ? null : (
                <circle
                  key={`${item.name}-${point.year}`}
                  cx={round(x(point.year))}
                  cy={round(y(point.value))}
                  r={point.year === lastYear ? 3.2 : 1.6}
                  fill="#fffdf8"
                  stroke={item.color}
                  strokeWidth={point.year === lastYear ? 2 : 1.2}
                >
                  <title>{`${item.name} ${point.year}: ${formatTick(point.value, unit, decimals)}`}</title>
                </circle>
              ),
            )}
          </g>
        ))}
      </svg>

      <figcaption className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
        {series.map((item) => (
          <span key={item.name} className="flex items-center gap-2 text-[12px] text-muted">
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-6"
              style={{
                background: item.dashed
                  ? `repeating-linear-gradient(to right, ${item.color} 0 4px, transparent 4px 7px)`
                  : item.color,
              }}
            />
            {item.name}
          </span>
        ))}
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-faint">
          {caption}
        </span>
      </figcaption>
    </figure>
  );
}
