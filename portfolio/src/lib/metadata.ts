import type { Metadata } from "next";
import { getDictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";

type PageMetaArgs = {
  locale: Locale;
  path?: string;
  title?: string;
  description?: string;
};

export function pageMetadata({ locale, path = "", title, description }: PageMetaArgs): Metadata {
  const dict = getDictionary(locale);
  const canonical = `${site.url}/${locale}${path}`;
  const resolvedTitle = title ? `${title} — ${site.name}` : dict.meta.title;
  const resolvedDescription = description ?? dict.meta.description;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical,
      languages: {
        es: `${site.url}/es${path}`,
        en: `${site.url}/en${path}`,
        "x-default": `${site.url}/es${path}`,
      },
    },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: site.name,
      title: resolvedTitle,
      description: resolvedDescription,
      locale: locale === "es" ? "es_NI" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
    },
  };
}
