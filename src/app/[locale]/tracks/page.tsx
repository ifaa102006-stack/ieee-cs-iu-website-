import { PageHero } from "@/components/ui/PageHero";
import { TrackIcon } from "@/components/ui/TrackIcon";
import { DICTIONARY } from "@/data/dictionary";
import { TRACKS } from "@/data/tracks";
import { isLocale, pick } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: DICTIONARY[locale].nav.tracks,
    description: DICTIONARY[locale].tracks.subtitle,
  };
}

export default async function TracksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = DICTIONARY[locale];
  const barColor = {
    sky: "bg-sky",
    yellow: "bg-yellow",
    navy: "bg-navy",
  } as const;

  return (
    <>
      <PageHero
        eyebrow={dict.tracks.eyebrow}
        title={dict.tracks.title}
        subtitle={dict.tracks.subtitle}
      />

      <section className="bg-surface-muted bg-tech-grid-light py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {TRACKS.map((track) => (
              <article
                key={track.slug}
                className="group relative flex flex-col rounded-2xl border border-navy/12 bg-white shadow-sm hover:shadow-md transition-all overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className={`h-2 w-full ${barColor[track.accent]}`}
                />
                <div className="p-6 sm:p-8 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-yellow">
                      <TrackIcon icon={track.icon} className="h-6 w-6" />
                    </div>
                    <span className="font-display text-2xl text-navy/25">
                      {track.code}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl text-navy">
                    <Link
                      href={`/${locale}/tracks/${track.slug}/`}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {pick(track.title, locale)}
                    </Link>
                  </h2>
                  <p className="mt-1.5 text-sm font-semibold text-sky">
                    {pick(track.tagline, locale)}
                  </p>
                  <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed flex-1">
                    {pick(track.shortSummary, locale)}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {track.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md bg-surface-muted px-2.5 py-1 text-xs font-semibold text-navy"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-surface-muted grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="block text-ink-muted">{dict.tracks.leadLabel}</span>
                      <span className="font-bold text-navy mt-0.5 block">
                        {pick(track.leadName, locale)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-ink-muted">{dict.tracks.cadenceLabel}</span>
                      <span className="font-bold text-navy mt-0.5 block">
                        {pick(track.cadence, locale)}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between text-sm font-bold text-navy">
                    <span>{dict.tracks.exploreTrack}</span>
                    <ArrowRight
                      className="h-4 w-4 text-sky group-hover:text-yellow transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
