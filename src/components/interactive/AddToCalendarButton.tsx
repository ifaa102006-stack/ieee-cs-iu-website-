"use client";

import type { ChapterEvent, Locale } from "@/data/types";
import { downloadEventIcs } from "@/lib/ics";
import { CalendarPlus } from "lucide-react";

interface AddToCalendarButtonProps {
  event: ChapterEvent;
  locale: Locale;
  label: string;
  className?: string;
}

export function AddToCalendarButton({
  event,
  locale,
  label,
  className = "",
}: AddToCalendarButtonProps) {
  return (
    <button
      type="button"
      onClick={() => downloadEventIcs(event, locale)}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border border-sky/60 bg-white px-5 py-3 text-sm font-bold text-navy hover:bg-sky-soft hover:border-navy transition-colors cursor-pointer ${className}`}
    >
      <CalendarPlus className="h-4 w-4 text-navy" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
