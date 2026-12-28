import { BrandButton } from "@/components/ui/BrandButton";
import { TrackIcon } from "@/components/ui/TrackIcon";
import { DICTIONARY } from "@/data/dictionary";
import { EVENTS } from "@/data/events";
import { TRACKS, getTrackBySlug } from "@/data/tracks";
import { LOCALES, formatEventDate, isLocale, pick } from "@/lib/i18n";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, User } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export async function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    TRACKS.map((track) => ({ locale, slug: track.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const track = getTrackBySlug(slug);
  if (!track) return {};
  return {
    title: pick(track.title, locale),
    description: pick(track.shortSummary, locale),
  };
}

export default async function TrackDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const track = getTrackBySlug(slug);
  if (!track) {
    notFound();
  }

  const dict = DICTIONARY[locale];
  const relatedEvents = EVENTS.filter((ev) => ev.trackSlug === track.slug);

  return (
    <>
      <section className="relative overflow-hidden bg-navy bg-tech-grid-dark text-white border-b border-sky/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Link
            href={`/${locale}/tracks/`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky hover:text-yellow transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>{dict.tracks.backToTracks}</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-yellow text-navy">
                  <TrackIcon icon={track.icon} className="h-5 w-5" />
                </span>
                <span className="rounded-full border border-sky/40 bg-navy-deep px-3 py-1 text-xs font-bold text-sky">
                  {track.code} • {pick(track.cadence, locale)}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white">
                {pick(track.title, locale)}
              </h1>
              <p className="text-base sm:text-lg text-white/85 leading-relaxed">
                {pick(track.tagline, locale)}
              </p>
            </div>

            <div className="rounded-2xl border border-sky/30 bg-navy-deep/85 p-5 sm:min-w-72">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-yellow text-navy flex items-center justify-center shrink-0">
                  <User className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky">
                    {dict.tracks.leadLabel}
                  </p>
                  <p className="text-sm font-bold text-white">
                    {pick(track.leadName, locale)}
                  </p>
                  <p className="text-xs text-white/70">
                    {pick(track.leadRole, locale)}
                  </p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-white/10">
                <BrandButton
                  href={`/${locale}/join/`}
                  variant="yellow"
                  className="w-full"
                >
                  <span>{dict.tracks.joinTrackCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </BrandButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <h2 className="font-display text-2xl text-navy mb-3">
                {dict.tracks.overviewTitle}
              </h2>
              <p className="text-base text-ink-muted leading-relaxed">
                {pick(track.overview, locale)}
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-navy mb-4">
                {dict.tracks.roadmapTitle}
              </h2>
              <div className="space-y-4">
                {track.roadmap.map((step) => (
                  <div
                    key={step.phase}
                    className="rounded-2xl border border-navy/12 bg-surface-muted/60 p-5 sm:p-6 border-s-4 border-s-sky"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="rounded-md bg-navy px-2.5 py-1 text-xs font-bold text-yellow">
                        {step.phase}
                      </span>
                      <h3 className="text-lg font-bold text-navy">
                        {pick(step.title, locale)}
                      </h3>
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed">
                      {pick(step.description, locale)}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {step.topics.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-md bg-white border border-navy/10 px-2.5 py-1 text-xs font-semibold text-navy"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl border border-navy/12 bg-surface-muted/60 p-6">
              <h2 className="font-display text-xl text-navy mb-4">
                {dict.tracks.outcomesTitle}
              </h2>
              <ul className="space-y-3">
                {pick(track.outcomes, locale).map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2
                      className="h-4 w-4 text-navy shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-navy/12 bg-white p-6">
              <h2 className="font-display text-xl text-navy mb-4">
                {dict.tracks.toolsTitle}
              </h2>
              <div className="flex flex-wrap gap-2">
                {track.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg bg-navy text-white px-3 py-1.5 text-xs font-bold"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-navy/12 bg-white p-6">
              <h2 className="font-display text-xl text-navy mb-4">
                {dict.tracks.relatedEventsTitle}
              </h2>
              {relatedEvents.length === 0 ? (
                <p className="text-sm text-ink-muted">{dict.tracks.noRelatedEvents}</p>
              ) : (
                <div className="space-y-3">
                  {relatedEvents.map((ev) => (
                    <Link
                      key={ev.slug}
                      href={`/${locale}/events/${ev.slug}/`}
                      className="block rounded-xl border border-surface-muted bg-surface-muted/50 p-4 hover:border-sky hover:bg-sky-soft/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold mb-1">
                        <span
                          className={
                            ev.status === "upcoming" ? "text-navy bg-yellow px-2 py-0.5 rounded-full" : "text-ink-muted"
                          }
                        >
                          {ev.status === "upcoming"
                            ? dict.events.upcomingBadge
                            : dict.events.pastBadge}
                        </span>
                        <span className="inline-flex items-center gap-1 text-ink-muted">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {formatEventDate(ev.startIso, locale)}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-navy">
                        {pick(ev.title, locale)}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
