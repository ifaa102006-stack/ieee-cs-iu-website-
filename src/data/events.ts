import type { ChapterEvent } from "@/data/types";

/**
 * Real IEEE Computer Society — Al-Isra University events and competitions.
 * Note: Exact dates use `dateDisplay` until official calendar dates are added to `startIso`/`endIso`.
 */
export const EVENTS: ChapterEvent[] = [
  {
    slug: "it-clash",
    status: "past",
    category: "competition",
    trackSlug: "competitive-programming",
    title: {
      en: "IT CLASH — 2-Day Multidisciplinary Tech Competition",
      ar: "IT CLASH — مسابقة تقنية ليومين",
    },
    summary: {
      en: "A flagship 2-day technical competition at Al-Isra University bringing together 16 competing teams across 8 academic majors.",
      ar: "مسابقة تقنية امتدت ليومين في جامعة الإسراء بمشاركة 16 فريقاً طلابياً من 8 تخصصات مختلفة.",
    },
    description: {
      en: "IT CLASH challenged 16 student teams representing 8 distinct majors over two consecutive days of technical problem-solving, rapid prototyping, and cross-disciplinary collaboration on campus.",
      ar: "جمعت مسابقة IT CLASH نحو 16 فريقاً يمثلون 8 تخصصات أكاديمية على مدار يومين متتاليين من التحديات التقنية وحل المشكلات والعمل الجماعي داخل الحرم الجامعي.",
    },
    startIso: "2026-11-12T09:00:00+03:00",
    endIso: "2026-11-13T16:00:00+03:00",
    dateDisplay: {
      en: "2-Day Campus Competition",
      ar: "مسابقة لمدة يومين",
    },
    location: {
      en: "Al-Isra University Campus, Amman",
      ar: "جامعة الإسراء، عمّان",
    },
    format: "in-person",
    seatsLabel: {
      en: "16 Teams • 8 Majors",
      ar: "16 فريقاً • 8 تخصصات",
    },
    speaker: {
      name: {
        en: "IEEE CS IU Organizing Team",
        ar: "اللجنة التنظيمية — IEEE CS IU",
      },
      title: {
        en: "PR & Events + Geeks Committees",
        ar: "لجنتا العلاقات العامة والفعاليات و Geeks",
      },
    },
    prerequisites: {
      en: [
        "Cross-major team formation across 8 participating disciplines.",
        "2-day on-campus technical challenge participation.",
      ],
      ar: [
        "تكوين فرق طلابية متنوعة من 8 تخصصات مشاركة.",
        "المشاركة الحضورية الكاملة على مدار يومي المسابقة.",
      ],
    },
    agenda: [
      {
        time: "Day 1",
        title: {
          en: "Kickoff, Team Briefing & Technical Rounds",
          ar: "الافتتاح وتوزيع التحديات والجولات الأولى",
        },
        detail: {
          en: "16 teams from 8 majors tackled initial technical rounds and timed engineering challenges.",
          ar: "انطلاق 16 فريقاً من 8 تخصصات في الجولات التقنية الأولى والتحديات الموقوتة.",
        },
      },
      {
        time: "Day 2",
        title: {
          en: "Final Round, Judging & Winners Recognition",
          ar: "الجولة النهائية والتحكيم وتكريم الفائزين",
        },
        detail: {
          en: "Final evaluations, technical presentations, and recognition of top-performing teams.",
          ar: "التقييم النهائي وعروض الفرق وتكريم الفرق الفائزة.",
        },
      },
    ],
    registrationUrl: "https://events.vtools.ieee.org/",
    vtoolsUrl: "https://events.vtools.ieee.org/",
  },
  {
    slug: "pixelsite-2-0",
    status: "past",
    category: "competition",
    trackSlug: "fullstack-cloud",
    title: {
      en: "PixelSite 2.0 — Web Design & Development Competition",
      ar: "PixelSite 2.0 — مسابقة تصميم وتطوير الويب",
    },
    summary: {
      en: "Competitive web building challenge featuring 50 participating teams, advancing 10 finalists to crown 3 winning teams.",
      ar: "مسابقة ويب كبرى شهدت مشاركة 50 فريقاً، تأهل منها 10 فرق للنهائيات وتُوّجت 3 فرق فائزة.",
    },
    description: {
      en: "PixelSite 2.0 united 50 student web teams to design and implement functional, responsive web experiences. Following structured evaluation rounds, 10 finalist teams pitched their work before crowning the top 3 winners.",
      ar: "استقطبت مسابقة PixelSite 2.0 نحو 50 فريقاً لتصميم وبناء مواقع ويب إبداعية ومتجاوبة. وبعد مراحل التصفية والتحكيم، تأهل 10 فرق إلى المرحلة النهائية ليُتوّج 3 فائزين بالمراكز الأولى.",
    },
    startIso: "2026-10-18T10:00:00+03:00",
    endIso: "2026-10-18T17:00:00+03:00",
    dateDisplay: {
      en: "50 Teams → 10 Finalists → 3 Winners",
      ar: "50 فريقاً ← 10 نهائيين ← 3 فائزين",
    },
    location: {
      en: "Al-Isra University, Amman",
      ar: "جامعة الإسراء، عمّان",
    },
    format: "in-person",
    seatsLabel: {
      en: "50 Teams • 10 Finalists • 3 Winners",
      ar: "50 فريقاً • 10 نهائيين • 3 فائزين",
    },
    speaker: {
      name: {
        en: "IEEE CS IU Web & Judging Committee",
        ar: "لجنة التحكيم والتنظيم — IEEE CS IU",
      },
      title: {
        en: "UI/UX & Frontend Engineering Evaluation",
        ar: "تقييم واجهات المستخدم وهندسة الويب",
      },
    },
    prerequisites: {
      en: [
        "Original frontend/web implementation built by the competing team.",
        "Live pitch and responsiveness review for top 10 finalists.",
      ],
      ar: [
        "بناء موقع ويب متكامل بأيدي أعضاء الفريق المشارك.",
        "عرض حي وتقييم التجاوب وجودة التصميم للمتأهلين العشرة.",
      ],
    },
    agenda: [
      {
        time: "Stage 1",
        title: {
          en: "50-Team Submission & Screening",
          ar: "مشاركة وتصفية 50 فريقاً",
        },
        detail: {
          en: "All 50 competing web projects evaluated on visual clarity, usability, and clean implementation.",
          ar: "تقييم مشاريع الفرق الخمسين وفق وضوح التصميم وتجربة المستخدم وجودة الكود.",
        },
      },
      {
        time: "Finals",
        title: {
          en: "Top 10 Finalists Showcase & Top 3 Winners",
          ar: "نهائيات الفرق العشرة وإعلان الفائزين الثلاثة",
        },
        detail: {
          en: "10 finalist teams presented live demos before the judging panel selected the top 3 winners.",
          ar: "قدّمت الفرق العشرة المتأهلة عروضها أمام لجنة التحكيم لاختيار الفائزين الثلاثة.",
        },
      },
    ],
    registrationUrl: "https://events.vtools.ieee.org/",
    vtoolsUrl: "https://events.vtools.ieee.org/",
  },
  {
    slug: "flutter-dart-workshop",
    status: "past",
    category: "workshop",
    trackSlug: "fullstack-cloud",
    title: {
      en: "Flutter & Dart Workshop with Eng. Anas & STEP BY STEP",
      ar: "ورشة Flutter & Dart مع المهندس أنس و STEP BY STEP",
    },
    summary: {
      en: "Practical cross-platform mobile development workshop delivered in collaboration with Eng. Anas and STEP BY STEP.",
      ar: "ورشة عمل تطبيقية لتطوير تطبيقات الهواتف متعددة المنصات بالتعاون مع المهندس أنس وفريق STEP BY STEP.",
    },
    description: {
      en: "Delivered alongside Eng. Anas and STEP BY STEP, this hands-on session introduced students to Dart fundamentals, Flutter widget composition, responsive mobile layouts, and practical state flow.",
      ar: "قدّمت هذه الورشة بالتعاون مع المهندس أنس ومبادرة STEP BY STEP مدخلاً عملياً لأساسيات لغة Dart، وبناء الواجهات في Flutter، وتنسيق التطبيقات المتجاوبة.",
    },
    startIso: "2026-09-25T13:00:00+03:00",
    endIso: "2026-09-25T16:00:00+03:00",
    dateDisplay: {
      en: "Technical Mobile Workshop",
      ar: "ورشة تقنية في تطوير التطبيقات",
    },
    location: {
      en: "Al-Isra University, Amman",
      ar: "جامعة الإسراء، عمّان",
    },
    format: "in-person",
    seatsLabel: {
      en: "In Collaboration with STEP BY STEP",
      ar: "بالتعاون مع STEP BY STEP",
    },
    speaker: {
      name: {
        en: "Eng. Anas • STEP BY STEP",
        ar: "المهندس أنس • STEP BY STEP",
      },
      title: {
        en: "Mobile App Development Speaker",
        ar: "محاضر ومدرب تطوير تطبيقات الهواتف",
      },
    },
    prerequisites: {
      en: [
        "Basic programming concepts (variables, loops, functions).",
        "Interest in cross-platform mobile engineering with Flutter & Dart.",
      ],
      ar: [
        "معرفة مبادئ البرمجة الأساسية.",
        "شغف ببناء تطبيقات الهواتف عبر Flutter و Dart.",
      ],
    },
    agenda: [
      {
        time: "Part 1",
        title: {
          en: "Dart Language Essentials",
          ar: "أساسيات لغة Dart",
        },
        detail: {
          en: "Types, null safety, classes, and async patterns for Flutter apps.",
          ar: "أنواع البيانات والأصناف والتعامل مع البرمجة غير المتزامنة.",
        },
      },
      {
        time: "Part 2",
        title: {
          en: "Building Flutter UI Widgets",
          ar: "بناء واجهات Flutter التفاعلية",
        },
        detail: {
          en: "Live widget tree walkthrough, layout composition, and navigation.",
          ar: "تطبيق عملي لبناء شجرة العناصر والتنقل بين الشاشات.",
        },
      },
    ],
    registrationUrl: "https://events.vtools.ieee.org/",
    vtoolsUrl: "https://events.vtools.ieee.org/",
  },
  {
    slug: "web-development-mohammad-al-momani",
    status: "past",
    category: "workshop",
    trackSlug: "fullstack-cloud",
    title: {
      en: "Web Development Workshop with Eng. Mohammad Al-Momani",
      ar: "ورشة Web Development مع المهندس محمد المومني",
    },
    summary: {
      en: "Hands-on web engineering workshop led by Eng. Mohammad Al-Momani covering modern frontend structure and practical development workflows.",
      ar: "ورشة عملية في تطوير الويب قدّمها المهندس محمد المومني حول أساسيات بناء المواقع الحديثة وأساليب التطوير الواقعية.",
    },
    description: {
      en: "Led by Eng. Mohammad Al-Momani, this session guided Al-Isra University students through modern web architecture, clean semantic markup, responsive styling, and building real web interfaces ready for competitions like PixelSite.",
      ar: "تعرّف طلبة جامعة الإسراء خلال الورشة مع المهندس محمد المومني على أساسيات هيكلة الويب الحديثة، والتنسيق المتجاوب، وبناء واجهات ويب عملية تؤهلهم للمشاريع والمسابقات.",
    },
    startIso: "2026-11-25T10:00:00+03:00",
    endIso: "2026-11-25T12:00:00+03:00",
    dateDisplay: {
      en: "25 November 2026",
      ar: "٢٥ نوفمبر ٢٠٢٦",
    },
    location: {
      en: "Faculty of Business, Room 1127",
      ar: "كلية الأعمال، قاعة ١١٢٧",
    },
    format: "in-person",
    seatsLabel: {
      en: "Open Student Session",
      ar: "جلسة طلابية مفتوحة",
    },
    speaker: {
      name: {
        en: "Eng. Mohammad Al-Momani",
        ar: "المهندس محمد المومني",
      },
      title: {
        en: "Web Development Instructor",
        ar: "مدرب ومتخصص في تطوير الويب",
      },
    },
    prerequisites: {
      en: [
        "Open to beginners and intermediate web builders.",
        "Laptop with a modern code editor and browser.",
      ],
      ar: [
        "مناسبة للمبتدئين والمهتمين بتطوير الويب.",
        "حاسوب محمول مع محرر أكواد ومتصفح حديث.",
      ],
    },
    agenda: [
      {
        time: "Part 1",
        title: {
          en: "Modern Web Foundations & Clean Layout",
          ar: "أساسيات بناء وتنسيق صفحات الويب الحديثة",
        },
        detail: {
          en: "Semantic structure, responsive breakpoints, and component thinking.",
          ar: "البنية الدلالية والتجاوب مع مختلف أحجام الشاشات.",
        },
      },
      {
        time: "Part 2",
        title: {
          en: "Practical Build Walkthrough",
          ar: "تطبيق عملي مباشر",
        },
        detail: {
          en: "Live coding demonstration and Q&A on web engineering paths.",
          ar: "بناء واجهة عملية خطوة بخطوة مع فقرة نقاش وأسئلة الطلبة.",
        },
      },
    ],
    registrationUrl: "https://events.vtools.ieee.org/",
    vtoolsUrl: "https://events.vtools.ieee.org/",
  },
  {
    slug: "ieee-jordan-cybersecurity-challenge-2",
    status: "past",
    category: "competition",
    trackSlug: "cybersecurity",
    title: {
      en: "IEEE Jordan Cybersecurity Challenge 2.0 Participation",
      ar: "مشاركة الفريق في IEEE Jordan Cybersecurity Challenge 2.0",
    },
    summary: {
      en: "IEEE CS IU represented Al-Isra University at the IEEE Jordan Cybersecurity Challenge 2.0 hosted at University of Petra.",
      ar: "تمثيل جمعية الحاسوب في جامعة الإسراء ضمن منافسات تحدي IEEE الأردن للأمن السيبراني 2.0 في جامعة البترا.",
    },
    description: {
      en: "Our student cybersecurity delegation competed in the IEEE Jordan Cybersecurity Challenge 2.0 at the University of Petra, tackling hands-on security scenarios alongside top IEEE student teams across Jordan.",
      ar: "شارك فريقنا الطلابي في منافسات IEEE Jordan Cybersecurity Challenge 2.0 التي استضافتها جامعة البترا، حيث خاض الفريق تحديات أمن سيبراني عملية إلى جانب نخبة من فرق IEEE الجامعية في الأردن.",
    },
    startIso: "2026-08-20T09:00:00+03:00",
    endIso: "2026-08-20T17:00:00+03:00",
    dateDisplay: {
      en: "Hosted at University of Petra",
      ar: "استضافة جامعة البترا",
    },
    location: {
      en: "University of Petra, Amman, Jordan",
      ar: "جامعة البترا، عمّان، الأردن",
    },
    format: "in-person",
    seatsLabel: {
      en: "Al-Isra University Representative Team",
      ar: "الفريق الممثل لجامعة الإسراء",
    },
    speaker: {
      name: {
        en: "IEEE CS IU Cybersecurity Team",
        ar: "فريق الأمن السيبراني — IEEE CS IU",
      },
      title: {
        en: "Competing Student Delegation",
        ar: "الوفد الطلابي المشارك",
      },
    },
    prerequisites: {
      en: [
        "National inter-university IEEE Jordan cybersecurity competition.",
      ],
      ar: [
        "مشاركة طلابية على مستوى فروع IEEE في الجامعات الأردنية.",
      ],
    },
    agenda: [
      {
        time: "Challenge",
        title: {
          en: "Cybersecurity Scenarios & Team Defense",
          ar: "جولات التحدي السيبراني والعمل الجماعي",
        },
        detail: {
          en: "Solved timed security, analysis, and system defense challenges at University of Petra.",
          ar: "خوض تحديات عملية موقوتة في التحليل والأمن السيبراني داخل جامعة البترا.",
        },
      },
    ],
    registrationUrl: "https://events.vtools.ieee.org/",
    vtoolsUrl: "https://events.vtools.ieee.org/",
  },
];

export function getEventBySlug(slug: string): ChapterEvent | undefined {
  return EVENTS.find((item) => item.slug === slug);
}

export function getNextUpcomingEvent(referenceIso?: string): ChapterEvent | undefined {
  const refTime = referenceIso ? new Date(referenceIso).getTime() : Date.now();
  return [...EVENTS]
    .filter((e) => e.status === "upcoming" && new Date(e.startIso).getTime() > refTime)
    .sort((a, b) => new Date(a.startIso).getTime() - new Date(b.startIso).getTime())[0];
}
