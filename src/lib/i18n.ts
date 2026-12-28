import type { Bilingual, Locale } from "@/data/types";

export const LOCALES: readonly Locale[] = ["en", "ar"] as const;
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "ieee-cs-iu-locale";

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "ar";
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function pick<T>(value: Bilingual<T>, locale: Locale): T {
  return value[locale];
}

export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const normalized = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const parts = normalized.split("/").filter(Boolean);

  if (parts.length > 0 && isLocale(parts[0])) {
    parts[0] = targetLocale;
    return `/${parts.join("/")}/`;
  }

  if (parts.length === 0) {
    return `/${targetLocale}/`;
  }

  return `/${targetLocale}/${parts.join("/")}/`;
}

export function formatEventDate(
  iso: string,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }
): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-JO" : "en-US", {
    timeZone: "Asia/Amman",
    ...options,
  }).format(date);
}

export function formatEventTimeRange(
  startIso: string,
  endIso: string,
  locale: Locale
): string {
  const timeLocale = locale === "ar" ? "ar-JO" : "en-US";
  const fmt = new Intl.DateTimeFormat(timeLocale, {
    timeZone: "Asia/Amman",
    hour: "numeric",
    minute: "2-digit",
  });
  return `${fmt.format(new Date(startIso))} – ${fmt.format(new Date(endIso))}`;
}
