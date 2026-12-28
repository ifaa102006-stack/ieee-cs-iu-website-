"use client";

import { LOCALE_STORAGE_KEY } from "@/lib/i18n";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function RootRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    let target = "/en/";
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "ar") {
        target = "/ar/";
      }
    } catch {
      // Ignore storage access errors
    }
    router.replace(target);
  }, [router]);

  return (
    <main className="min-h-screen bg-navy bg-tech-grid-dark flex flex-col items-center justify-center px-6 text-center">
      <img
        src="/brand/ieee-cs-iu-logo-navy.png"
        alt="IEEE Computer Society — Isra University"
        width={260}
        height={106}
        className="h-20 w-auto object-contain mb-8"
      />
      <p className="text-sm font-medium text-white/80 mb-6">
        Redirecting to IEEE Computer Society — Al-Isra University...
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/en/"
          className="rounded-lg bg-yellow px-5 py-2.5 text-sm font-bold text-navy hover:bg-yellow-hover transition-colors"
        >
          English (EN)
        </Link>
        <Link
          href="/ar/"
          className="rounded-lg border border-sky/50 bg-navy-deep px-5 py-2.5 text-sm font-bold text-white hover:border-yellow hover:text-yellow transition-colors"
        >
          العربية (AR)
        </Link>
      </div>
    </main>
  );
}
