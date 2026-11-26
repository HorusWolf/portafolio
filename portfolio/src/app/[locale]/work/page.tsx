import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/content/i18n";
import { getDictionary } from "@/content/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { WorkList } from "@/components/work-list";
import { Reveal } from "@/components/reveal";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/work",
    title: dict.nav.work,
    description: dict.work.archive.intro,
  });
}

export default async function WorkIndexPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <section className="relative overflow-hidden pb-4 pt-28 md:pt-36">
        <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden="true" />
        <div className="shell relative">
          <Reveal>
            <p className="kicker">{dict.work.archive.kicker}</p>
            <h1 className="display mt-5 max-w-[18ch] text-[clamp(2.6rem,7.2vw,5.4rem)]">
              {dict.work.archive.title}
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="body-lg mt-7 max-w-[52ch]">{dict.work.archive.intro}</p>
          </Reveal>
        </div>
      </section>

      <WorkList locale={locale} dict={dict} showHeader={false} />
    </>
  );
}
