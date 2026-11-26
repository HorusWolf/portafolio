import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "../globals.css";
import { isLocale, locales } from "@/content/i18n";
import { getDictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role.es}`,
    template: "%s",
  },
  description: site.bio.es,
  applicationName: `${site.name} — Portfolio`,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  keywords: [
    "Francisco Mejía",
    "desarrollador full stack",
    "ingeniero en computación",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Nicaragua",
  ],
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#08090a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();

  const dict = getDictionary(raw);

  return (
    <html lang={raw} className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="grain min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border focus:border-accent focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-paper"
        >
          {dict.nav.skip}
        </a>
        <Header locale={raw} dict={dict} />
        <main id="main">{children}</main>
        <Footer locale={raw} dict={dict} />
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  );
}
