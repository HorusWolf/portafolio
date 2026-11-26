"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/types";
import { localizePath, otherLocale } from "@/content/i18n";
import { socials } from "@/content/site";

type HeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const base = `/${locale}/`;
  const items = [
    { label: dict.nav.work, href: `${base}#work`, n: "01" },
    { label: dict.nav.about, href: `${base}#about`, n: "02" },
    { label: dict.nav.experience, href: `${base}#experience`, n: "03" },
    { label: dict.nav.contact, href: `${base}#contact`, n: "04" },
  ];

  return (
    <>
      <header
        className={`no-print fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          scrolled || open
            ? "border-line bg-ink/85 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[68px] items-center justify-between gap-4">
          <Link
            href={`/${locale}`}
            className="group flex items-center gap-3"
            aria-label={`${dict.meta.title} — inicio`}
          >
            <span className="border border-line-strong px-1.5 py-1 font-mono text-[10px] tracking-[0.12em] text-accent transition-colors group-hover:border-accent">
              FM
            </span>
            <span className="text-sm tracking-tight text-paper">Francisco Mejía</span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-faint sm:inline">
              / {locale === "es" ? "Portafolio" : "Portfolio"}
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-baseline gap-1.5 text-[13px] text-muted transition-colors hover:text-paper"
              >
                <span className="font-mono text-[9px] text-faint transition-colors group-hover:text-accent">
                  {item.n}
                </span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={localizePath(pathname || "/", otherLocale(locale))}
              hrefLang={otherLocale(locale)}
              className="px-2 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
              aria-label={dict.nav.language}
            >
              {dict.nav.languageShort}
            </Link>
            <Link href={`/${locale}/cv`} className="hidden px-2 py-1 text-[13px] text-muted transition-colors hover:text-paper md:block">
              {dict.nav.cv}
            </Link>
            <Link href={`${base}#contact`} className="btn btn-primary hidden sm:inline-flex">
              {dict.hero.secondaryCta}
              <span aria-hidden="true">↗</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center border border-line text-paper lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? dict.nav.close : dict.nav.menu}
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-px w-4 bg-current transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 flex flex-col bg-ink transition-[opacity,visibility] duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        aria-hidden={!open}
      >
        <div className="shell flex flex-1 flex-col justify-center pt-20">
          <nav aria-label="Móvil" className="flex flex-col">
            {items.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-4 border-b border-line py-5"
                style={{ transitionDelay: `${index * 40}ms` }}
                tabIndex={open ? 0 : -1}
              >
                <span className="font-mono text-[10px] text-accent">{item.n}</span>
                <span className="text-[clamp(2rem,9vw,3rem)] leading-none tracking-[-0.04em] text-paper">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href={`/${locale}/cv`}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-accent"
              tabIndex={open ? 0 : -1}
            >
              {dict.nav.cv} ↗
            </Link>
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:text-accent"
                tabIndex={open ? 0 : -1}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              >
                {social.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
