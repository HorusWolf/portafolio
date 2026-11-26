import Link from "next/link";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/types";
import { site, socials } from "@/content/site";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-line pb-10 pt-16">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="kicker">{site.location[locale]}</p>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
              {dict.footer.tagline}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="link mt-6 inline-block font-mono text-[13px] text-paper"
            >
              {site.email}
            </a>
          </div>

          <div>
            <p className="kicker">{dict.nav.work}</p>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "Sistema de Matrícula", href: `/${locale}/work/matricula` },
                { label: "Cupo", href: `/${locale}/work/cupo` },
                { label: "Radar Nica", href: `/${locale}/work/radar-nica` },
                { label: "Acta", href: `/${locale}/work/acta` },
                { label: dict.cv.title, href: `/${locale}/cv` },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[14px] text-muted transition-colors hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="kicker">{dict.nav.contact}</p>
            <ul className="mt-4 space-y-2.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={social.href.startsWith("http") ? "noreferrer" : undefined}
                    className="group flex items-center justify-between gap-4 text-[14px] text-muted transition-colors hover:text-paper"
                  >
                    {social.label}
                    <span className="font-mono text-[10px] text-faint transition-colors group-hover:text-accent">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
            © {year} {site.fullName}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
            {dict.footer.stack}
          </p>
          <a
            href="#top"
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
          >
            {dict.footer.top} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
