import type { Bilingual } from "@/data/types";

/**
 * Central site configuration and editable external links.
 * TODO: Replace the 3 placeholder values below with your official chapter email,
 * Instagram URL, and live Membership Form / IEEE vTools registration URL.
 */
export const SITE_CONFIG = {
  chapterShortName: "IEEE CS IU",
  chapterName: {
    en: "IEEE Computer Society — Al-Isra University",
    ar: "جمعية الحاسوب IEEE — جامعة الإسراء",
  } satisfies Bilingual,
  universityName: {
    en: "Al-Isra University",
    ar: "جامعة الإسراء",
  } satisfies Bilingual,
  cityCountry: {
    en: "Amman, Jordan",
    ar: "عمّان، الأردن",
  } satisfies Bilingual,
  campusAddress: {
    en: "Faculty of Information Technology, Al-Isra University, Airport Rd, Amman",
    ar: "كلية تكنولوجيا المعلومات، جامعة الإسراء، طريق المطار، عمّان",
  } satisfies Bilingual,
  // TODO: Replace with official chapter email address
  email: "cs@ieee-iu.org",
  links: {
    branchJoinForm: "https://docs.google.com/forms/d/1CnVj-7b72lXG3Bg_AMa1EU8ClBlAXmUn2u-e7a9Dgoc/viewform",
    ieeeMembership: "https://www.ieee.org/membership/join/index.html",
    ieeeCsMembership: "https://www.computer.org/membership",
    vtoolsPortal: "https://events.vtools.ieee.org/",
    // TODO: Replace with official IEEE CS IU Instagram URL
    instagram: "https://www.instagram.com/ieee.cs.iu/",
    linkedin: "https://www.linkedin.com/company/ieee-computer-society-iu/",
    github: "https://github.com/",
    discord: "https://events.vtools.ieee.org/",
  },
  stats: [
    {
      value: "50",
      label: { en: "PixelSite 2.0 Teams", ar: "فريقاً في PixelSite 2.0" },
    },
    {
      value: "16",
      label: { en: "IT CLASH Teams", ar: "فريقاً في IT CLASH" },
    },
    {
      value: "8",
      label: { en: "Participating Majors", ar: "تخصصات مشاركة" },
    },
    {
      value: "4",
      label: { en: "Technical Tracks", ar: "مسارات تقنية" },
    },
  ],
  pillars: [
    {
      num: "01",
      title: { en: "Consistency", ar: "ثبات الهوية" },
      detail: {
        en: "A recognizable technical standard across every workshop, track, and campus initiative.",
        ar: "معيار تقني وتنظيمي ثابت في كل ورشة عمل ومسار ومبادرة طلابية.",
      },
    },
    {
      num: "02",
      title: { en: "Creativity", ar: "الإبداع" },
      detail: {
        en: "Hands-on engineering sprints and original student ideas built beyond classroom slides.",
        ar: "تحديات هندسية عملية وأفكار طلابية مبتكرة تتجاوز الإطار النظري.",
      },
    },
    {
      num: "03",
      title: { en: "Clarity", ar: "الوضوح" },
      detail: {
        en: "Structured learning roadmaps that help first-year and senior students grow step by step.",
        ar: "خرائط تعلم واضحة تساعد طلبة السنة الأولى والخريجين على التطور خطوة بخطوة.",
      },
    },
    {
      num: "04",
      title: { en: "Balance", ar: "التوازن" },
      detail: {
        en: "Bridging academic fundamentals, modern software craft, and global IEEE community impact.",
        ar: "موازنة بين الأساس الأكاديمي، مهارات الصناعة الحديثة، وشبكة IEEE العالمية.",
      },
    },
  ],
} as const;
