import {Lab} from "@/components/interactive/Lab";
import { CountdownTimer } from "@/components/interactive/CountdownTimer";
import { BrandButton } from "@/components/ui/BrandButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrackIcon } from "@/components/ui/TrackIcon";
import { DICTIONARY } from "@/data/dictionary";
import { EVENTS, getNextUpcomingEvent } from "@/data/events";
import { SITE_CONFIG } from "@/data/site";
import { TRACKS } from "@/data/tracks";
import { formatEventDate, isLocale, pick } from "@/lib/i18n";
import { ArrowRight, Building2, Calendar, Globe2, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = DICTIONARY[locale];
  const nextEvent = getNextUpcomingEvent(new Date().toISOString());
  const featuredEvents = [...EVENTS]
    .sort((a, b) => {
      if (a.status !== b.status) {
        return a.status === "upcoming" ? -1 : 1;
      }
      return a.status === "upcoming"
        ? new Date(a.startIso).getTime() - new Date(b.startIso).getTime()
        : new Date(b.startIso).getTime() - new Date(a.startIso).getTime();
    })
    .slice(0, 3);

  const pillarBorderClasses = [
    "border-s-4 border-s-navy",
    "border-s-4 border-s-yellow",
    "border-s-4 border-s-sky",
    "border-s-4 border-s-navy",
  ];

  const trackTopClasses = {
    sky: "bg-sky",
    yellow: "bg-yellow",
    navy: "bg-navy",
  } as const;

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-navy bg-tech-grid-dark text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -end-24 h-80 w-80 rounded-full border border-sky/20 bg-sky/5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 -start-16 h-56 w-56 rounded-full border border-yellow/15 bg-yellow/5"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 animate-reveal">
              <div className="inline-flex items-center gap-2 rounded-full border border-yellow/40 bg-navy-deep/75 px-3.5 py-1.5 text-xs font-bold tracking-wider text-yellow uppercase">
                <span className="h-2 w-2 rounded-full bg-yellow" aria-hidden="true" />
                <span>{dict.home.eyebrow}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-white">
                <span className="block">{dict.home.headlineLine1}</span>
                <span className="block text-yellow mt-1">{dict.home.headlineLine2}</span>
              </h1>

              <p className="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed">
                {dict.home.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <BrandButton href={`/${locale}/join/`} variant="yellow">
                  <span>{dict.home.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </BrandButton>
                <BrandButton href={`/${locale}/events/`} variant="outlineLight">
                  <span>{dict.home.secondaryCta}</span>
                </BrandButton>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5 animate-reveal-delay-1">
              <Lab ar={locale==="ar"}/>
              {nextEvent && (
                <CountdownTimer
                  event={nextEvent}
                  locale={locale}
                  dict={dict.home}
                />
              )}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-sky-soft text-navy-deep">
       <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6">
        <h2 className="font-bold text-3xl self-center">{locale==="ar"?"من بداياتنا في الإسراء":"Our first steps at IU"}</h2>
        {[
          ["19 NOV 2026","الموافقة الرسمية على تأسيس فرع جمعية الحاسوب في جامعة الإسراء.","IEEE approved the formation of our Computer Society chapter at Isra University."],
          ["25 NOV 2026","أول ورشة لتطوير الويب مع المهندس محمد المومني بالتعاون مع Step by Step.","Our first web development workshop with Mohammad Al-Momani and Step by Step."]
        ].map(([date,ar,en])=><article key={date} className="border-s-4 border-yellow ps-5"><time dir="ltr" className="font-mono font-bold">{date}</time><p className="mt-2">{locale==="ar"?ar:en}</p></article>)}
       </div>
      </section>

      {/* CHAPTER STATS BAR */}
      <section className="bg-navy-deep border-y border-sky/25 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {SITE_CONFIG.stats.map((stat, idx) => (
              <div
                key={stat.value}
                className="flex flex-col border-s-2 border-sky/40 ps-4"
              >
                <span
                  className={`font-display text-2xl sm:text-3xl ${
                    idx % 2 === 0 ? "text-yellow" : "text-sky"
                  }`}
                >
                  {stat.value}
                </span>
                <span className="mt-1 text-xs sm:text-sm font-medium text-white/80">
                  {pick(stat.label, locale)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESIGN & ENGINEERING PILLARS */}
      <section className="bg-surface-muted bg-tech-grid-light py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.pillarsEyebrow}
            title={dict.home.pillarsTitle}
            subtitle={dict.home.pillarsSubtitle}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {SITE_CONFIG.pillars.map((pillar, idx) => (
              <div
                key={pillar.num}
                className={`rounded-2xl bg-white p-6 sm:p-7 shadow-sm border border-navy/10 ${pillarBorderClasses[idx]}`}
              >
                <div className="flex items-center justify-between gap-4 mb-3">
                  <span
                    className={`font-display text-xl ${
                      idx === 1
                        ? "text-yellow"
                        : idx === 2
                          ? "text-sky"
                          : "text-navy"
                    }`}
                  >
                    {pillar.num}
                  </span>
                  <span className="h-1.5 w-10 rounded-full bg-surface-muted" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-navy">
                  {pick(pillar.title, locale)}
                </h3>
                <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                  {pick(pillar.detail, locale)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL TRACKS PREVIEW */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow={dict.home.tracksEyebrow}
              title={dict.home.tracksTitle}
              subtitle={dict.home.tracksSubtitle}
            />
            <BrandButton href={`/${locale}/tracks/`} variant="outlineNavy" className="shrink-0">
              <span>{dict.home.tracksViewAll}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </BrandButton>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRACKS.map((track) => (
              <Link
                key={track.slug}
                href={`/${locale}/tracks/${track.slug}/`}
                className="group flex flex-col rounded-2xl border border-navy/12 bg-surface-muted/45 hover:bg-white hover:shadow-md transition-all overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full ${trackTopClasses[track.accent]}`}
                />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-yellow">
                      <TrackIcon icon={track.icon} className="h-5 w-5" />
                    </div>
                    <span className="font-display text-sm text-navy/45">
                      {track.code}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-navy group-hover:text-navy-deep">
                    {pick(track.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                    {pick(track.shortSummary, locale)}
                  </p>

                  <div className="mt-5 pt-4 border-t border-navy/10 flex items-center justify-between text-xs font-bold text-navy">
                    <span>{pick(track.cadence, locale)}</span>
                    <ArrowRight
                      className="h-4 w-4 text-sky group-hover:text-yellow transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="bg-surface-muted py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              eyebrow={dict.home.eventsEyebrow}
              title={dict.home.eventsTitle}
              subtitle={dict.home.eventsSubtitle}
            />
            <BrandButton href={`/${locale}/events/`} variant="navy" className="shrink-0">
              <span>{dict.home.eventsViewAll}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </BrandButton>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEvents.map((event) => {
              const isUpcoming = event.status === "upcoming";
              return (
                <Link
                  key={event.slug}
                  href={`/${locale}/events/${event.slug}/`}
                  className="group flex flex-col rounded-2xl border border-navy/12 bg-white shadow-sm hover:shadow-md transition-all overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className={`h-1.5 w-full ${isUpcoming ? "bg-yellow" : "bg-sky"}`}
                  />
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                          isUpcoming
                            ? "bg-yellow text-navy"
                            : "bg-surface-muted text-ink-muted"
                        }`}
                      >
                        {isUpcoming ? dict.events.upcomingBadge : dict.events.pastBadge}
                      </span>
                      <span className="text-xs font-semibold text-sky">
                        {dict.events.categoryLabels[event.category]}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-navy leading-snug">
                      {pick(event.title, locale)}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed flex-1">
                      {pick(event.summary, locale)}
                    </p>

                    <div className="mt-5 pt-4 border-t border-surface-muted space-y-1.5 text-xs text-ink-muted">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-navy shrink-0" aria-hidden="true" />
                        <span>{formatEventDate(event.startIso, locale)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-navy shrink-0" aria-hidden="true" />
                        <span className="line-clamp-1">{pick(event.location, locale)}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* INSTITUTIONAL ATTRIBUTION */}
      <section className="bg-white py-14 sm:py-16 border-t border-surface-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.home.partnersEyebrow}
            title={dict.home.partnersTitle}
            subtitle={dict.home.partnersSubtitle}
          />

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-navy-logo p-6 flex items-center justify-center border border-navy">
              <img
                src="/brand/ieee-cs-iu-logo-navy.png"
                alt={dict.brandTag}
                width={220}
                height={90}
                className="h-16 w-auto object-contain"
              />
            </div>

            <div className="rounded-2xl border border-navy/12 bg-surface-muted/60 p-6 flex items-center gap-4">
              <div className="h-12 w-12 shrink-0 rounded-xl bg-navy text-sky flex items-center justify-center">
                <Globe2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky">
                  IEEE
                </p>
                <p className="text-sm font-bold text-navy mt-0.5">
                  {locale === "ar"
                    ? "الفرع الطلابي لـ IEEE — جامعة الإسراء"
                    : "IEEE Al-Isra University Student Branch"}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-navy/12 bg-surface-muted/60 p-6 flex items-center gap-4">
              <div className="h-12 w-12 shrink-0 rounded-xl bg-yellow text-navy flex items-center justify-center">
                <Building2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-navy/65">
                  {pick(SITE_CONFIG.cityCountry, locale)}
                </p>
                <p className="text-sm font-bold text-navy mt-0.5">
                  {pick(SITE_CONFIG.universityName, locale)}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-4 text-xs text-ink-muted">{dict.home.partnersNote}</p>
        </div>
      </section>

      {/* BOTTOM JOIN BANNER */}
      <section className="bg-navy bg-tech-grid-dark text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-sky/30 bg-navy-deep/85 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-yellow uppercase">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{dict.home.joinBannerBadge}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl text-white leading-tight">
                {dict.home.joinBannerTitle}
              </h2>
              <p className="text-sm sm:text-base text-white/80">
                {dict.home.joinBannerSubtitle}
              </p>
            </div>
            <BrandButton href={`/${locale}/join/`} variant="yellow" className="shrink-0">
              <span>{dict.home.joinBannerCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </BrandButton>
          </div>
        </div>
      </section>
    </>
  );
}
