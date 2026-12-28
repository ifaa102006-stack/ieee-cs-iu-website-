import { CopyEmailButton } from "@/components/interactive/CopyEmailButton";
import { BrandButton } from "@/components/ui/BrandButton";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DICTIONARY } from "@/data/dictionary";
import { SITE_CONFIG } from "@/data/site";
import { isLocale, pick } from "@/lib/i18n";
import { CheckCircle2, ExternalLink, Mail, MapPin } from "lucide-react";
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
    title: DICTIONARY[locale].nav.join,
    description: DICTIONARY[locale].join.subtitle,
  };
}

export default async function JoinPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = DICTIONARY[locale];
  const socials = [
    { name: "Instagram", href: SITE_CONFIG.links.instagram },
    { name: "LinkedIn", href: SITE_CONFIG.links.linkedin },
    { name: "GitHub", href: SITE_CONFIG.links.github },
    { name: "Discord", href: SITE_CONFIG.links.discord },
    { name: "IEEE vTools", href: SITE_CONFIG.links.vtoolsPortal },
  ];

  return (
    <>
      <PageHero
        eyebrow={dict.join.eyebrow}
        title={dict.join.title}
        subtitle={dict.join.subtitle}
      />

      {/* 3-STEP MEMBERSHIP PATH */}
      <section className="bg-surface-muted bg-tech-grid-light py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={dict.join.eyebrow}
            title={dict.join.stepsTitle}
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {dict.join.steps.map((step, idx) => (
              <div
                key={step.num}
                className="rounded-2xl bg-white border border-navy/12 p-6 sm:p-7 shadow-sm flex flex-col border-t-4 border-t-navy"
              >
                <span
                  className={`font-display text-3xl mb-3 ${
                    idx === 0
                      ? "text-yellow"
                      : idx === 1
                        ? "text-sky"
                        : "text-navy"
                  }`}
                >
                  {step.num}
                </span>
                <h3 className="text-lg font-bold text-navy">{step.title}</h3>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed flex-1">
                  {step.description}
                </p>
                <div className="mt-6 pt-4 border-t border-surface-muted">
                  <BrandButton
                    href={SITE_CONFIG.links[step.hrefKey]}
                    external
                    variant={idx === 0 ? "yellow" : idx === 1 ? "sky" : "navy"}
                    className="w-full"
                  >
                    <span>{step.ctaLabel}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </BrandButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS & DIRECT CONTACT */}
      <section className="bg-white py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 rounded-2xl bg-navy text-white p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-full bg-yellow px-3 py-1 text-xs font-bold text-navy uppercase tracking-wider mb-4">
                IEEE CS IU
              </span>
              <h2 className="font-display text-2xl sm:text-3xl text-white mb-6">
                {dict.join.benefitsTitle}
              </h2>
              <ul className="space-y-4">
                {dict.join.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm sm:text-base text-white/90">
                    <CheckCircle2
                      className="h-5 w-5 text-yellow shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 flex items-center gap-3">
              <img
                src="/brand/cs-iu-sticker.png"
                alt={dict.brandTag}
                width={52}
                height={52}
                className="h-12 w-12 rounded-full object-cover border border-sky/40 shrink-0"
              />
              <p className="text-xs text-white/75">{dict.footer.tagline}</p>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-navy/12 bg-surface-muted/60 p-7 sm:p-9 space-y-6">
            <div>
              <h2 className="font-display text-2xl text-navy">
                {dict.join.contactTitle}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-ink-muted">
                {dict.join.contactSubtitle}
              </p>
            </div>

            <div className="rounded-xl bg-white border border-navy/10 p-5 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky">
                <Mail className="h-4 w-4 text-navy" aria-hidden="true" />
                <span>{dict.join.emailLabel}</span>
              </div>
              <p className="text-base sm:text-lg font-bold text-navy break-all">
                {SITE_CONFIG.email}
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <CopyEmailButton
                  email={SITE_CONFIG.email}
                  copyLabel={dict.join.copyEmail}
                  copiedLabel={dict.join.copiedEmail}
                />
                <BrandButton
                  href={`mailto:${SITE_CONFIG.email}`}
                  variant="navy"
                  className="px-4 py-2.5 text-xs sm:text-sm"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{dict.join.sendEmail}</span>
                </BrandButton>
              </div>
            </div>

            <div className="rounded-xl bg-white border border-navy/10 p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky">
                <MapPin className="h-4 w-4 text-navy" aria-hidden="true" />
                <span>{dict.join.campusLabel}</span>
              </div>
              <p className="text-sm font-semibold text-navy">
                {pick(SITE_CONFIG.campusAddress, locale)}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-navy mb-3">
                {dict.join.socialsLabel}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-navy/15 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-navy hover:border-sky hover:bg-sky-soft transition-colors"
                  >
                    <span>{social.name}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
