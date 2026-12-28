import type { Locale } from "@/data/types";

export interface Dictionary {
  brandTag: string;
  nav: {
    home: string;
    about: string;
    tracks: string;
    events: string;
    team: string;
    join: string;
    menuLabel: string;
    closeMenuLabel: string;
    switchLanguage: string;
  };
  home: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    countdownBadge: string;
    countdownPrefix: string;
    countdownDays: string;
    countdownHours: string;
    countdownMinutes: string;
    countdownSeconds: string;
    countdownAction: string;
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsSubtitle: string;
    tracksEyebrow: string;
    tracksTitle: string;
    tracksSubtitle: string;
    tracksViewAll: string;
    eventsEyebrow: string;
    eventsTitle: string;
    eventsSubtitle: string;
    eventsViewAll: string;
    partnersEyebrow: string;
    partnersTitle: string;
    partnersSubtitle: string;
    partnersNote: string;
    joinBannerBadge: string;
    joinBannerTitle: string;
    joinBannerSubtitle: string;
    joinBannerCta: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    missionTitle: string;
    missionBody: string;
    visionTitle: string;
    visionBody: string;
    structureEyebrow: string;
    structureTitle: string;
    structureCards: Array<{ badge: string; title: string; body: string }>;
    faqEyebrow: string;
    faqTitle: string;
  };
  tracks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cadenceLabel: string;
    leadLabel: string;
    exploreTrack: string;
    backToTracks: string;
    overviewTitle: string;
    outcomesTitle: string;
    toolsTitle: string;
    roadmapTitle: string;
    relatedEventsTitle: string;
    noRelatedEvents: string;
    joinTrackCta: string;
  };
  events: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterUpcoming: string;
    filterPast: string;
    filterAllTracks: string;
    emptyState: string;
    upcomingBadge: string;
    pastBadge: string;
    categoryLabels: Record<"workshop" | "competition" | "bootcamp" | "talk", string>;
    formatLabels: Record<"in-person" | "online" | "hybrid", string>;
    viewDetails: string;
    backToEvents: string;
    registerNow: string;
    registrationClosed: string;
    vtoolsLabel: string;
    addToCalendar: string;
    agendaTitle: string;
    prerequisitesTitle: string;
    speakerLabel: string;
    whenLabel: string;
    whereLabel: string;
    seatsLabel: string;
  };
  team: {
    eyebrow: string;
    title: string;
    subtitle: string;
    advisorEyebrow: string;
    advisorTitle: string;
    executiveEyebrow: string;
    executiveTitle: string;
    leadsEyebrow: string;
    leadsTitle: string;
    openCallTitle: string;
    openCallBody: string;
    openCallCta: string;
  };
  join: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepsTitle: string;
    steps: Array<{
      num: string;
      title: string;
      description: string;
      ctaLabel: string;
      hrefKey: "branchJoinForm" | "ieeeCsMembership" | "discord";
    }>;
    benefitsTitle: string;
    benefits: string[];
    contactTitle: string;
    contactSubtitle: string;
    emailLabel: string;
    copyEmail: string;
    copiedEmail: string;
    sendEmail: string;
    campusLabel: string;
    socialsLabel: string;
  };
  footer: {
    tagline: string;
    quickLinksTitle: string;
    tracksTitle: string;
    connectTitle: string;
    copyright: string;
    attribution: string;
  };
}

export const DICTIONARY: Record<Locale, Dictionary> = {
  en: {
    brandTag: "IEEE Computer Society • Al-Isra University",
    nav: {
      home: "Home",
      about: "About",
      tracks: "Tracks",
      events: "Events",
      team: "Team",
      join: "Join Us",
      menuLabel: "Open navigation menu",
      closeMenuLabel: "Close navigation menu",
      switchLanguage: "العربية",
    },
    home: {
      eyebrow: "IEEE COMPUTER SOCIETY • ISRA UNIVERSITY",
      headlineLine1: "BUILD THE",
      headlineLine2: "NEXT IDEA.",
      subheadline:
        "One community. Many ways to create. Join Al-Isra University's student computing chapter for hands-on technical tracks, engineering workshops, and global IEEE competitions.",
      primaryCta: "Join the Chapter",
      secondaryCta: "Explore Events",
      countdownBadge: "NEXT CHAPTER EVENT",
      countdownPrefix: "Starts in",
      countdownDays: "Days",
      countdownHours: "Hrs",
      countdownMinutes: "Min",
      countdownSeconds: "Sec",
      countdownAction: "Event Details",
      pillarsEyebrow: "01 / OUR FOUNDATION",
      pillarsTitle: "One Identity. Different Ideas.",
      pillarsSubtitle:
        "Every project and workshop brings its own creative spark while standing on four shared engineering values.",
      tracksEyebrow: "02 / TECHNICAL TRACKS",
      tracksTitle: "Focused Learning Communities",
      tracksSubtitle:
        "Choose a technical track led by senior student mentors and move from core theory to shipped software.",
      tracksViewAll: "Explore All Tracks",
      eventsEyebrow: "03 / WORKSHOPS & COMPETITIONS",
      eventsTitle: "Upcoming & Recent Sessions",
      eventsSubtitle:
        "Practical labs, coding sprints, and speaker sessions designed for curious minds across campus.",
      eventsViewAll: "View Full Schedule",
      partnersEyebrow: "04 / INSTITUTIONAL ECOSYSTEM",
      partnersTitle: "Anchored at Al-Isra University, Connected Worldwide",
      partnersSubtitle:
        "Operating under the IEEE Al-Isra University Student Branch and the global IEEE Computer Society network.",
      partnersNote:
        "Official partner lockup slots are preserved cleanly for Al-Isra University and IEEE master marks.",
      joinBannerBadge: "THINK BEYOND THE SCREEN.",
      joinBannerTitle: "Ready to ship, compete, and lead with us?",
      joinBannerSubtitle:
        "Open to all Al-Isra University students across Computer Science, Software Engineering, Cybersecurity, and AI.",
      joinBannerCta: "Become a Member",
    },
    about: {
      eyebrow: "ABOUT THE CHAPTER",
      title: "Empowering Student Builders at Al-Isra University",
      subtitle:
        "We connect curiosity with engineering discipline through peer mentorship, real software projects, and IEEE's global computing ecosystem.",
      missionTitle: "Our Mission",
      missionBody:
        "To cultivate an active, inclusive technical community at Al-Isra University where students master practical computing skills, collaborate across disciplines, and represent the university in regional and global IEEE initiatives.",
      visionTitle: "Our Vision",
      visionBody:
        "A campus culture where every computing student graduates with shipped projects, strong problem-solving habits, and meaningful connections across industry and academia.",
      structureEyebrow: "HOW WE FIT TOGETHER",
      structureTitle: "Three Connected Layers",
      structureCards: [
        {
          badge: "GLOBAL SOCIETY",
          title: "IEEE Computer Society",
          body: "The world's premier community for computing professionals, standards, research publications, and global student competitions like IEEEXtreme.",
        },
        {
          badge: "CAMPUS BRANCH",
          title: "IEEE Al-Isra Student Branch",
          body: "Our parent university student branch coordinating multidisciplinary IEEE technical societies and campus-wide engineering events.",
        },
        {
          badge: "OUR CHAPTER",
          title: "IEEE CS IU Chapter",
          body: "The dedicated Computer Society chapter inside Al-Isra University—distinct in identity, focused on software, AI, security, and algorithms.",
        },
      ],
      faqEyebrow: "FREQUENTLY ASKED QUESTIONS",
      faqTitle: "Common Questions About Joining & Participating",
    },
    tracks: {
      eyebrow: "TECHNICAL TRACKS",
      title: "Four Tracks. Clear Progression.",
      subtitle:
        "Each track runs structured sessions, practical labs, and collaborative mini-projects throughout the semester.",
      cadenceLabel: "Cadence",
      leadLabel: "Track Lead",
      exploreTrack: "View Track Roadmap",
      backToTracks: "Back to All Tracks",
      overviewTitle: "Track Overview",
      outcomesTitle: "What You Will Build & Gain",
      toolsTitle: "Core Stack & Tools",
      roadmapTitle: "Semester Learning Roadmap",
      relatedEventsTitle: "Track Workshops & Sessions",
      noRelatedEvents: "New sessions for this track will be announced soon.",
      joinTrackCta: "Join This Track",
    },
    events: {
      eyebrow: "CHAPTER CALENDAR",
      title: "Workshops, Bootcamps & Competitions",
      subtitle:
        "Filter upcoming and past sessions by track, download calendar reminders, and register directly.",
      filterAll: "All Events",
      filterUpcoming: "Upcoming",
      filterPast: "Past Archive",
      filterAllTracks: "All Tracks",
      emptyState: "No events match the current filter. Try switching tracks or status.",
      upcomingBadge: "Upcoming",
      pastBadge: "Completed",
      categoryLabels: {
        workshop: "Workshop",
        competition: "Competition",
        bootcamp: "Bootcamp",
        talk: "Tech Talk",
      },
      formatLabels: {
        "in-person": "On Campus",
        online: "Online",
        hybrid: "Hybrid",
      },
      viewDetails: "View Event & Agenda",
      backToEvents: "Back to All Events",
      registerNow: "Register via Form",
      registrationClosed: "Session Completed",
      vtoolsLabel: "Open on IEEE vTools",
      addToCalendar: "Add to Calendar (.ics)",
      agendaTitle: "Session Agenda",
      prerequisitesTitle: "Prerequisites & What to Bring",
      speakerLabel: "Facilitator / Speaker",
      whenLabel: "Date & Time (Amman)",
      whereLabel: "Location",
      seatsLabel: "Capacity",
    },
    team: {
      eyebrow: "CHAPTER LEADERSHIP",
      title: "The Students Behind IEEE CS IU",
      subtitle:
        "Meet our executive committee, technical track leads, and faculty advisor guiding the chapter forward.",
      advisorEyebrow: "FACULTY SUPPORT",
      advisorTitle: "Chapter Advisor",
      executiveEyebrow: "EXECUTIVE BOARD",
      executiveTitle: "Executive Committee",
      leadsEyebrow: "TECHNICAL MENTORS",
      leadsTitle: "Track Leads",
      openCallTitle: "Want to mentor or organize with us?",
      openCallBody:
        "We welcome active members into organizing committees for workshops, design, media, and track mentorship every semester.",
      openCallCta: "Apply via Join Page",
    },
    join: {
      eyebrow: "JOIN & CONNECT",
      title: "Start Building With IEEE CS IU",
      subtitle:
        "Whether you are attending your first workshop or joining IEEE globally, getting involved takes three simple steps.",
      stepsTitle: "3-Step Membership Path",
      steps: [
        {
          num: "01",
          title: "Register With the IU Chapter",
          description:
            "Fill out our quick Al-Isra chapter onboarding form so we can place you in your preferred technical track.",
          ctaLabel: "Open Chapter Form",
          hrefKey: "branchJoinForm",
        },
        {
          num: "02",
          title: "Activate IEEE + CS Membership (Optional)",
          description:
            "Unlock global IEEE Computer Society perks, digital library discounts, IEEEXtreme eligibility, and officer roles.",
          ctaLabel: "Visit IEEE CS Portal",
          hrefKey: "ieeeCsMembership",
        },
        {
          num: "03",
          title: "Join the Active Community Hub",
          description:
            "Connect with peers, get weekly lab files, ask mentors for code reviews, and never miss a session.",
          ctaLabel: "Join Community Server",
          hrefKey: "discord",
        },
      ],
      benefitsTitle: "Why Join the Chapter?",
      benefits: [
        "Hands-on workshops designed around real industry stacks rather than slide decks.",
        "Team matching and coaching for IEEEXtreme, national CTFs, and student hackathons.",
        "Portfolio-ready team projects, code reviews, and leadership opportunities.",
        "Direct networking with alumni engineers, senior students, and IEEE mentors.",
      ],
      contactTitle: "Direct Contact & Campus Presence",
      contactSubtitle:
        "Have a partnership proposal, speaker inquiry, or student question? Reach our team directly.",
      emailLabel: "Chapter Email",
      copyEmail: "Copy Email",
      copiedEmail: "Copied!",
      sendEmail: "Send Email",
      campusLabel: "Campus Location",
      socialsLabel: "Official Channels",
    },
    footer: {
      tagline: "One community. Many ways to create. Think beyond the screen.",
      quickLinksTitle: "Chapter",
      tracksTitle: "Technical Tracks",
      connectTitle: "Connect",
      copyright: "IEEE Computer Society — Al-Isra University Student Branch Chapter.",
      attribution: "Distinct IEEE CS IU Visual Identity • Built for Al-Isra University students.",
    },
  },
  ar: {
    brandTag: "جمعية الحاسوب IEEE • جامعة الإسراء",
    nav: {
      home: "الرئيسية",
      about: "عن الفرع",
      tracks: "المسارات",
      events: "الفعاليات",
      team: "الفريق",
      join: "انضم إلينا",
      menuLabel: "فتح قائمة التنقل",
      closeMenuLabel: "إغلاق قائمة التنقل",
      switchLanguage: "English",
    },
    home: {
      eyebrow: "جمعية الحاسوب IEEE • جامعة الإسراء",
      headlineLine1: "اصنع",
      headlineLine2: "الفكرة القادمة.",
      subheadline:
        "مجتمع واحد وطرق لا حصر لها للإبداع. انضم إلى فرع جمعية الحاسوب في جامعة الإسراء للمشاركة في مسارات تقنية عملية، وورش هندسية، ومنافسات IEEE العالمية.",
      primaryCta: "انضم إلى الجمعية",
      secondaryCta: "استكشف الفعاليات",
      countdownBadge: "الفعالية القادمة",
      countdownPrefix: "تبدأ خلال",
      countdownDays: "يوم",
      countdownHours: "ساعة",
      countdownMinutes: "دقيقة",
      countdownSeconds: "ثانية",
      countdownAction: "تفاصيل الفعالية",
      pillarsEyebrow: "01 / ركائزنا",
      pillarsTitle: "هوية واحدة، وأفكار متجددة.",
      pillarsSubtitle:
        "كل مشروع وفعالية يحمل فكرته الخاصة مع التزامنا بأربع قيم هندسية وتنظيمية مشتركة.",
      tracksEyebrow: "02 / المسارات التقنية",
      tracksTitle: "مجتمعات تعلم متخصصة",
      tracksSubtitle:
        "اختر المسار الذي يوافق شغفك بإشراف طلبة متميزين وانتقل من الأساس النظري إلى بناء مشاريع حقيقية.",
      tracksViewAll: "عرض كل المسارات",
      eventsEyebrow: "03 / الورش والمنافسات",
      eventsTitle: "الفعاليات القادمة والسابقة",
      eventsSubtitle:
        "مختبرات تطبيقية، وتحديات برمجية، وجلسات معرفية مصممة لطلبة تكنولوجيا المعلومات في الجامعة.",
      eventsViewAll: "جدول الفعاليات الكامل",
      partnersEyebrow: "04 / المنظومة المؤسسية",
      partnersTitle: "انطلاقة من جامعة الإسراء، وامتداد عالمي",
      partnersSubtitle:
        "نعمل تحت مظلة الفرع الطلابي لـ IEEE في جامعة الإسراء وبالتكامل مع جمعية الحاسوب العالمية IEEE Computer Society.",
      partnersNote:
        "تُحفظ أماكن مخصصة للشعارات الرسمية لكل من جامعة الإسراء و IEEE بدقة كاملة ودون أي تعديل.",
      joinBannerBadge: "فكّر لما وراء الشاشة.",
      joinBannerTitle: "مستعد للتعلم والبناء والقيادة معنا؟",
      joinBannerSubtitle:
        "الباب مفتوح لجميع طلبة جامعة الإسراء في تخصصات علم الحاسوب، هندسة البرمجيات، الأمن السيبراني، والذكاء الاصطناعي.",
      joinBannerCta: "قدّم للانضمام الآن",
    },
    about: {
      eyebrow: "عن جمعية الحاسوب",
      title: "تمكين بُناة التقنية في جامعة الإسراء",
      subtitle:
        "نربط الشغف الطلابي بالانضباط الهندسي عبر الإرشاد الأقراني، والمشاريع البرمجية الواقعية، وشبكة IEEE العالمية.",
      missionTitle: "رسالتنا",
      missionBody:
        "بناء مجتمع تقني نشط وشامل في جامعة الإسراء يمكّن الطلبة من إتقان المهارات العملية، والعمل بروح الفريق، وتمثيل الجامعة في المسابقات والفعاليات المحلية والدولية.",
      visionTitle: "رؤيتنا",
      visionBody:
        "بيئة جامعية يتخرج منها طالب الحوسبة بمشاريع حقيقية، وعقلية تحليلية قوية، وشبكة علاقات فاعلة مع الخريجين وسوق العمل.",
      structureEyebrow: "الهيكل والتكامل",
      structureTitle: "ثلاث مستويات مترابطة",
      structureCards: [
        {
          badge: "الجمعية العالمية",
          title: "IEEE Computer Society",
          body: "أكبر مجتمع عالمي لمتخصصي الحوسبة وهندسة البرمجيات، والمصدر للمعايير التقنية ومسابقات مثل IEEEXtreme.",
        },
        {
          badge: "الفرع الجامعي",
          title: "فرع IEEE الطلابي — جامعة الإسراء",
          body: "المظلة الطلابية الأم في الجامعة التي تنسق عمل الجمعيات التقنية المتخصصة والفعاليات الهندسية الكبرى.",
        },
        {
          badge: "فرعنا التخصصي",
          title: "جمعية الحاسوب IEEE CS IU",
          body: "الجمعية الطلابية المتخصصة بالحوسبة داخل جامعة الإسراء بهوية بصرية مستقلة وتركيز عميق على البرمجيات والذكاء والأمن والخوارزميات.",
        },
      ],
      faqEyebrow: "الأسئلة الشائعة",
      faqTitle: "إجابات سريعة حول الانضمام والمشاركة",
    },
    tracks: {
      eyebrow: "المسارات التقنية",
      title: "أربعة مسارات بخطوات واضحة",
      subtitle:
        "يقدم كل مسار جلسات دورية، وتطبيقات عملية، ومشاريع جماعية طوال الفصل الدراسي.",
      cadenceLabel: "الوتيرة",
      leadLabel: "قائد المسار",
      exploreTrack: "عرض خارطة المسار",
      backToTracks: "العودة إلى المسارات",
      overviewTitle: "نظرة عامة على المسار",
      outcomesTitle: "ماذا ستبني وتكتسب؟",
      toolsTitle: "الأدوات والتقنيات الأساسية",
      roadmapTitle: "خارطة التعلم الفصلية",
      relatedEventsTitle: "ورش وجلسات هذا المسار",
      noRelatedEvents: "سيتم الإعلان عن الجلسات القادمة لهذا المسار قريباً.",
      joinTrackCta: "انضم إلى هذا المسار",
    },
    events: {
      eyebrow: "أجندة الفعاليات",
      title: "الورش، المعسكرات، والمسابقات",
      subtitle:
        "صفّ الفعاليات القادمة والسابقة حسب المسار، واحفظ الموعد في تقويمك بضغطة واحدة.",
      filterAll: "جميع الفعاليات",
      filterUpcoming: "القادمة",
      filterPast: "الأرشيف السابق",
      filterAllTracks: "جميع المسارات",
      emptyState: "لا توجد فعاليات مطابقة للفلتر الحالي. جرّب تغيير المسار أو الحالة.",
      upcomingBadge: "قادمة",
      pastBadge: "منتهية",
      categoryLabels: {
        workshop: "ورشة عمل",
        competition: "مسابقة",
        bootcamp: "معسكر تدريبي",
        talk: "جلسة حوارية",
      },
      formatLabels: {
        "in-person": "داخل الحرم",
        online: "عن بُعد",
        hybrid: "مدمج",
      },
      viewDetails: "عرض التفاصيل والأجندة",
      backToEvents: "العودة إلى الفعاليات",
      registerNow: "التسجيل عبر النموذج",
      registrationClosed: "انتهت الفعالية",
      vtoolsLabel: "عرض عبر IEEE vTools",
      addToCalendar: "إضافة إلى التقويم (.ics)",
      agendaTitle: "برنامج الجلسة",
      prerequisitesTitle: "المتطلبات المسبقة وما تحتاجه",
      speakerLabel: "المتحدث / المدرب",
      whenLabel: "التاريخ والوقت (عمّان)",
      whereLabel: "المكان",
      seatsLabel: "السعة",
    },
    team: {
      eyebrow: "قيادة الفرع",
      title: "الطلبة خلف جمعية الحاسوب IU",
      subtitle:
        "تعرّف على الهيئة الإدارية وقادة المسارات التقنية والمشرف الأكاديمي للفرع.",
      advisorEyebrow: "الدعم الأكاديمي",
      advisorTitle: "المشرف الأكاديمي",
      executiveEyebrow: "الهيئة الإدارية",
      executiveTitle: "اللجنة التنفيذية",
      leadsEyebrow: "الإرشاد التقني",
      leadsTitle: "قادة المسارات",
      openCallTitle: "هل ترغب في التطوع أو التنظيم معنا؟",
      openCallBody:
        "نفتح الباب كل فصل دراسي لانضمام أعضاء فاعلين في لجان التنظيم والتصميم والإعلام والإرشاد التقني.",
      openCallCta: "تعرّف على خطوات الانضمام",
    },
    join: {
      eyebrow: "الانضمام والتواصل",
      title: "ابدأ رحلتك مع جمعية الحاسوب IU",
      subtitle:
        "سواء كنت تحضر أول ورشة لك أو تنضم إلى شبكة IEEE العالمية، المشاركة تبدأ بثلاث خطوات واضحة.",
      stepsTitle: "خطوات الانضمام الثلاث",
      steps: [
        {
          num: "01",
          title: "التسجيل في فرع جامعة الإسراء",
          description:
            "املأ نموذج التسجيل الطلابي لنتمكن من توجيهك إلى المسار التقني المناسب لمستواك واهتماماتك.",
          ctaLabel: "فتح نموذج التسجيل",
          hrefKey: "branchJoinForm",
        },
        {
          num: "02",
          title: "تفعيل عضوية IEEE + CS العالمية (اختياري)",
          description:
            "احصل على مزايا جمعية الحاسوب العالمية، وإمكانية المشاركة الرسمية في IEEEXtreme والأدوار القيادية.",
          ctaLabel: "زيارة بوابة IEEE CS",
          hrefKey: "ieeeCsMembership",
        },
        {
          num: "03",
          title: "دخول مجتمع الأعضاء التفاعلي",
          description:
            "تواصل مع الزملاء، واحصل على ملفات الورش الأسبوعية، وشارك في مراجعات الأكواد والمشاريع.",
          ctaLabel: "دخول مجتمع الأعضاء",
          hrefKey: "discord",
        },
      ],
      benefitsTitle: "لماذا تنضم إلينا؟",
      benefits: [
        "ورش عملية تركز على التقنيات الفعلية في سوق العمل لا على العروض النظرية فقط.",
        "تشكيل فرق وتدريب مستمر لمسابقات IEEEXtreme وتحديات الأمن السيبراني والهاكاثونات.",
        "بناء مشاريع حقيقية تضاف إلى سيرتك المهنية مع فرص قيادة وتنظيم طلابي.",
        "تواصل مباشر مع الخريجين المتميزين والطلبة المتقدمين ومرشدي IEEE.",
      ],
      contactTitle: "التواصل المباشر والموقع الجامعي",
      contactSubtitle:
        "هل لديك فكرة تعاون، أو دعوة متحدث، أو استفسار طلابي؟ تواصل مع فريقنا مباشرة.",
      emailLabel: "البريد الإلكتروني للفرع",
      copyEmail: "نسخ البريد",
      copiedEmail: "تم النسخ!",
      sendEmail: "إرسال رسالة",
      campusLabel: "الموقع في الجامعة",
      socialsLabel: "القنوات الرسمية",
    },
    footer: {
      tagline: "مجتمع واحد. طرق لا حصر لها للإبداع. فكّر لما وراء الشاشة.",
      quickLinksTitle: "الجمعية",
      tracksTitle: "المسارات التقنية",
      connectTitle: "تواصل معنا",
      copyright: "جمعية الحاسوب IEEE — الفرع الطلابي في جامعة الإسراء.",
      attribution: "الهوية البصرية الرسمية لجمعية الحاسوب IU • مصمم لطلبة جامعة الإسراء.",
    },
  },
};
