"use client";

import type { Locale } from "@/data/types";
import { LOCALE_STORAGE_KEY, switchLocalePath } from "@/lib/i18n";
import { Globe } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
}

export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${locale}/`;
  const router = useRouter();
  const targetLocale: Locale = locale === "en" ? "ar" : "en";

  function handleSwitch() {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, targetLocale);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    const targetPath = switchLocalePath(pathname, targetLocale);
    router.push(targetPath);
  }

  return (
    <button
      type="button"
      onClick={handleSwitch}
      className="inline-flex items-center gap-1.5 rounded-lg border border-sky/40 bg-navy-deep/70 px-3 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-yellow hover:text-yellow cursor-pointer"
      aria-label={`Switch language to ${targetLocale === "ar" ? "Arabic" : "English"}`}
    >
      <Globe className="h-4 w-4 text-sky" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
