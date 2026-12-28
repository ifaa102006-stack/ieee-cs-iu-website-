"use client";

import type { Dictionary } from "@/data/dictionary";
import type { ChapterEvent, Locale } from "@/data/types";
import { formatEventDate, pick } from "@/lib/i18n";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";
import { useSyncExternalStore } from "react";

interface CountdownTimerProps {
  event: ChapterEvent;
  locale: Locale;
  dict: Dictionary["home"];
}

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

let currentEpochSec = Math.floor(Date.now() / 1000);
const listeners = new Set<() => void>();
let intervalId: number | null = null;

function subscribeClock(listener: () => void): () => void {
  listeners.add(listener);

  if (intervalId === null) {
    const fresh = Math.floor(Date.now() / 1000);
    if (fresh !== currentEpochSec) {
      currentEpochSec = fresh;
      window.setTimeout(() => listeners.forEach((fn) => fn()), 0);
    }
    intervalId = window.setInterval(() => {
      currentEpochSec = Math.floor(Date.now() / 1000);
      listeners.forEach((fn) => fn());
    }, 1000);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  };
}

function getClientClockSnapshot(): number {
  return currentEpochSec;
}

function getServerClockSnapshot(): number | null {
  return null;
}

function computeParts(targetIso: string, nowEpochSec: number): TimeParts {
  const targetSec = Math.floor(new Date(targetIso).getTime() / 1000);
  const totalSeconds = Math.max(0, targetSec - nowEpochSec);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function CountdownTimer({ event, locale, dict }: CountdownTimerProps) {
  const nowEpochSec = useSyncExternalStore(
    subscribeClock,
    getClientClockSnapshot,
    getServerClockSnapshot
  );

  const parts = nowEpochSec !== null ? computeParts(event.startIso, nowEpochSec) : null;

  const boxes = [
    { value: parts ? String(parts.days).padStart(2, "0") : "--", label: dict.countdownDays },
    { value: parts ? String(parts.hours).padStart(2, "0") : "--", label: dict.countdownHours },
    { value: parts ? String(parts.minutes).padStart(2, "0") : "--", label: dict.countdownMinutes },
    { value: parts ? String(parts.seconds).padStart(2, "0") : "--", label: dict.countdownSeconds },
  ];

  return (
    <div className="rounded-2xl border border-sky/30 bg-navy-deep/85 p-5 sm:p-6 shadow-xl backdrop-blur-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow px-3 py-1 text-[11px] font-bold tracking-wider text-navy uppercase">
          {dict.countdownBadge}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky">
          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
          {formatEventDate(event.startIso, locale)}
        </span>
      </div>

      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
        {pick(event.title, locale)}
      </h3>
      <p className="mt-1 text-xs text-white/75">{pick(event.location, locale)}</p>

      <div className="mt-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-sky mb-2">
          {dict.countdownPrefix}
        </p>
        <div className="grid grid-cols-4 gap-2">
          {boxes.map((box) => (
            <div
              key={box.label}
              className="rounded-xl border border-white/10 bg-navy px-2 py-2.5 text-center"
            >
              <div className="font-display text-lg sm:text-2xl text-yellow tabular-nums">
                {box.value}
              </div>
              <div className="mt-0.5 text-[10px] sm:text-[11px] font-semibold text-white/75 uppercase">
                {box.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-white/10 flex justify-end">
        <Link
          href={`/${locale}/events/${event.slug}/`}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sky hover:text-yellow transition-colors"
        >
          <span>{dict.countdownAction}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
