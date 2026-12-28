import type { FaqItem } from "@/data/types";

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "non-ieee-members",
    question: {
      en: "Can I attend workshops if I don't have a paid global IEEE membership yet?",
      ar: "هل يمكنني حضور الورش إذا لم أكن مشتركاً بعد في عضوية IEEE العالمية المدفوعة؟",
    },
    answer: {
      en: "Yes! Most campus workshops, introductory track sessions, and community meetups are open to all Al-Isra University students. Global IEEE + Computer Society membership is mainly required for official officer roles and certain global competitions like IEEEXtreme.",
      ar: "نعم بالتأكيد! معظم ورش العمل داخل الحرم الجامعي وجلسات المسارات مفتوحة لجميع طلبة جامعة الإسراء. أما عضوية IEEE العالمية وجمعية الحاسوب فتُطلب غالباً للمشاركة الرسمية في بعض المسابقات العالمية مثل IEEEXtreme أو تولي المناصب القيادية.",
    },
  },
  {
    id: "first-year-students",
    question: {
      en: "I am a first-year student with little coding experience. Which track should I start with?",
      ar: "أنا طالب سنة أولى وخبرتي البرمجية محدودة، بأي مسار تنصحونني أن أبدأ؟",
    },
    answer: {
      en: "Every track starts each semester with Level 01 foundations—especially Full-Stack & Cloud or Competitive Programming for core problem solving. Check the track roadmap to see beginner-friendly prerequisites.",
      ar: "كل مسار يبدأ في مطلع الفصل بأساسيات المستوى الأول، خاصة مسار تطوير الويب والسحابة ومسار البرمجة التنافسية لبناء مهارة حل المشكلات. يمكنك مراجعة خارطة كل مسار للاطلاع على المتطلبات المبسطة.",
    },
  },
  {
    id: "multiple-tracks",
    question: {
      en: "Can I participate in more than one technical track?",
      ar: "هل أستطيع المشاركة في أكثر من مسار تقني؟",
    },
    answer: {
      en: "Yes, though we recommend picking one primary track for hands-on project deliverables and joining open workshops from other tracks whenever your schedule allows.",
      ar: "نعم، لكننا ننصح باختيار مسار رئيسي واحد للالتزام بمشروعه العملي، مع حرية حضور الورش المفتوحة من المسارات الأخرى حسب وقتك.",
    },
  },
  {
    id: "certificates",
    question: {
      en: "Do attendees receive participation certificates for bootcamps and workshops?",
      ar: "هل يحصل الحضور على شهادات مشاركة في الورش والمعسكرات؟",
    },
    answer: {
      en: "Verified attendees who complete attendance and hands-on lab requirements in multi-session bootcamps and IEEE vTools-registered events receive official chapter certificates.",
      ar: "نعم، يحصل المشاركون المنتظمون الذين يستوفون متطلبات الحضور والتطبيق العملي في المعسكرات والفعاليات المسجلة عبر IEEE vTools على شهادات مشاركة رسمية من الفرع.",
    },
  },
];
