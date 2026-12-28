import { EventFilters } from "@/components/interactive/EventFilters";
import { PageHero } from "@/components/ui/PageHero";
import { DICTIONARY } from "@/data/dictionary";
import { EVENTS } from "@/data/events";
import { TRACKS } from "@/data/tracks";
import { isLocale } from "@/lib/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    title: DICTIONARY[locale].nav.events,
    description: DICTIONARY[locale].events.subtitle,
  };
}

export default async function EventsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = DICTIONARY[locale];

  return (
    <>
      <PageHero
        eyebrow={dict.events.eyebrow}
        title={dict.events.title}
        subtitle={dict.events.subtitle}
      />

      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EventFilters
            events={EVENTS}
            tracks={TRACKS}
            locale={locale}
            dict={dict.events}
          />
        </div>
      </section>
    </>
  );
}
