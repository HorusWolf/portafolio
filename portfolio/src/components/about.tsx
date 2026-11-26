import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/types";
import { skills } from "@/content/dictionary";
import { Reveal } from "./reveal";

const skillGroups = [
  { key: "frontend", label: { es: "Frontend", en: "Frontend" } },
  { key: "backend", label: { es: "Backend", en: "Backend" } },
  { key: "data", label: { es: "Datos", en: "Data" } },
  { key: "ai", label: { es: "IA aplicada", en: "Applied AI" } },
  { key: "cloud", label: { es: "Cloud y DevOps", en: "Cloud & DevOps" } },
  { key: "security", label: { es: "Seguridad", en: "Security" } },
] as const;

export function About({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="about" className="scroll-mt-24 border-t border-line bg-ink-2 py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="kicker">{dict.about.kicker}</p>
              <h2 className="h2 mt-4 max-w-[20ch] text-paper">
                {dict.about.title.split(" ").slice(0, -2).join(" ")}{" "}
                <span className="display-serif text-accent">
                  {dict.about.title.split(" ").slice(-2).join(" ")}
                </span>
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-8 space-y-5 text-[15.5px] leading-[1.75] text-muted">
                {dict.about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="mt-10 border-t border-line pt-6">
                <p className="kicker text-faint">{dict.about.stackTitle}</p>
                <dl className="mt-4 space-y-3">
                  {skillGroups.map((group) => (
                    <div
                      key={group.key}
                      className="grid grid-cols-[7rem_1fr] items-baseline gap-3 border-b border-line/60 pb-3 last:border-0 sm:grid-cols-[9rem_1fr]"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                        {group.label[locale]}
                      </dt>
                      <dd className="text-[13px] leading-relaxed text-muted">
                        {skills[group.key].join(" · ")}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="kicker text-faint">{dict.about.principlesTitle}</p>
            </Reveal>
            <ol className="mt-6">
              {dict.about.principles.map((principle, index) => (
                <Reveal as="li" key={principle.title} delay={index * 60}>
                  <div className="group grid gap-2 border-t border-line py-6 sm:grid-cols-[2.5rem_1fr] sm:gap-4">
                    <span className="font-mono text-[10px] text-accent">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-[17px] tracking-tight text-paper">{principle.title}</h3>
                      <p className="mt-1.5 max-w-[48ch] text-[14px] leading-relaxed text-muted">
                        {principle.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={120}>
              <div className="mt-10">
                <p className="kicker text-faint">{dict.about.certsTitle}</p>
                <ul className="mt-5 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
                  {dict.about.certs.map((cert) => (
                    <li key={cert.name} className="bg-ink-2 p-4 transition-colors hover:bg-surface">
                      <p className="text-[13.5px] leading-snug text-paper">{cert.name}</p>
                      <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-accent">
                        {cert.issuer}
                      </p>
                      <p className="mt-2 text-[12px] leading-relaxed text-faint">{cert.detail}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
