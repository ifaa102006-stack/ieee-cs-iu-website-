"use client";

import type { Dictionary } from "@/data/dictionary";
import type { ChapterEvent, Locale, Track } from "@/data/types";
import { formatEventDate, formatEventTimeRange, pick } from "@/lib/i18n";
import { ArrowRight, Calendar, Clock, MapPin } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

interface EventFiltersProps {
  events: ChapterEvent[];
  tracks: Track[];
  locale: Locale;
  dict: Dictionary["events"];
}

type StatusFilter = "all" | "upcoming" | "past";

export function EventFilters({
  events,
  tracks,
  locale,
  dict,
}: EventFiltersProps) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [trackFilter, setTrackFilter] = useState<string>("all");

  const trackTitleBySlug = useMemo(() => {
    const map = new Map<string, string>();
    for (const track of tracks) {
      map.set(track.slug, pick(track.title, locale));
    }
    return map;
  }, [tracks, locale]);

  const filteredEvents = useMemo(() => {
    return [...events]
      .filter((event) => {
        if (statusFilter !== "all" && event.status !== statusFilter) {
          return false;
        }
        if (trackFilter !== "all" && event.trackSlug !== trackFilter) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (a.status !== b.status) {
          return a.status === "upcoming" ? -1 : 1;
        }
        const timeA = new Date(a.startIso).getTime();
        const timeB = new Date(b.startIso).getTime();
        return a.status === "upcoming" ? timeA - timeB : timeB - timeA;
      });
  }, [events, statusFilter, trackFilter]);

  const statusButtons: Array<{ value: StatusFilter; label: string }> = [
    { value: "all", label: dict.filterAll },
    { value: "upcoming", label: dict.filterUpcoming },
    { value: "past", label: dict.filterPast },
  ];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-navy/10 bg-surface-muted p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Status filter">
          {statusButtons.map((btn) => {
            const active = statusFilter === btn.value;
            return (
              <button
                key={btn.value}
                type="button"
                onClick={() => setStatusFilter(btn.value)}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  active
                    ? "bg-navy text-yellow shadow-xs"
                    : "bg-white text-navy hover:bg-sky-soft"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Track filter">
          <button
            type="button"
            onClick={() => setTrackFilter("all")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer border ${
              trackFilter === "all"
                ? "border-navy bg-sky text-navy"
                : "border-navy/15 bg-white text-ink-muted hover:border-navy/40 hover:text-navy"
            }`}
          >
            {dict.filterAllTracks}
          </button>
          {tracks.map((track) => {
            const active = trackFilter === track.slug;
            return (
              <button
                key={track.slug}
                type="button"
                onClick={() => setTrackFilter(track.slug)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer border ${
                  active
                    ? "border-navy bg-sky text-navy"
                    : "border-navy/15 bg-white text-ink-muted hover:border-navy/40 hover:text-navy"
                }`}
              >
                {pick(track.title, locale)}
              </button>
            );
          })}
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-navy/25 bg-surface-muted/60 p-10 text-center">
          <p className="text-base font-medium text-ink-muted">{dict.emptyState}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event) => {
            const isUpcoming = event.status === "upcoming";
            const trackTitle = trackTitleBySlug.get(event.trackSlug) ?? "";

            return (
              <article
                key={event.slug}
                className="group relative flex flex-col rounded-2xl border border-navy/12 bg-white shadow-sm hover:shadow-md transition-all overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-full ${
                    isUpcoming ? "bg-yellow" : "bg-sky"
                  }`}
                />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${
                        isUpcoming
                          ? "bg-yellow text-navy"
                          : "bg-surface-muted text-ink-muted"
                      }`}
                    >
                      {isUpcoming ? dict.upcomingBadge : dict.pastBadge}
                    </span>
                    <span className="rounded-full bg-sky-soft px-2.5 py-1 text-xs font-semibold text-navy">
                      {dict.categoryLabels[event.category]}
                    </span>
                  </div>

                  {trackTitle && (
                    <p className="text-xs font-bold uppercase tracking-wider text-sky mb-1.5">
                      {trackTitle}
                    </p>
                  )}

                  <h3 className="text-lg font-bold text-navy leading-snug group-hover:text-navy-deep">
                    <Link
                      href={`/${locale}/events/${event.slug}/`}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {pick(event.title, locale)}
                    </Link>
                  </h3>

                  <p className="mt-2.5 text-sm text-ink-muted leading-relaxed flex-1">
                    {pick(event.summary, locale)}
                  </p>

                  <div className="mt-5 pt-4 border-t border-surface-muted space-y-2 text-xs text-ink-muted">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-navy shrink-0" aria-hidden="true" />
                      <span>{formatEventDate(event.startIso, locale)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-navy shrink-0" aria-hidden="true" />
                      <span>{formatEventTimeRange(event.startIso, event.endIso, locale)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-navy shrink-0" aria-hidden="true" />
                      <span className="line-clamp-1">{pick(event.location, locale)}</span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between text-sm font-bold text-navy">
                    <span>{dict.viewDetails}</span>
                    <ArrowRight
                      className="h-4 w-4 text-sky group-hover:text-yellow transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
