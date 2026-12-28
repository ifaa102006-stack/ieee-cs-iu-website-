import { AddToCalendarButton } from "@/components/interactive/AddToCalendarButton";
import { BrandButton } from "@/components/ui/BrandButton";
import { DICTIONARY } from "@/data/dictionary";
import { EVENTS, getEventBySlug } from "@/data/events";
import { getTrackBySlug } from "@/data/tracks";
import {
  LOCALES,
  formatEventDate,
  formatEventTimeRange,
  isLocale,
  pick,
} from "@/lib/i18n";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  User,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

export async function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    EVENTS.map((event) => ({ locale, slug: event.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const event = getEventBySlug(slug);
  if (!event) return {};
  return {
    title: pick(event.title, locale),
    description: pick(event.summary, locale),
  };
}

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const event = getEventBySlug(slug);
  if (!event) {
    notFound();
  }

  const dict = DICTIONARY[locale];
  const track = getTrackBySlug(event.trackSlug);
  const isUpcoming = event.status === "upcoming";

  return (
    <>
      <section className="relative overflow-hidden bg-navy bg-tech-grid-dark text-white border-b border-sky/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Link
            href={`/${locale}/events/`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky hover:text-yellow transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>{dict.events.backToEvents}</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                isUpcoming
                  ? "bg-yellow text-navy"
                  : "bg-white/15 text-white border border-white/25"
              }`}
            >
              {isUpcoming ? dict.events.upcomingBadge : dict.events.pastBadge}
            </span>
            <span className="rounded-full border border-sky/40 bg-navy-deep px-3 py-1 text-xs font-semibold text-sky">
              {dict.events.categoryLabels[event.category]}
            </span>
            <span className="rounded-full border border-white/20 bg-navy-deep/60 px-3 py-1 text-xs font-semibold text-white/85">
              {dict.events.formatLabels[event.format]}
            </span>
            {track && (
              <Link
                href={`/${locale}/tracks/${track.slug}/`}
                className="rounded-full border border-sky/30 px-3 py-1 text-xs font-semibold text-sky hover:border-yellow hover:text-yellow transition-colors"
              >
                {pick(track.title, locale)}
              </Link>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl text-white max-w-4xl leading-[1.12]">
            {pick(event.title, locale)}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/85 max-w-3xl leading-relaxed">
            {pick(event.summary, locale)}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            <div>
              <p className="text-base sm:text-lg text-ink leading-relaxed">
                {pick(event.description, locale)}
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-navy mb-5">
                {dict.events.agendaTitle}
              </h2>
              <div className="space-y-4">
                {event.agenda.map((item) => (
                  <div
                    key={`${item.time}-${item.title.en}`}
                    className="rounded-2xl border border-navy/12 bg-surface-muted/60 p-5 flex flex-col sm:flex-row sm:items-start gap-4"
                  >
                    <span className="shrink-0 self-start rounded-lg bg-navy px-3 py-1.5 text-xs font-bold text-yellow tabular-nums">
                      {item.time}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-navy">
                        {pick(item.title, locale)}
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted leading-relaxed">
                        {pick(item.detail, locale)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl text-navy mb-4">
                {dict.events.prerequisitesTitle}
              </h2>
              <ul className="space-y-3 rounded-2xl border border-navy/12 bg-surface-muted/40 p-6">
                {pick(event.prerequisites, locale).map((req) => (
                  <li key={req} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2
                      className="h-4 w-4 text-navy shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-navy/15 bg-surface-muted/60 p-6 sm:p-7 space-y-6 lg:sticky lg:top-24">
              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                      {dict.events.whenLabel}
                    </p>
                    <p className="font-bold text-navy mt-0.5">
                      {formatEventDate(event.startIso, locale)}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-ink-muted mt-0.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{formatEventTimeRange(event.startIso, event.endIso, locale)}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                      {dict.events.whereLabel}
                    </p>
                    <p className="font-bold text-navy mt-0.5">
                      {pick(event.location, locale)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="h-5 w-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                      {dict.events.seatsLabel}
                    </p>
                    <p className="font-bold text-navy mt-0.5">
                      {pick(event.seatsLabel, locale)}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-2 border-t border-navy/10">
                  <User className="h-5 w-5 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                      {dict.events.speakerLabel}
                    </p>
                    <p className="font-bold text-navy mt-0.5">
                      {pick(event.speaker.name, locale)}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {pick(event.speaker.title, locale)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {isUpcoming ? (
                  <BrandButton
                    href={event.registrationUrl}
                    external
                    variant="yellow"
                    className="w-full"
                  >
                    <span>{dict.events.registerNow}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </BrandButton>
                ) : (
                  <div className="rounded-lg bg-navy/10 px-4 py-3 text-center text-sm font-bold text-navy">
                    {dict.events.registrationClosed}
                  </div>
                )}

                <AddToCalendarButton
                  event={event}
                  locale={locale}
                  label={dict.events.addToCalendar}
                  className="w-full"
                />

                {event.vtoolsUrl && (
                  <BrandButton
                    href={event.vtoolsUrl}
                    external
                    variant="outlineNavy"
                    className="w-full"
                  >
                    <span>{dict.events.vtoolsLabel}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </BrandButton>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
