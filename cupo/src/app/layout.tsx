import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Cupo — Reservas sin dobles agendas",
    template: "%s · Cupo",
  },
  description:
    "SaaS multi-tenant de reservas para negocios de servicios. Agenda, personal, servicios y disponibilidad real, con PostgreSQL como fuente de verdad.",
  metadataBase: new URL("https://cupo.francisco-mejia.dev"),
  openGraph: {
    title: "Cupo — Reservas sin dobles agendas",
    description:
      "Agenda, personal, servicios y disponibilidad calculada. Un negocio por base de datos, no una base de datos por negocio.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
