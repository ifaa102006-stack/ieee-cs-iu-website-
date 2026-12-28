import { BrandButton } from "@/components/ui/BrandButton";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DICTIONARY } from "@/data/dictionary";
import { TEAM_MEMBERS } from "@/data/team";
import type { BrandAccent, Locale, TeamMember } from "@/data/types";
import { isLocale, pick } from "@/lib/i18n";
import { ArrowRight } from "lucide-react";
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
    title: DICTIONARY[locale].nav.team,
    description: DICTIONARY[locale].team.subtitle,
  };
}

const AVATAR_STYLES: Record<BrandAccent, string> = {
  navy: "bg-navy text-yellow border-sky/40",
  yellow: "bg-yellow text-navy border-navy/20",
  sky: "bg-sky text-navy border-navy/20",
};

function MemberCard({ member, locale }: { member: TeamMember; locale: Locale }) {
  return (
    <article className="rounded-2xl border border-navy/12 bg-white p-6 shadow-sm flex flex-col">
      <div className="flex items-center gap-4 mb-4">
        {member.image ? (
          <img
            src={member.image}
            alt={pick(member.name, locale)}
            width={56}
            height={56}
            className="h-14 w-14 rounded-full object-cover border-2 border-sky/40 shrink-0"
          />
        ) : (
          <div
            aria-hidden="true"
            className={`h-14 w-14 rounded-full border-2 flex items-center justify-center font-display text-lg shrink-0 ${AVATAR_STYLES[member.accent]}`}
          >
            {member.initials}
          </div>
        )}
        <div>
          <h3 className="text-base sm:text-lg font-bold text-navy leading-snug">
            {pick(member.name, locale)}
          </h3>
          <p className="text-xs sm:text-sm font-bold text-sky mt-0.5">
            {pick(member.role, locale)}
          </p>
        </div>
      </div>

      <p className="text-xs font-semibold text-navy/65 uppercase tracking-wide mb-2">
        {pick(member.department, locale)}
      </p>
      <p className="text-sm text-ink-muted leading-relaxed flex-1">
        {pick(member.bio, locale)}
      </p>
    </article>
  );
}

export default async function TeamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = DICTIONARY[locale];
  const advisors = TEAM_MEMBERS.filter((m) => m.group === "advisor");
  const executives = TEAM_MEMBERS.filter((m) => m.group === "core");
  const leads = TEAM_MEMBERS.filter((m) => m.group === "committees" || m.group === "webmaster");

  return (
    <>
      <PageHero
        eyebrow={dict.team.eyebrow}
        title={dict.team.title}
        subtitle={dict.team.subtitle}
      />

      {/* FACULTY ADVISOR */}
      <section className="bg-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.team.advisorEyebrow}
            title={dict.team.advisorTitle}
          />
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {advisors.map((member) => (
              <MemberCard key={member.id} member={member} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* EXECUTIVE COMMITTEE */}
      <section className="bg-surface-muted bg-tech-grid-light py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.team.executiveEyebrow}
            title={dict.team.executiveTitle}
          />
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {executives.map((member) => (
              <MemberCard key={member.id} member={member} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* TRACK LEADS */}
      <section className="bg-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.team.leadsEyebrow}
            title={locale==="ar"?"اللجان وفريق الموقع":"Committees and web team"}
          />
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {leads.map((member) => (
              <MemberCard key={member.id} member={member} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* VOLUNTEER / COMMITTEE CALL */}
      <section className="bg-navy bg-tech-grid-dark text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-sky/30 bg-navy-deep/85 p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-3xl text-white">
                {dict.team.openCallTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-white/80">
                {dict.team.openCallBody}
              </p>
            </div>
            <BrandButton href={`/${locale}/join/`} variant="yellow" className="shrink-0">
              <span>{dict.team.openCallCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </BrandButton>
          </div>
        </div>
      </section>
    </>
  );
}
