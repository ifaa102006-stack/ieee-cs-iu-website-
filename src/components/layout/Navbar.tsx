"use client";

import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { BrandButton } from "@/components/ui/BrandButton";
import type { Dictionary } from "@/data/dictionary";
import type { Locale } from "@/data/types";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface NavbarProps {
  locale: Locale;
  dict: Dictionary;
}

export function Navbar({ locale, dict }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || `/${locale}/`;

  const navItems = [
    { href: `/${locale}/`, label: dict.nav.home, exact: true },
    { href: `/${locale}/about/`, label: dict.nav.about, exact: false },
    { href: `/${locale}/tracks/`, label: dict.nav.tracks, exact: false },
    { href: `/${locale}/events/`, label: dict.nav.events, exact: false },
    { href: `/${locale}/team/`, label: dict.nav.team, exact: false },
  ];

  function isActive(href: string, exact: boolean): boolean {
    const normalizedPath = pathname.endsWith("/") ? pathname : `${pathname}/`;
    if (exact) {
      return normalizedPath === href;
    }
    return normalizedPath.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-50 bg-navy-logo border-b border-sky/25 shadow-md shadow-navy-deep/20">
      {/* Golden Yellow top guideline rule */}
      <div className="h-1 w-full bg-yellow" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          <Link
            href={`/${locale}/`}
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-yellow rounded-md"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src="/brand/ieee-cs-iu-logo-navy.png"
              alt={dict.brandTag}
              width={182}
              height={74}
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3.5 py-2 rounded-md text-sm font-semibold transition-colors ${
                    active
                      ? "text-yellow bg-navy-deep/60"
                      : "text-white/90 hover:text-sky hover:bg-white/5"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-yellow"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <LanguageSwitcher
              locale={locale}
              label={dict.nav.switchLanguage}
            />
            <BrandButton
              href={`/${locale}/join/`}
              variant="yellow"
              className="px-4 py-2 text-sm"
            >
              {dict.nav.join}
            </BrandButton>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher
              locale={locale}
              label={dict.nav.switchLanguage}
            />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? dict.nav.closeMenuLabel : dict.nav.menuLabel
              }
              className="inline-flex items-center justify-center rounded-lg border border-sky/35 bg-navy-deep/70 p-2 text-white hover:border-yellow hover:text-yellow cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-sky/20 bg-navy-deep">
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1.5"
          >
            {navItems.map((item) => {
              const active = isActive(item.href, item.exact);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    active
                      ? "bg-navy text-yellow border-s-4 border-yellow"
                      : "text-white/90 hover:bg-navy/70 hover:text-sky"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-2">
              <BrandButton
                href={`/${locale}/join/`}
                onClick={() => setMobileOpen(false)}
                variant="yellow"
                className="w-full"
              >
                {dict.nav.join}
              </BrandButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
