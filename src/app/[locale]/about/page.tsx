import { FaqAccordion } from "@/components/interactive/FaqAccordion";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DICTIONARY } from "@/data/dictionary";
import { FAQ_ITEMS } from "@/data/faq";
import { isLocale } from "@/lib/i18n";
import { Compass, Target } from "lucide-react";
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
    title: DICTIONARY[locale].nav.about,
    description: DICTIONARY[locale].about.subtitle,
  };
}

export default async function AboutPage({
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
        eyebrow={dict.about.eyebrow}
        title={dict.about.title}
        subtitle={dict.about.subtitle}
      />

      {/* MISSION & VISION */}
      <section className="bg-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-navy/12 bg-surface-muted/60 p-7 border-s-4 border-s-yellow">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-yellow mb-4">
                <Target className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl text-navy">
                {dict.about.missionTitle}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                {dict.about.missionBody}
              </p>
            </div>

            <div className="rounded-2xl border border-navy/12 bg-surface-muted/60 p-7 border-s-4 border-s-sky">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-sky mb-4">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-2xl text-navy">
                {dict.about.visionTitle}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink-muted leading-relaxed">
                {dict.about.visionBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THREE CONNECTED LAYERS */}
      <section className="bg-surface-muted bg-tech-grid-light py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.about.structureEyebrow}
            title={dict.about.structureTitle}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {dict.about.structureCards.map((card, idx) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white border border-navy/12 p-6 shadow-sm flex flex-col"
              >
                <span
                  className={`self-start rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider mb-4 ${
                    idx === 2
                      ? "bg-yellow text-navy"
                      : idx === 1
                        ? "bg-sky text-navy"
                        : "bg-navy text-white"
                  }`}
                >
                  {card.badge}
                </span>
                <h3 className="text-lg font-bold text-navy">{card.title}</h3>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed flex-1">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-14 sm:py-18">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.about.faqEyebrow}
            title={dict.about.faqTitle}
          />
          <div className="mt-8">
            <FaqAccordion items={FAQ_ITEMS} locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
