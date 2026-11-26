import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Acta — Respuestas con cita",
    template: "%s · Acta",
  },
  description:
    "Asistente de documentos que responde solo con evidencia: recuperación BM25, citas al fragmento exacto, abstención medida y un arnés de evaluación reproducible. Sin claves de API.",
  metadataBase: new URL("https://ia.francisco-mejia.dev"),
  openGraph: {
    title: "Acta — Respuestas con cita",
    description:
      "RAG sin humo: si el pasaje no está en los documentos, Acta se abstiene. Métricas medidas, no prometidas.",
    type: "website",
    locale: "es_NI",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <header className="border-b border-line">
          <div className="shell flex h-14 items-center justify-between gap-4">
            <Link href="/" className="flex items-baseline gap-2.5">
              <span className="text-[15px] font-medium tracking-tight">Acta</span>
              <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-faint sm:inline">
                respuestas con cita
              </span>
            </Link>

            <nav className="flex items-center gap-3 sm:gap-4">
              <a
                href="#evaluacion"
                className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted hover:text-accent"
              >
                Evaluación
              </a>
              <a
                href="https://francisco-mejia.dev"
                className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.1em] text-muted hover:text-accent"
              >
                Francisco Mejía
              </a>
            </nav>
          </div>
        </header>

        {children}

        <footer className="mt-20 border-t border-line">
          <div className="shell grid gap-8 py-10 md:grid-cols-[1.3fr_1fr_1fr]">
            <div>
              <p className="eyebrow">Acta</p>
              <p className="mt-2 max-w-[44ch] text-[13px] leading-relaxed text-muted">
                Un asistente que prefiere decir «no lo sé» antes que inventar. Documentos de
                ejemplo, código abierto y métricas que cualquiera puede reproducir.
              </p>
            </div>

            <div>
              <p className="eyebrow">Método</p>
              <ul className="mt-2 space-y-1 font-mono text-[11px] text-muted">
                <li>BM25 sobre fragmentos</li>
                <li>Citas al fragmento exacto</li>
                <li>Abstención con umbral</li>
              </ul>
            </div>

            <div>
              <p className="eyebrow">Reproducir</p>
              <p className="mt-2 font-mono text-[11px] leading-relaxed text-muted">
                npm test
                <br />
                npm run eval
              </p>
            </div>
          </div>

          <div className="shell flex flex-wrap items-center justify-between gap-2 border-t border-line py-4">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
              Sin claves de API · sin base de datos · contenido de demostración
            </p>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-faint">
              Next.js · TypeScript · BM25
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
