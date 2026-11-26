import type { Metadata } from "next";
import { isLocale } from "@/content/i18n";
import { getDictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";
import { Hero } from "@/components/hero";
import { Marquee } from "@/components/marquee";
import { WorkList } from "@/components/work-list";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata({ locale });
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;

  const dict = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.fullName,
    alternateName: site.name,
    url: `${site.url}/${locale}`,
    email: `mailto:${site.email}`,
    jobTitle: site.role[locale],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Managua",
      addressCountry: "NI",
    },
    sameAs: [site.github, site.linkedin],
    knowsAbout: [
      "Full-stack development",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Data analysis",
      "Applied AI",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universidad Nacional de Ingeniería (UNI)",
    },
    hasPart: projects.map((project) => ({
      "@type": "CreativeWork",
      name: project.title,
      url: `${site.url}/${locale}/work/${project.slug}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero locale={locale} dict={dict} />
      <Marquee items={dict.marquee} />
      <WorkList locale={locale} dict={dict} />
      <About locale={locale} dict={dict} />
      <Experience locale={locale} dict={dict} />
      <Contact locale={locale} dict={dict} />
    </>
  );
}
