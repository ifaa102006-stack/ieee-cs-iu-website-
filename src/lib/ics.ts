import type { ChapterEvent, Locale } from "@/data/types";
import { pick } from "@/lib/i18n";

function toIcsUtcTimestamp(iso: string): string {
  const d = new Date(iso);
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function buildEventIcs(event: ChapterEvent, locale: Locale): string {
  const title = escapeIcsText(pick(event.title, locale));
  const description = escapeIcsText(
    `${pick(event.summary, locale)}\n\n${event.registrationUrl}`
  );
  const location = escapeIcsText(pick(event.location, locale));
  const dtStamp = toIcsUtcTimestamp(new Date().toISOString());
  const dtStart = toIcsUtcTimestamp(event.startIso);
  const dtEnd = toIcsUtcTimestamp(event.endIso);

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//IEEE Computer Society Al-Isra University//Events//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.slug}@ieee-cs-iu`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return lines.join("\r\n");
}

export function downloadEventIcs(event: ChapterEvent, locale: Locale): void {
  const content = buildEventIcs(event, locale);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.slug}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
