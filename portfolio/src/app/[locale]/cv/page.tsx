import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale } from "@/content/i18n";
import { getDictionary, skills } from "@/content/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { PrintButton } from "@/components/print-button";
import { CopyEmail } from "@/components/copy-email";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/cv",
    title: dict.cv.title,
    description: dict.meta.description,
  });
}

const skillRows = [
  { label: { es: "Frontend", en: "Frontend" }, items: skills.frontend },
  { label: { es: "Backend", en: "Backend" }, items: skills.backend },
  { label: { es: "Datos", en: "Data" }, items: skills.data },
  { label: { es: "IA", en: "AI" }, items: skills.ai },
  { label: { es: "Cloud", en: "Cloud" }, items: skills.cloud },
  { label: { es: "Seguridad", en: "Security" }, items: skills.security },
];

export default async function CvPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <section className="pb-20 pt-24 md:pt-28">
      <div className="shell">
        <div className="no-print mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href={`/${locale}`}
            className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
          >
            ← {locale === "es" ? "Volver al inicio" : "Back home"}
          </Link>
          <div className="flex items-center justify-between gap-3 sm:justify-end">
            <a
              href="/francisco-mejia-cv.pdf"
              download="Francisco-Mejia-CV.pdf"
              className="shrink-0 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
            >
              {dict.cv.download} ↓
            </a>
            <PrintButton label={dict.cv.print} />
          </div>
        </div>

        <article className="print-page mx-auto max-w-[52rem] bg-[#f5f2e9] p-7 text-[#151515] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] md:p-12">
          <header className="border-b border-[#151515]/20 pb-6">
            <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6b675c]">
              {locale === "es" ? "Currículum" : "Résumé"} · 2026
            </p>
            <h1 className="mt-2 text-[2.1rem] leading-none tracking-[-0.035em] md:text-[2.8rem]">
              {site.fullName}
            </h1>
            <p className="mt-2 text-[15px] text-[#45423a]">
              {site.role[locale]} · {site.location[locale]}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[10.5px] text-[#45423a]">
              <a href={`mailto:${site.email}`} className="underline underline-offset-2">
                {site.email}
              </a>
              <a href={site.linkedin} className="underline underline-offset-2">
                linkedin.com/in/francisco-mejia-sirias
              </a>
              <a href={site.github} className="underline underline-offset-2">
                {site.github.replace("https://", "")}
              </a>
            </div>
          </header>

          <div className="mt-7 grid gap-7">
            <div>
              <h2 className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6b675c]">
                {dict.cv.summary}
              </h2>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-[#242424]">{site.bio[locale]}</p>
            </div>

            <div className="print-block">
              <h2 className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6b675c]">
                {dict.cv.skills}
              </h2>
              <dl className="mt-2 space-y-1.5">
                {skillRows.map((row) => (
                  <div key={row.label[locale]} className="grid grid-cols-[5rem_1fr] gap-3 text-[12.5px] leading-relaxed">
                    <dt className="font-medium text-[#151515]">{row.label[locale]}</dt>
                    <dd className="text-[#45423a]">{row.items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h2 className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6b675c]">
                {dict.cv.experience}
              </h2>
              <div className="mt-3 space-y-5">
                {dict.experience.roles.map((role) => (
                  <div key={role.company} className="print-block">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[14px] font-medium tracking-tight">
                        {role.role} · <span className="font-normal text-[#45423a]">{role.company}</span>
                      </h3>
                      <span className="font-mono text-[9.5px] text-[#6b675c]">{role.period}</span>
                    </div>
                    <ul className="mt-1.5 space-y-1">
                      {role.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2 text-[12.5px] leading-[1.55] text-[#333]">
                          <span aria-hidden="true" className="mt-[0.5em] h-px w-2.5 shrink-0 bg-[#8a8578]" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6b675c]">
                {dict.cv.projects}
              </h2>
              <div className="mt-3 space-y-4">
                {projects.map((project) => (
                  <div key={project.slug} className="print-block">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[13.5px] font-medium tracking-tight">{project.title}</h3>
                      <span className="font-mono text-[9.5px] text-[#6b675c]">{project.year}</span>
                    </div>
                    <p className="mt-1 text-[12.5px] leading-[1.55] text-[#333]">{project.summary[locale]}</p>
                    <p className="mt-1 font-mono text-[9.5px] text-[#6b675c]">{project.stack.join(" · ")}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="print-block">
                <h2 className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6b675c]">
                  {dict.cv.education}
                </h2>
                <p className="mt-2 text-[13px] font-medium">{dict.experience.education.title}</p>
                <p className="text-[12.5px] text-[#45423a]">{dict.experience.education.place}</p>
                <p className="font-mono text-[9.5px] text-[#6b675c]">{dict.experience.education.period}</p>
              </div>
              <div className="print-block">
                <h2 className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6b675c]">
                  {dict.cv.languages}
                </h2>
                <p className="mt-2 text-[12.5px] text-[#45423a]">{dict.cv.languageList}</p>
              </div>
            </div>

            <div className="print-block">
              <h2 className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#6b675c]">
                {dict.cv.certs}
              </h2>
              <ul className="mt-2 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                {dict.about.certs.map((cert) => (
                  <li key={cert.name} className="text-[12.5px] leading-snug">
                    <span className="font-medium">{cert.name}</span>
                    <span className="text-[#45423a]"> — {cert.issuer}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#151515]/20 pt-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6b675c]">
              {site.url.replace("https://", "")}
            </p>
            <div className="no-print">
              <CopyEmail email={site.email} label={dict.contact.copy} copiedLabel={dict.contact.copied} />
            </div>
          </footer>
        </article>
      </div>
    </section>
  );
}
