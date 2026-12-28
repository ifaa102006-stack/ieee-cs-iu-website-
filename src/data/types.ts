export type Locale = "en" | "ar";

export interface Bilingual<T = string> {
  en: T;
  ar: T;
}

export type TrackIconKey = "cpu" | "shield" | "code" | "trophy";
export type BrandAccent = "navy" | "yellow" | "sky";

export interface RoadmapStep {
  phase: string;
  title: Bilingual;
  description: Bilingual;
  topics: string[];
}

export interface Track {
  slug: string;
  code: string;
  icon: TrackIconKey;
  accent: BrandAccent;
  title: Bilingual;
  tagline: Bilingual;
  shortSummary: Bilingual;
  overview: Bilingual;
  leadName: Bilingual;
  leadRole: Bilingual;
  cadence: Bilingual;
  tools: string[];
  outcomes: Bilingual<string[]>;
  roadmap: RoadmapStep[];
}

export type EventStatus = "upcoming" | "past";
export type EventCategory = "workshop" | "competition" | "bootcamp" | "talk";
export type EventFormat = "in-person" | "online" | "hybrid";

export interface EventAgendaItem {
  time: string;
  title: Bilingual;
  detail: Bilingual;
}

export interface ChapterEvent {
  slug: string;
  status: EventStatus;
  category: EventCategory;
  trackSlug: string;
  title: Bilingual;
  summary: Bilingual;
  description: Bilingual;
  startIso: string;
  endIso: string;
  dateDisplay?: Bilingual;
  location: Bilingual;
  format: EventFormat;
  seatsLabel: Bilingual;
  speaker: {
    name: Bilingual;
    title: Bilingual;
  };
  prerequisites: Bilingual<string[]>;
  agenda: EventAgendaItem[];
  registrationUrl: string;
  vtoolsUrl?: string;
  image?: string;
}

export type TeamGroup = "advisor" | "core" | "committees" | "webmaster";

export interface TeamMember {
  id: string;
  group: TeamGroup;
  committee?: Bilingual;
  name: Bilingual;
  role: Bilingual;
  department: Bilingual;
  bio: Bilingual;
  initials: string;
  accent: BrandAccent;
  image?: string;
  linkedin?: string;
  github?: string;
}

export interface FaqItem {
  id: string;
  question: Bilingual;
  answer: Bilingual;
}
