import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Radar Nica — Indicadores de Nicaragua",
    template: "%s · Radar Nica",
  },
  description:
    "Explorador de indicadores de Nicaragua construido sobre datos abiertos del Banco Mundial. Series de 25 años, comparación con siete países de la región y procedencia visible en cada dato.",
  metadataBase: new URL("https://datos.francisco-mejia.dev"),
  openGraph: {
    title: "Radar Nica — Indicadores de Nicaragua",
    description:
      "Diez indicadores, veinticinco años y siete países para comparar. Datos del Banco Mundial convertidos en un dataset versionado.",
    type: "website",
    locale: "es_NI",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
          <div className="shell flex h-14 items-center justify-between gap-4">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase">Radar</span>
              <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-accent">
                Nica
              </span>
              <span className="hidden font-mono text-[9px] tracking-[0.1em] text-faint sm:inline">
                12.13° N · 86.25° O
              </span>
            </Link>

            <nav className="flex items-center gap-3">
              <a
                href="https://data.worldbank.org"
                target="_blank"
                rel="noreferrer"
                className="hidden font-mono text-[10px] uppercase tracking-[0.1em] text-muted hover:text-ink sm:inline"
              >
                Fuente ↗
              </a>
              <a
                href="https://francisco-mejia.dev"
                className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted hover:text-ink"
              >
                Por Francisco Mejía
              </a>
            </nav>
          </div>
        </header>

        {children}

        <footer className="mt-16 border-t border-line">
          <div className="shell grid gap-8 py-10 md:grid-cols-[1.2fr_1fr_1fr]">
            <div>
              <p className="eyebrow">Radar Nica</p>
              <p className="mt-2 max-w-[42ch] text-[13px] leading-relaxed text-muted">
                Un ejercicio de datos abiertos: del JSON del Banco Mundial a un archivo que se
                puede revisar en un pull request.
              </p>
            </div>

            <div>
              <p className="eyebrow">Procedencia</p>
              <ul className="mt-2 space-y-1 font-mono text-[11px] text-muted">
                <li>Banco Mundial · CC BY 4.0</li>
                <li>10 indicadores · 8 países</li>
                <li>2000–2024</li>
              </ul>
            </div>

            <div>
              <p className="eyebrow">Reproducible</p>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
                node etl/pipeline.mjs
              </p>
              <a
                href="https://data.worldbank.org"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block font-mono text-[10px] uppercase tracking-[0.1em] text-accent hover:underline"
              >
                Metodología de la fuente ↗
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
