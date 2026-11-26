import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/types";
import { Reveal } from "./reveal";

export function Experience({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="experience" className="scroll-mt-24 border-t border-line py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
          <Reveal>
            <p className="kicker">{dict.experience.kicker}</p>
            <h2 className="h2 mt-4 max-w-[14ch]">{dict.experience.title}</h2>
          </Reveal>

          <div>
            <ol>
              {dict.experience.roles.map((role, index) => (
                <Reveal as="li" key={role.company} delay={index * 50}>
                  <article className="grid gap-4 border-t border-line py-8 md:grid-cols-[10rem_1fr] md:gap-8">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                        {role.period}
                      </p>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
                        {role.company}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-[19px] tracking-tight text-paper">{role.role}</h3>
                      <p className="mt-2 max-w-[52ch] text-[14px] leading-relaxed text-muted">
                        {role.summary}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {role.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3 text-[13.5px] leading-relaxed text-muted">
                            <span className="mt-[0.55em] h-px w-3 shrink-0 bg-line-strong" aria-hidden="true" />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ol>

            <Reveal>
              <div className="mt-8 grid gap-4 border-t border-line pt-8 md:grid-cols-[10rem_1fr] md:gap-8">
                <p className="kicker text-faint">{dict.experience.educationTitle}</p>
                <div>
                  <h3 className="text-[17px] tracking-tight text-paper">
                    {dict.experience.education.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-muted">
                    {dict.experience.education.place}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                    {dict.experience.education.period}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
