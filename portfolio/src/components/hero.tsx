import Link from "next/link";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/types";
import { site } from "@/content/site";
import { Reveal } from "./reveal";
import { LocalClock } from "./local-clock";

export function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full opacity-[0.13] blur-[100px]"
        style={{ background: "radial-gradient(circle, #c8ff4d 0%, transparent 65%)" }}
        aria-hidden="true"
      />

      <div className="shell relative">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="flex items-center gap-2 border border-line px-2.5 py-1">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-accent"
                    style={{ animation: "pulse-dot 2.6s ease-in-out infinite" }}
                  />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {dict.hero.availability}
                  </span>
                </span>
                <span className="kicker">{dict.hero.kicker}</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="display mt-7 md:mt-9">
                <span className="block">{dict.hero.headlineTop}</span>
                <span className="display-serif block pb-[0.06em] text-accent">
                  {dict.hero.headlineAccent}
                </span>
                <span className="block">{dict.hero.headlineBottom}</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="body-lg mt-7 max-w-[46ch]">{dict.hero.intro}</p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href={`/${locale}/#work`} className="btn btn-primary">
                  {dict.hero.primaryCta}
                  <span aria-hidden="true">↓</span>
                </Link>
                <Link href={`/${locale}/#contact`} className="btn btn-ghost">
                  {dict.hero.secondaryCta}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={300}>
              <dl className="mt-14 grid max-w-xl grid-cols-1 gap-y-6 border-t border-line pt-7 sm:grid-cols-3 sm:gap-x-6">
                {dict.hero.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd>
                      <span className="block text-3xl tracking-tight text-paper md:text-[2.1rem]">
                        {stat.value}
                      </span>
                      <span className="mt-1 block max-w-[18ch] font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-faint">
                        {stat.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={260} className="lg:pt-2">
            <aside className="relative border border-line bg-ink-2/70 p-5 backdrop-blur-sm">
              <span className="absolute -left-px -top-px h-2 w-2 border-l border-t border-accent" aria-hidden="true" />
              <span className="absolute -right-px -top-px h-2 w-2 border-r border-t border-accent" aria-hidden="true" />
              <span className="absolute -bottom-px -left-px h-2 w-2 border-b border-l border-accent" aria-hidden="true" />
              <span className="absolute -bottom-px -right-px h-2 w-2 border-b border-r border-accent" aria-hidden="true" />

              <p className="kicker text-accent">{locale === "es" ? "Ficha rápida" : "Quick facts"}</p>

              <div className="mt-5 space-y-3 border-b border-line pb-5 font-mono text-[11px] text-muted">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-faint">role</span>
                  <span className="text-right text-paper">{site.role[locale]}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-faint">base</span>
                  <span className="text-right text-paper">{site.location[locale]}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-faint">coords</span>
                  <span className="tabular-nums">12.1364, −86.2514</span>
                </div>
                <LocalClock label={locale === "es" ? "hora local" : "local time"} />
              </div>

              <div className="mt-5">
                <p className="kicker text-faint">{locale === "es" ? "Enfoque" : "Focus"}</p>
                <ul className="mt-3 space-y-2 font-mono text-[11px] text-muted">
                  {["Full-stack · TypeScript", "Datos · PostgreSQL", "IA aplicada · RAG"].map((item, index) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-muted transition-colors hover:text-accent"
                >
                  {site.email}
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">↗</span>
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
