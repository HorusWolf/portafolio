import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };

async function loadSerif() {
  const path = join(
    process.cwd(),
    "node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff",
  );
  return readFile(path);
}

export async function renderOg({
  kicker,
  title,
  meta,
  accent = "#c8ff4d",
}: {
  kicker: string;
  title: string;
  meta: string;
  accent?: string;
}) {
  const serif = await loadSerif();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08090a",
          color: "#ece9e1",
          padding: "58px 64px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -160,
            right: -120,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: `radial-gradient(circle, ${accent}22 0%, transparent 65%)`,
            display: "flex",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 38,
                height: 38,
                border: `1px solid ${accent}`,
                color: accent,
                fontSize: 15,
                letterSpacing: 2,
              }}
            >
              FM
            </div>
            <div style={{ display: "flex", fontSize: 18, letterSpacing: 1 }}>Francisco Mejía</div>
          </div>
          <div style={{ display: "flex", fontSize: 15, color: "#8c8a82", letterSpacing: 3 }}>
            JOSUMEJIA.ME
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 940 }}>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: accent,
              marginBottom: 22,
            }}
          >
            {kicker}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 74, lineHeight: 1.02, letterSpacing: -2.5 }}>
            {title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(236,233,225,0.18)",
            paddingTop: 22,
            fontSize: 19,
            color: "#9b988f",
          }}
        >
          <div style={{ display: "flex" }}>{meta}</div>
          <div style={{ display: "flex", color: "#6b6961", fontFamily: "serif", fontStyle: "italic", fontSize: 24 }}>
            Software que resuelve problemas reales.
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [{ name: "Instrument Serif", data: serif, style: "italic", weight: 400 }],
    },
  );
}
