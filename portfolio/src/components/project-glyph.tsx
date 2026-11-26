type GlyphProps = {
  variant: "calendar" | "chart" | "doc" | "grid";
  accent: string;
  className?: string;
};

export function ProjectGlyph({ variant, accent, className = "" }: GlyphProps) {
  const common = {
    viewBox: "0 0 420 300",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true as const,
    className: `h-full w-full ${className}`,
  };

  if (variant === "grid") {
    return (
      <svg {...common}>
        <g opacity="0.5">
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4].map((col) => {
              const active = (row === 1 && col === 2) || (row === 2 && col === 4);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={54 + col * 64}
                  y={54 + row * 50}
                  width="52"
                  height="38"
                  rx="3"
                  fill={active ? accent : "none"}
                  fillOpacity={active ? 0.14 : 0}
                  stroke={active ? accent : "rgba(236,233,225,0.22)"}
                  strokeWidth="1"
                />
              );
            }),
          )}
        </g>
        <rect x="118" y="104" width="52" height="38" rx="3" stroke={accent} strokeWidth="1.5" />
        <path d="M131 123h26M144 110v26" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M270 173v22h52"
          stroke={accent}
          strokeWidth="1"
          strokeDasharray="3 4"
          opacity="0.8"
        />
        <circle cx="322" cy="195" r="4" fill={accent} />
        <g stroke="rgba(236,233,225,0.16)" strokeWidth="1">
          <path d="M30 30v-12M30 30h12" />
          <path d="M390 270v12M390 270h-12" />
        </g>
      </svg>
    );
  }

  if (variant === "calendar") {
    const blocks = [
      { x: 128, y: 70, h: 34, w: 52 },
      { x: 128, y: 114, h: 54, w: 52 },
      { x: 128, y: 178, h: 34, w: 52 },
      { x: 194, y: 70, h: 72, w: 52 },
      { x: 194, y: 152, h: 60, w: 52 },
      { x: 260, y: 88, h: 44, w: 52 },
      { x: 260, y: 142, h: 70, w: 52 },
    ];

    return (
      <svg {...common}>
        <g stroke="rgba(236,233,225,0.2)" strokeWidth="1">
          {[70, 110, 150, 190, 230].map((y) => (
            <path key={y} d={`M92 ${y}h246`} strokeDasharray={y === 70 ? undefined : "2 5"} />
          ))}
        </g>
        <g>
          {[70, 110, 150, 190, 230].map((y, index) => (
            <text
              key={y}
              x="74"
              y={y + 3}
              textAnchor="end"
              fontSize="7"
              fontFamily="monospace"
              fill="rgba(236,233,225,0.38)"
            >
              {["09", "10", "11", "12", "13"][index]}
            </text>
          ))}
        </g>
        {blocks.map((block, index) => (
          <rect
            key={index}
            x={block.x}
            y={block.y}
            width={block.w}
            height={block.h}
            rx="2"
            fill="rgba(236,233,225,0.035)"
            stroke="rgba(236,233,225,0.16)"
          />
        ))}
        <g className="transition-transform duration-700 group-hover:-translate-y-1.5">
          <rect
            x="194"
            y="152"
            width="52"
            height="60"
            rx="2"
            fill={accent}
            fillOpacity="0.16"
            stroke={accent}
            strokeWidth="1.5"
          />
          <path
            d="M207 182l6 6 12-13"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        <path d="M338 70v160" stroke="rgba(236,233,225,0.16)" strokeDasharray="2 5" />
        <circle cx="338" cy="70" r="2.5" fill={accent} />
        <circle cx="338" cy="230" r="2.5" fill="rgba(236,233,225,0.3)" />
      </svg>
    );
  }

  if (variant === "chart") {
    const points = [
      [70, 202],
      [112, 186],
      [154, 194],
      [196, 160],
      [238, 168],
      [280, 128],
      [322, 112],
      [364, 78],
    ];
    const line = points.map(([x, y]) => `${x} ${y}`).join(" L ");

    return (
      <svg {...common}>
        <defs>
          <linearGradient id="radar-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="rgba(236,233,225,0.14)" strokeWidth="1">
          {[78, 118, 158, 198, 238].map((y) => (
            <path key={y} d={`M64 ${y}h310`} strokeDasharray="2 6" />
          ))}
        </g>
        <path d={`M70 238 L ${line} L 364 238 Z`} fill="url(#radar-fill)" />
        <path
          d={`M ${line}`}
          stroke={accent}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {points.map(([x, y], index) => (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={index === points.length - 1 ? 4.5 : 2.5}
            fill={index === points.length - 1 ? accent : "#08090a"}
            stroke={accent}
            strokeWidth="1.4"
            className={index === points.length - 1 ? "transition-transform duration-500 group-hover:scale-125" : ""}
            style={{ transformOrigin: `${x}px ${y}px` }}
          />
        ))}
        <path d="M64 238h310" stroke="rgba(236,233,225,0.28)" />
        <g fontFamily="monospace" fontSize="7" fill="rgba(236,233,225,0.38)">
          <text x="70" y="256">2018</text>
          <text x="196" y="256">2022</text>
          <text x="340" y="256">2026</text>
        </g>
        <g className="transition-transform duration-700 group-hover:-translate-y-1">
          <rect x="300" y="58" width="72" height="26" rx="2" fill="#08090a" stroke={accent} strokeWidth="1" />
          <text x="310" y="75" fontFamily="monospace" fontSize="8" fill={accent}>
            +38.4%
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg {...common}>
      <g transform="rotate(-4 170 150)" opacity="0.55">
        <rect x="96" y="46" width="150" height="196" rx="3" fill="#0e0f12" stroke="rgba(236,233,225,0.18)" />
      </g>
      <g className="transition-transform duration-700 group-hover:-translate-y-1">
        <rect x="122" y="34" width="152" height="214" rx="3" fill="#101115" stroke="rgba(236,233,225,0.28)" />
        <g stroke="rgba(236,233,225,0.3)" strokeWidth="1.4" strokeLinecap="round">
          <path d="M142 62h56" />
          <path d="M142 80h104M142 92h96M142 104h108" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M142 140h88M142 152h104M142 164h72" strokeOpacity="0.45" strokeWidth="1" />
          <path d="M142 200h54M142 212h92" strokeOpacity="0.45" strokeWidth="1" />
        </g>
        <rect x="136" y="120" width="124" height="28" rx="2" fill={accent} fillOpacity="0.12" />
        <path d="M140 126v16" stroke={accent} strokeWidth="2" />
        <path
          d="M300 96c0-8-11-10-11-2 0 6 8 8 8 1"
          stroke={accent}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M274 124h-22v52" stroke="rgba(236,233,225,0.25)" strokeDasharray="3 4" />
        <g className="transition-transform duration-700 group-hover:translate-x-1">
          <rect x="286" y="168" width="94" height="30" rx="2" fill="#0b0c0e" stroke={accent} strokeWidth="1" />
          <text x="296" y="186" fontFamily="monospace" fontSize="7" fill={accent}>
            fuente · p. 12
          </text>
        </g>
      </g>
    </svg>
  );
}
