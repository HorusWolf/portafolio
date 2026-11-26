import type { MetadataRoute } from "next";
import { locales } from "@/content/i18n";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/work", "/cv", ...projects.map((project) => `/work/${project.slug}`)];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: path === "" ? ("monthly" as const) : ("yearly" as const),
      priority: path === "" ? 1 : path.startsWith("/work/") ? 0.7 : 0.8,
      alternates: {
        languages: {
          es: `${site.url}/es${path}`,
          en: `${site.url}/en${path}`,
        },
      },
    })),
  );
}
