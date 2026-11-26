import type { Locale } from "./types";

export const locales = ["es", "en"] as const satisfies readonly Locale[];
export const defaultLocale: Locale = "es";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === "es" ? "en" : "es";
}

/** Swaps the locale segment of a pathname, keeping the rest untouched. */
export function localizePath(pathname: string, locale: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return `/${locale}`;
  if (isLocale(parts[0])) {
    parts[0] = locale;
    return `/${parts.join("/")}`;
  }
  return `/${locale}/${parts.join("/")}`;
}
