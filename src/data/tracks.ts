import type { Track } from "@/data/types";

export const TRACKS: Track[] = [
  {
    slug: "ai-data-science",
    code: "01",
    icon: "cpu",
    accent: "sky",
    title: {
      en: "AI & Data Science",
      ar: "الذكاء الاصطناعي وعلم البيانات",
    },
    tagline: {
      en: "From Python pipelines to applied machine learning and LLM tooling.",
      ar: "من معالجة البيانات ببايثون إلى تعلم الآلة وتطبيقات النماذج اللغوية.",
    },
    shortSummary: {
      en: "Build practical models, evaluate datasets cleanly, and deploy intelligent student apps using modern Python workflows.",
      ar: "ابنِ نماذج عملية وحلّل البيانات بدقة وطوّر تطبيقات ذكية بأدوات بايثون الحديثة.",
    },
    overview: {
      en: "The AI & Data Science track moves past buzzwords into reproducible workflows: data cleaning, classical ML evaluation, neural fundamentals, and retrieval-augmented LLM integrations evaluated on real metrics.",
      ar: "يركّز مسار الذكاء الاصطناعي وعلم البيانات على التطبيق الهندسي القابل للقياس: تنظيف البيانات، وتقييم نماذج التعلم الآلي، وأساسيات الشبكات العصبية، وبناء أنظمة ذكية مدعومة بالاسترجاع.",
    },
    leadName: {
      en: "Layan Al-Khateeb",
      ar: "ليان الخطيب",
    },
    leadRole: {
      en: "AI Track Lead",
      ar: "قائدة مسار الذكاء الاصطناعي",
    },
    cadence: {
      en: "Bi-weekly Campus Labs",
      ar: "مختبر عملي كل أسبوعين",
    },
    tools: ["Python", "NumPy", "Pandas", "scikit-learn", "PyTorch", "Jupyter"],
    outcomes: {
      en: [
        "Design reproducible exploratory data notebooks and clean feature pipelines.",
        "Train, validate, and diagnose classification/regression models without data leakage.",
        "Ship a team capstone integrating a fast web interface with an ML or RAG backend.",
      ],
      ar: [
        "إعداد دفاتر تحليل بيانات احترافية وخطوط تجهيز خصائص دقيقة.",
        "تدريب نماذج التصنيف والتنبؤ وتقييمها دون تسرب بيانات.",
        "إطلاق مشروع تخرج جماعي يربط واجهة ويب سريعة بنموذج ذكي.",
      ],
    },
    roadmap: [
      {
        phase: "01",
        title: { en: "Python & Data Foundations", ar: "أساسيات بايثون وهندسة البيانات" },
        description: {
          en: "Vectorized computation, tabular cleaning, and visual storytelling.",
          ar: "الحوسبة المصفوفية، تنظيف الجداول، وتمثيل البيانات بصرياً.",
        },
        topics: ["NumPy", "Pandas", "Data Hygiene", "Visualization"],
      },
      {
        phase: "02",
        title: { en: "Supervised ML & Evaluation", ar: "التعلم الموجّه والتقييم الدقيق" },
        description: {
          en: "Cross-validation, baseline modeling, and error analysis.",
          ar: "التحقق المتقاطع، النماذج المرجعية، وتحليل الأخطاء.",
        },
        topics: ["scikit-learn", "Feature Engineering", "F1 / ROC-AUC"],
      },
      {
        phase: "03",
        title: { en: "Deep Learning & Applied LLMs", ar: "التعلم العميق وتطبيقات النماذج اللغوية" },
        description: {
          en: "Embeddings, semantic search, and serving lightweight APIs.",
          ar: "التضمين الدلالي، البحث الدلالي، ونشر واجهات برمجية خفيفة.",
        },
        topics: ["PyTorch", "Embeddings", "RAG", "FastAPI"],
      },
    ],
  },
  {
    slug: "cybersecurity",
    code: "02",
    icon: "shield",
    accent: "yellow",
    title: {
      en: "Cybersecurity",
      ar: "الأمن السيبراني",
    },
    tagline: {
      en: "Defensive fundamentals, web exploitation labs, and CTF readiness.",
      ar: "أساسيات الدفاع السيبراني، مختبرات أمن الويب، والاستعداد لتحديات CTF.",
    },
    shortSummary: {
      en: "Understand how networks and web applications break—and how engineers harden systems cleanly against real attacks.",
      ar: "افهم كيف تُخترق الشبكات وتطبيقات الويب، وكيف يحصّنها المهندسون وفق معايير عملية.",
    },
    overview: {
      en: "Our Cybersecurity track pairs defensive architecture with legal, sandboxed hands-on labs. Members practice Linux internals, packet analysis, OWASP Top 10 auditing, and team Capture The Flag problem-solving.",
      ar: "يجمع مسار الأمن السيبراني بين البنية الدفاعية والمختبرات التطبيقية الآمنة، حيث يتدرب الأعضاء على نظام لينكس وتحليل الحزم وثغرات OWASP Top 10 وحل تحديات CTF الجماعية.",
    },
    leadName: {
      en: "Omar Al-Rawashdeh",
      ar: "عمر الرواشدة",
    },
    leadRole: {
      en: "Cybersecurity Track Lead",
      ar: "قائد مسار الأمن السيبراني",
    },
    cadence: {
      en: "Weekly CTF & Lab Sessions",
      ar: "جلسات ومختبرات أسبوعية",
    },
    tools: ["Linux", "Wireshark", "Burp Suite", "OWASP ZAP", "Docker", "Nmap"],
    outcomes: {
      en: [
        "Inspect network traffic and diagnose misconfigurations safely in virtual labs.",
        "Identify and patch common OWASP web vulnerabilities in real codebases.",
        "Compete collaboratively in Jordanian and regional university CTF events.",
      ],
      ar: [
        "فحص حركة الشبكة واكتشاف الأخطاء الإعدادية داخل مختبرات افتراضية آمنة.",
        "اكتشاف ثغرات الويب الشائعة وفق OWASP ومعالجتها برمجياً.",
        "المنافسة بروح الفريق في تحديات الأمن السيبراني الجامعية والمحلية.",
      ],
    },
    roadmap: [
      {
        phase: "01",
        title: { en: "Linux, CLI & Networking Core", ar: "أساسيات لينكس والشبكات" },
        description: {
          en: "Permissions, processes, TCP/IP packet inspection, and DNS/HTTP internals.",
          ar: "الصلاحيات والعمليات، تحليل الحزم، وبنية بروتوكولات الويب والشبكات.",
        },
        topics: ["Bash", "TCP/IP", "Wireshark", "SSH"],
      },
      {
        phase: "02",
        title: { en: "Web Security & OWASP Auditing", ar: "أمن تطبيقات الويب وفحص الثغرات" },
        description: {
          en: "Authentication flaws, access control checks, XSS/SQLi defense.",
          ar: "أخطاء المصادقة والتحقق من الصلاحيات والحماية من ثغرات الحقن.",
        },
        topics: ["OWASP Top 10", "Auth Flows", "Burp Suite"],
      },
      {
        phase: "03",
        title: { en: "CTF Categories & Blue Team Ops", ar: "تحديات CTF والعمليات الدفاعية" },
        description: {
          en: "Forensics, cryptography puzzles, log triage, and incident writeups.",
          ar: "التحقيق الرقمي، التشفير التطبيقي، تحليل السجلات، وتوثيق الحوادث.",
        },
        topics: ["Forensics", "Crypto", "Log Analysis", "Writeups"],
      },
    ],
  },
  {
    slug: "fullstack-cloud",
    code: "03",
    icon: "code",
    accent: "navy",
    title: {
      en: "Full-Stack & Cloud",
      ar: "تطوير الأنظمة والويب السحابي",
    },
    tagline: {
      en: "Modern TypeScript interfaces, clean APIs, Git workflows, and cloud deploys.",
      ar: "واجهات TypeScript حديثة، واجهات برمجية متينة، وإدارة Git والنشر السحابي.",
    },
    shortSummary: {
      en: "Learn production software engineering habits: responsive UI, REST/JSON architecture, databases, and CI/CD deployment.",
      ar: "اكتسب مهارات هندسة البرمجيات الواقعية من واجهات متجاوبة وقواعد بيانات إلى النشر المستمر.",
    },
    overview: {
      en: "Designed to bridge university coding assignments and real product engineering, this track walks students through clean Git collaboration, accessible TypeScript/React interfaces, database schema design, and live cloud deployment.",
      ar: "صُمم هذا المسار لردم الفجوة بين المشاريع الدراسية وبناء المنتجات الحقيقية، عبر العمل الجماعي بـ Git، وبناء واجهات React و TypeScript، وتصميم قواعد البيانات، والنشر السحابي.",
    },
    leadName: {
      en: "Zaid Al-Momani",
      ar: "زيد المومني",
    },
    leadRole: {
      en: "Full-Stack Track Lead",
      ar: "قائد مسار الويب والسحابة",
    },
    cadence: {
      en: "Weekly Build Studio",
      ar: "ورشة بناء أسبوعية",
    },
    tools: ["TypeScript", "Next.js", "Tailwind CSS", "PostgreSQL", "Git", "Docker"],
    outcomes: {
      en: [
        "Collaborate cleanly with Git branches, pull requests, and code reviews.",
        "Build responsive, bilingual-ready web interfaces with solid accessibility.",
        "Ship full-stack student tools backed by relational schemas and automated builds.",
      ],
      ar: [
        "العمل الجماعي باحترافية عبر Git وطلبات الدمج ومراجعة الكود.",
        "بناء واجهات ويب متجاوبة وسريعة وتدعم العربية والإنجليزية بسلاسة.",
        "إطلاق مشاريع متكاملة مدعومة بقواعد بيانات مترابطة وبناء تلقائي.",
      ],
    },
    roadmap: [
      {
        phase: "01",
        title: { en: "Git, HTML/CSS & Modern TypeScript", ar: "إتقان Git و TypeScript الحديث" },
        description: {
          en: "Semantic layout, flexbox/grid architecture, and strong typing habits.",
          ar: "بنية الصفحات، التنسيق المرن والشبكي، والكتابة البرمجية الآمنة بالأنواع.",
        },
        topics: ["Git Flow", "TypeScript", "Tailwind CSS", "Responsive UI"],
      },
      {
        phase: "02",
        title: { en: "Component Systems & Next.js", ar: "نظم المكونات وبناء التطبيقات بـ Next.js" },
        description: {
          en: "State patterns, routing, form validation, and static/SSR optimization.",
          ar: "إدارة الحالة، التوجيه، التحقق من المدخلات، وتحسين الأداء.",
        },
        topics: ["React", "Next.js", "Routing", "Accessibility"],
      },
      {
        phase: "03",
        title: { en: "APIs, Databases & Deployment", ar: "الواجهات البرمجية وقواعد البيانات والنشر" },
        description: {
          en: "REST endpoints, SQL modeling, environment security, and cloud hosting.",
          ar: "بناء واجهات REST، تصميم SQL، تأمين المفاتيح، والنشر السحابي.",
        },
        topics: ["REST APIs", "PostgreSQL", "Vercel", "CI Checks"],
      },
    ],
  },
  {
    slug: "competitive-programming",
    code: "04",
    icon: "trophy",
    accent: "sky",
    title: {
      en: "Competitive Programming",
      ar: "البرمجة التنافسية والخوارزميات",
    },
    tagline: {
      en: "Algorithms, data structures, and team strategy for IEEEXtreme & JCPC.",
      ar: "الخوارزميات وهياكل البيانات واستراتيجية الفرق لمسابقات IEEEXtreme و JCPC.",
    },
    shortSummary: {
      en: "Sharpen algorithmic thinking, complexity analysis, and fast team debugging for local and global coding contests.",
      ar: "طوّر التفكير الخوارزمي وتحليل التعقيد وسرعة الحل الجماعي للمسابقات المحلية والعالمية.",
    },
    overview: {
      en: "Whether preparing for your first programming contest or targeting top Jordanian university ranks in IEEEXtreme 24-hour sprints, this track builds disciplined problem decomposition, C++/Python fluency, and calm contest execution.",
      ar: "سواء كنت تستعد لأول مسابقة برمجية أو تطمح لمنافسة متقدمة في ماراثون IEEEXtreme ذي الـ 24 ساعة، يبني هذا المسار مهارة تحليل المسائل وإتقان هياكل البيانات والعمل الجماعي تحت الوقت.",
    },
    leadName: {
      en: "Hamza Abu-Ghazaleh",
      ar: "حمزة أبو غزالة",
    },
    leadRole: {
      en: "Problem Solving Lead",
      ar: "قائد مسار البرمجة التنافسية",
    },
    cadence: {
      en: "Weekly Contest Upsolving",
      ar: "جلسة تدريب وحل أسبوعية",
    },
    tools: ["C++", "Python", "Codeforces", "CSES", "IEEEXtreme"],
    outcomes: {
      en: [
        "Analyze time and memory constraints accurately before writing code.",
        "Apply graphs, dynamic programming, and greedy proofs under contest pressure.",
        "Form balanced 3-student teams ready for IEEEXtreme and JCPC qualifiers.",
      ],
      ar: [
        "تحليل قيود الوقت والذاكرة بدقة قبل البدء بكتابة الحل.",
        "تطبيق خوارزميات الرسوم البيانية والبرمجة الديناميكية والحلول الجشعة بثقة.",
        "تشكيل فرق ثلاثية متوازنة ومستعدة لمنافسات IEEEXtreme و JCPC.",
      ],
    },
    roadmap: [
      {
        phase: "01",
        title: { en: "Complexity, Arrays & STL Fluency", ar: "التعقيد الزمني وهياكل STL الأساسية" },
        description: {
          en: "Big-O estimation, sorting, two pointers, and frequency structures.",
          ar: "حساب التعقيد، الفرز، المؤشرات المزدوجة، وهياكل التكرار والبحث.",
        },
        topics: ["Big-O", "STL", "Binary Search", "Two Pointers"],
      },
      {
        phase: "02",
        title: { en: "Graphs, Trees & Shortest Paths", ar: "الرسوم البيانية والأشجار وأقصر المسارات" },
        description: {
          en: "BFS/DFS traversal, connected components, and Dijkstra variants.",
          ar: "خوارزميات BFS و DFS، المكونات المترابطة، وخوارزمية ديكسترا.",
        },
        topics: ["BFS / DFS", "Trees", "Dijkstra", "DSU"],
      },
      {
        phase: "03",
        title: { en: "Dynamic Programming & Mock Contests", ar: "البرمجة الديناميكية والمحاكاة" },
        description: {
          en: "State transitions, knapsack patterns, and 3-hour simulated team rounds.",
          ar: "تعريف الحالات والانتقالات، مع جولات محاكاة جماعية لمدة ثلاث ساعات.",
        },
        topics: ["DP", "Bitmasks", "Team Strategy", "Upsolving"],
      },
    ],
  },
];

export function getTrackBySlug(slug: string): Track | undefined {
  return TRACKS.find((track) => track.slug === slug);
}
