import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/content/i18n";
import { getDictionary } from "@/content/dictionary";
import { getNextProject, getProject, projects } from "@/content/projects";
import { projectLinks } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { headingId } from "@/lib/slug";
import { ProjectGlyph } from "@/components/project-glyph";
import { StatusBadge } from "@/components/status-badge";
import { BlockRenderer } from "@/components/block-renderer";
import { Reveal } from "@/components/reveal";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) return {};

  return pageMetadata({
    locale,
    path: `/work/${project.slug}`,
    title: project.title,
    description: project.summary[locale],
  });
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const project = getProject(slug);
  if (!project) notFound();

  const dict = getDictionary(locale);
  const next = getNextProject(project.slug);
  const links = projectLinks[project.slug as keyof typeof projectLinks];
  const sections = project.study.blocks.filter((block) => block.type === "h2");
  const hasLinks = Boolean(links?.demo || links?.repo);

  return (
    <article>
      <header className="relative overflow-hidden pt-28 md:pt-36">
        <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <Link
              href={`/${locale}/work`}
              className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
            >
              <span aria-hidden="true">←</span> {dict.study.back}
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
            <div>
              <Reveal delay={60}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    {project.index}
                  </span>
                  <span className="h-3 w-px bg-line-strong" aria-hidden="true" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                    {project.year}
                  </span>
                  <StatusBadge status={project.status} dict={dict} />
                </div>
              </Reveal>

              <Reveal delay={100}>
                <h1 className="mt-5 max-w-[20ch] text-[clamp(2.4rem,5.6vw,4.4rem)] leading-[0.98] tracking-[-0.04em] text-paper">
                  {project.title}
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="body-lg mt-6 max-w-[54ch]">{project.subtitle[locale]}</p>
              </Reveal>

              <Reveal delay={220}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {links?.demo && (
                    <a href={links.demo} target="_blank" rel="noreferrer" className="btn btn-primary">
                      {dict.study.demo} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {links?.repo && (
                    <a href={links.repo} target="_blank" rel="noreferrer" className="btn btn-ghost">
                      {dict.study.repo} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {!hasLinks && (
                    <span className="border border-line px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                      {project.status === "building"
                        ? dict.study.soon
                        : locale === "es"
                          ? "Demo privado · disponible a solicitud"
                          : "Private demo · available on request"}
                    </span>
                  )}
                </div>
              </Reveal>
            </div>

            <Reveal delay={140}>
              <aside className="border border-line bg-ink-2/70 p-5">
                <p className="kicker text-faint">{dict.study.meta}</p>
                <dl className="mt-4 space-y-3 font-mono text-[11px]">
                  <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-faint">{dict.study.role}</dt>
                    <dd className="text-right text-[12px] leading-snug text-paper">{project.role[locale]}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <dt className="text-faint">{dict.study.year}</dt>
                    <dd className="text-paper">{project.year}</dd>
                  </div>
                  <div className="border-b border-line pb-3">
                    <dt className="text-faint">{dict.study.stack}</dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span key={tech} className="border border-line px-2 py-0.5 text-[10px] text-muted">
                          {tech}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-faint">{dict.study.status}</dt>
                    <dd>
                      <StatusBadge status={project.status} dict={dict} />
                    </dd>
                  </div>
                </dl>
              </aside>
            </Reveal>
          </div>
        </div>
      </header>

      <div className="shell">
        <Reveal className="mt-12 md:mt-16">
          <figure className="relative overflow-hidden border border-line bg-ink-2">
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
            <div className="relative aspect-[16/10] p-6 sm:aspect-[21/9] sm:p-10">
              <ProjectGlyph variant={project.glyph} accent={project.accent} />
            </div>
            <figcaption className="flex items-center justify-between border-t border-line px-4 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
              <span>fig. 01 — {project.title}</span>
              <span className="text-accent">{project.index} / 04</span>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <section className="shell py-14 md:py-20">
        <Reveal>
          <p className="max-w-[54ch] text-[clamp(1.15rem,2vw,1.4rem)] leading-[1.6] tracking-[-0.01em] text-paper">
            {project.study.intro[locale]}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <dl className="mt-10 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label[locale]} className="bg-ink-2 p-4 md:p-5">
                <dt className="sr-only">{metric.label[locale]}</dt>
                <dd>
                  <span className="block text-[1.9rem] tracking-tight text-accent md:text-[2.2rem]">
                    {metric.value}
                  </span>
                  <span className="mt-1.5 block font-mono text-[9px] uppercase leading-relaxed tracking-[0.1em] text-faint">
                    {metric.label[locale]}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {project.status === "building" && (
          <Reveal>
            <p className="mt-6 border border-[#ffcf8b]/25 bg-[#ffcf8b]/[0.05] px-4 py-3 font-mono text-[10px] leading-relaxed tracking-[0.02em] text-[#ffcf8b]">
              {dict.study.building}
            </p>
          </Reveal>
        )}

        <div className="mt-14 grid gap-12 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16">
          <aside className="no-print hidden lg:block">
            <div className="sticky top-28">
              <p className="kicker text-faint">{dict.work.index}</p>
              <ol className="mt-4 space-y-2.5 border-l border-line">
                {sections.map((section, index) => (
                  <li key={index}>
                    <a
                      href={`#${headingId(section.type === "h2" ? section.text[locale] : "")}`}
                      className="group flex gap-2 border-l border-transparent pl-3 font-mono text-[10px] leading-relaxed text-muted transition-colors hover:border-accent hover:text-paper"
                    >
                      <span className="text-faint">{String(index + 1).padStart(2, "0")}</span>
                      <span className="uppercase tracking-[0.08em]">
                        {section.type === "h2" ? section.text[locale] : ""}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>

            <div className="min-w-0">
              <div className="max-w-[46rem]">
                <BlockRenderer blocks={project.study.blocks} locale={locale} />
              </div>
            </div>
        </div>

        <Reveal className="mt-16">
          <div className="border border-line bg-ink-2 p-6 md:p-8">
            <p className="kicker text-accent">{dict.study.learnings}</p>
            <ol className="mt-6 space-y-4">
              {project.study.learnings[locale].map((learning, index) => (
                <li key={learning.slice(0, 24)} className="grid gap-3 sm:grid-cols-[2rem_1fr]">
                  <span className="font-mono text-[10px] text-faint">0{index + 1}</span>
                  <p className="max-w-[62ch] text-[14.5px] leading-[1.7] text-[#c9c6bd]">{learning}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      <section className="no-print border-t border-line">
        <Link
          href={`/${locale}/work/${next.slug}`}
          className="group relative block overflow-hidden py-12 md:py-16"
        >
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
          <div className="shell relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="kicker text-faint">{dict.study.next}</p>
              <p className="mt-3 text-[clamp(1.8rem,4vw,2.8rem)] leading-none tracking-[-0.03em] text-paper transition-transform duration-500 group-hover:translate-x-1.5">
                {next.title}
                <span className="display-serif text-accent"> →</span>
              </p>
            </div>
            <div className="hidden h-24 w-36 shrink-0 border border-line bg-ink-2 sm:block">
              <ProjectGlyph variant={next.glyph} accent={next.accent} />
            </div>
          </div>
        </Link>
      </section>
    </article>
  );
}
