import type { Dictionary } from "@/data/dictionary";
import { SITE_CONFIG } from "@/data/site";
import { TRACKS } from "@/data/tracks";
import type { Locale } from "@/data/types";
import { pick } from "@/lib/i18n";
import { Mail, MapPin } from "lucide-react";
import Link from "next/link";

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function Footer({ locale, dict }: FooterProps) {
  const quickLinks = [
    { href: `/${locale}/`, label: dict.nav.home },
    { href: `/${locale}/about/`, label: dict.nav.about },
    { href: `/${locale}/events/`, label: dict.nav.events },
    { href: `/${locale}/team/`, label: dict.nav.team },
    { href: `/${locale}/join/`, label: dict.nav.join },
  ];

  const socials = [
    { label: "Instagram", href: SITE_CONFIG.links.instagram },
    { label: "LinkedIn", href: SITE_CONFIG.links.linkedin },
    { label: "GitHub", href: SITE_CONFIG.links.github },
    { label: "IEEE vTools", href: SITE_CONFIG.links.vtoolsPortal },
  ];

  return (
    <footer className="bg-navy-logo text-white border-t border-sky/25">
      {/* Three-color brand block bar */}
      <div aria-hidden="true" className="grid grid-cols-3 h-1.5 w-full">
        <div className="bg-yellow" />
        <div className="bg-sky" />
        <div className="bg-navy-deep" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <Link href={`/${locale}/`} className="inline-block">
              <img
                src="/brand/ieee-cs-iu-logo-navy.png"
                alt={dict.brandTag}
                width={210}
                height={86}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-white/80 leading-relaxed max-w-sm">
              {dict.footer.tagline}
            </p>
            <div className="flex flex-col gap-2 text-xs sm:text-sm text-white/75 pt-1">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-sky shrink-0" aria-hidden="true" />
                <span>{pick(SITE_CONFIG.campusAddress, locale)}</span>
              </span>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-yellow hover:underline break-all"
              >
                <Mail className="h-4 w-4 text-yellow shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky mb-4">
              {dict.footer.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-yellow transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky mb-4">
              {dict.footer.tracksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TRACKS.map((track) => (
                <li key={track.slug}>
                  <Link
                    href={`/${locale}/tracks/${track.slug}/`}
                    className="text-white/80 hover:text-yellow transition-colors"
                  >
                    {pick(track.title, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-sky mb-4">
              {dict.footer.connectTitle}
            </h3>
            <div className="flex flex-wrap gap-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-sky/35 bg-navy-deep/70 px-3 py-2 text-xs font-semibold text-white/90 hover:border-yellow hover:text-yellow transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/65">
          <p>© {new Date().getFullYear()} {dict.footer.copyright}</p>
          <p>{dict.footer.attribution}</p>
        </div>
      </div>
    </footer>
  );
}
