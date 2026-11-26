import Link from "next/link";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/content/types";
import { projects } from "@/content/projects";
import { Reveal } from "./reveal";
import { ProjectGlyph } from "./project-glyph";
import { StatusBadge } from "./status-badge";

export function WorkList({
  locale,
  dict,
  limit,
  showHeader = true,
}: {
  locale: Locale;
  dict: Dictionary;
  limit?: number;
  showHeader?: boolean;
}) {
  const list = limit ? projects.slice(0, limit) : projects;

  return (
    <section id="work" className="scroll-mt-24 border-t border-line py-20 md:py-28">
      <div className="shell">
        {showHeader && (
          <div className="grid items-end gap-8 md:grid-cols-[1.05fr_1fr]">
            <Reveal>
              <p className="kicker">{dict.work.kicker}</p>
              <h2 className="h2 mt-4 max-w-[18ch]">{dict.work.title}</h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="body-lg max-w-[46ch] md:pb-2">{dict.work.intro}</p>
            </Reveal>
          </div>
        )}

        <ol className={showHeader ? "mt-14" : "border-t border-line"}>
          {list.map((project, index) => (
            <Reveal as="li" key={project.slug} delay={index * 40}>
              <Link
                href={`/${locale}/work/${project.slug}`}
                className="group relative block"
                aria-label={`${project.title} — ${dict.work.read}`}
              >
                <span
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  aria-hidden="true"
                />
                <div className="grid gap-6 border-b border-line py-8 transition-colors duration-500 md:grid-cols-[3.5rem_1fr_11rem] md:items-start md:gap-8 md:py-10">
                  <span className="font-mono text-[11px] text-faint md:pt-1.5">
                    {project.index}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <h3 className="text-[1.45rem] leading-tight tracking-[-0.025em] text-paper transition-transform duration-500 group-hover:translate-x-1 md:text-[1.75rem]">
                        {project.title}
                      </h3>
                      <StatusBadge status={project.status} dict={dict} />
                    </div>

                    <p className="mt-2.5 max-w-[62ch] text-[14.5px] leading-relaxed text-muted">
                      {project.summary[locale]}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                        {project.year}
                      </span>
                      <span className="h-3 w-px bg-line" aria-hidden="true" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
                        {project.stack.slice(0, 4).join(" · ")}
                      </span>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                      {dict.work.read} <span aria-hidden="true">↗</span>
                    </span>
                  </div>

                  <div className="hidden aspect-[7/5] w-full overflow-hidden border border-line bg-ink-2 md:block">
                    <ProjectGlyph variant={project.glyph} accent={project.accent} />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
