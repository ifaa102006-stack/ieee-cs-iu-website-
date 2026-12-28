import type { TeamMember } from "@/data/types";

/**
 * IEEE Computer Society — Al-Isra University Chapter Structure.
 * TODO: Fill in officer names for Core Team (Chair, Vice Chair, Secretary) when ready.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {id:"advisor",group:"advisor",name:{en:"Dr. Hamza Al-Shawabkeh",ar:"د. حمزة الشوابكة"},role:{en:"Faculty Advisor",ar:"المشرف الأكاديمي"},department:{en:"Isra University",ar:"جامعة الإسراء"},bio:{en:"Academic guidance for the student chapter.",ar:"الإشراف الأكاديمي على أنشطة الفرع الطلابي."},initials:"HS",accent:"navy"},
  {
    id: "chair",
    group: "core",
    committee: { en: "Core Team", ar: "الفريق الأساسي" },
    name: {
      en: "Ibrahim Awad",
      ar: "إبراهيم عوض",
    },
    role: {
      en: "Chair",
      ar: "رئيس الجمعية",
    },
    department: {
      en: "Core Team • Executive Leadership",
      ar: "Core Team • القيادة التنفيذية",
    },
    bio: {
      en: "Leads chapter strategy, coordinates IEEE Student Branch alignment, and represents IEEE CS IU across campus and national initiatives.",
      ar: "يقود استراتيجية الجمعية وينسّق العمل مع الفرع الطلابي لـ IEEE ويمثل جمعية الحاسوب داخل الجامعة وخارجها.",
    },
    initials: "CH",
    accent: "yellow",
  },
  {
    id: "vice-chair",
    group: "core",
    committee: { en: "Core Team", ar: "الفريق الأساسي" },
    name: {
      en: "Zaid Al-Hader",
      ar: "زيد الحادر",
    },
    role: {
      en: "Vice Chair",
      ar: "نائب رئيس الجمعية",
    },
    department: {
      en: "Core Team • Operations & Committees",
      ar: "Core Team • العمليات واللجان",
    },
    bio: {
      en: "Supports committee coordination, oversees workshop delivery quality, and drives semester execution across teams.",
      ar: "يشرف على تنسيق عمل اللجان ومتابعة جودة الورش والفعاليات وتنفيذ الخطة الفصلية.",
    },
    initials: "VC",
    accent: "sky",
  },
  {
    id: "secretary",
    group: "core",
    committee: { en: "Core Team", ar: "الفريق الأساسي" },
    name: {
      en: "Maysam",
      ar: "ميسم",
    },
    role: {
      en: "Secretary",
      ar: "أمين السر",
    },
    department: {
      en: "Core Team • Documentation & Reporting",
      ar: "Core Team • التوثيق والتقارير",
    },
    bio: {
      en: "Maintains official meeting records, IEEE vTools activity reporting, and internal chapter documentation.",
      ar: "يتولى حفظ محاضر الاجتماعات، وتوثيق الأنشطة في IEEE vTools، وإدارة السجلات الرسمية للفرع.",
    },
    initials: "SC",
    accent: "navy",
  },
  {
    id: "social-media-lead",
    group: "committees",
    committee: { en: "Social Media", ar: "لجنة التواصل الاجتماعي" },
    name: {
      en: "Layan",
      ar: "ليان",
    },
    role: {
      en: "Social Media Lead",
      ar: "قائدة لجنة التواصل الاجتماعي",
    },
    department: {
      en: "Social Media Committee",
      ar: "لجنة Social Media",
    },
    bio: {
      en: "Directs visual campaigns, event coverage, and consistent IEEE CS IU identity across social channels.",
      ar: "تقود الحملات الإعلامية والتغطية البصرية للفعاليات مع الحفاظ على الهوية البصرية الرسمية لـ IEEE CS IU.",
    },
    initials: "LY",
    accent: "yellow",
  },
  {
    id: "membership-lead",
    group: "committees",
    committee: { en: "Membership Development", ar: "لجنة تطوير العضوية" },
    name: {
      en: "Zaid Abu Awwad",
      ar: "زيد أبو عواد",
    },
    role: {
      en: "Membership Development Lead",
      ar: "قائد لجنة تطوير العضوية",
    },
    department: {
      en: "Membership Development Committee",
      ar: "لجنة Membership Development",
    },
    bio: {
      en: "Drives student onboarding, IEEE + Computer Society membership growth, and member engagement across IT majors.",
      ar: "يقود استقطاب الطلبة الجدد، وتنمية عضويات IEEE وجمعية الحاسوب، وتعزيز تفاعل الأعضاء في الكلية.",
    },
    initials: "ZA",
    accent: "sky",
  },
  {
    id: "pr-events-lead",
    group: "committees",
    committee: { en: "Public Relations & Events", ar: "لجنة العلاقات العامة والفعاليات" },
    name: {
      en: "Rania",
      ar: "رانيا",
    },
    role: {
      en: "Public Relations & Events Lead",
      ar: "قائدة لجنة العلاقات العامة والفعاليات",
    },
    department: {
      en: "Public Relations & Events Committee",
      ar: "لجنة Public Relations & Events",
    },
    bio: {
      en: "Coordinates speaker outreach, community partnerships like STEP BY STEP, and flagship campus competitions including IT CLASH and PixelSite.",
      ar: "تنسّق التواصل مع المتحدثين والشراكات التقنية وتنظيم الفعاليات والمسابقات الكبرى مثل IT CLASH و PixelSite.",
    },
    initials: "RN",
    accent: "navy",
  },
  {
    id: "geeks-lead",
    group: "committees",
    committee: { en: "Geeks", ar: "لجنة Geeks التقنية" },
    name: {
      en: "Rama",
      ar: "راما",
    },
    role: {
      en: "Geeks Committee Lead",
      ar: "قائدة لجنة Geeks",
    },
    department: {
      en: "Geeks Technical Committee",
      ar: "لجنة Geeks",
    },
    bio: {
      en: "Leads technical curriculum planning, peer workshops, and hands-on engineering challenges for Al-Isra computing students.",
      ar: "تقود التخطيط التقني للورش واللقاءات العملية وتحديات البرمجة والتطوير لطلبة الحوسبة في جامعة الإسراء.",
    },
    initials: "RM",
    accent: "yellow",
  },
  {
    id: "geeks-member-mohammad",
    group: "committees",
    committee: { en: "Geeks", ar: "لجنة Geeks التقنية" },
    name: {
      en: "Mohammad Nassar",
      ar: "محمد نصار",
    },
    role: {
      en: "Geeks Committee Member",
      ar: "عضو لجنة Geeks",
    },
    department: {
      en: "Geeks Technical Committee",
      ar: "لجنة Geeks",
    },
    bio: {
      en: "Contributes technical facilitation, workshop lab support, and peer mentorship inside the Geeks committee.",
      ar: "يساهم في الإعداد التقني ودعم المختبرات العملية وإرشاد الطلبة ضمن لجنة Geeks.",
    },
    initials: "MN",
    accent: "sky",
  },
  {
    id: "webmaster",
    group: "webmaster",
    committee: { en: "Webmaster", ar: "مسؤول الموقع الإلكتروني" },
    name: {
      en: "Zaid Al-Hader",
      ar: "زيد الحادر",
    },
    role: {
      en: "Webmaster",
      ar: "مسؤول الموقع الإلكتروني (Webmaster)",
    },
    department: {
      en: "Web & Digital Infrastructure",
      ar: "البنية الرقمية والموقع الإلكتروني",
    },
    bio: {
      en: "Maintains the official IEEE CS IU bilingual web portal, event archives, and technical web presence.",
      ar: "يدير الموقع الرسمي ثنائي اللغة لجمعية الحاسوب IU وأرشيف الفعاليات والحضور التقني الرقمي.",
    },
    initials: "ZH",
    accent: "navy",
  },
];
