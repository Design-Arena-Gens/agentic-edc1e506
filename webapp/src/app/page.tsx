"use client";

import { useEffect, useMemo, useState } from "react";

type LeafSection = {
  id: string;
  title: string;
  guidance: string;
  emphasis?: string;
};

type SubSection = {
  id: string;
  title: string;
  overview: string;
  leaves: LeafSection[];
};

type Section = {
  id: string;
  title: string;
  description: string;
  minPages: number;
  maxPages: number;
  subsections: SubSection[];
  recommendations?: string[];
};

type ReferenceEntry = {
  id: string;
  citation: string;
  sourceType: string;
  language: "ar" | "other";
};

const WORDS_PER_PAGE = 350;
const STORAGE_KEY = "collective-agreement-content";
const REF_STORAGE_KEY = "collective-agreement-references";

const researchPlan: Section[] = [
  {
    id: "intro",
    title: "المقدمة",
    description:
      "تتكون من صفحتين تتضمنان تمهيداً عاماً، تحديد الإشكالية، أهمية البحث، المنهج المعتمد، وهيكل الدراسة.",
    minPages: 2,
    maxPages: 2,
    subsections: [
      {
        id: "intro-context",
        title: "التمهيد وبناء المشكلة",
        overview:
          "قدم سياق الاتفاقية الجماعية في التشريع الوطني وأسباب اختيار الموضوع وصياغة الإشكالية الرئيسية.",
        leaves: [
          {
            id: "intro-opening",
            title: "المدخل العام وأهمية الموضوع",
            guidance:
              "عرّف بالمناخ الاجتماعي والاقتصادي ودور الحوار الاجتماعي في استقرار العلاقات المهنية.",
          },
          {
            id: "intro-problem",
            title: "الإشكالية وأهداف الدراسة",
            guidance:
              "صغ التساؤلات الرئيسة والفرعية وحدد الأهداف المنتظرة من البحث مع إبراز فرضيات العمل.",
          },
        ],
      },
      {
        id: "intro-method",
        title: "المنهج والخطة",
        overview:
          "حدد المنهجيات المعتمدة ومصادر المعلومات مع بيان هيكل الفصول والمباحث.",
        leaves: [
          {
            id: "intro-methodology",
            title: "المنهج والأدوات",
            guidance:
              "اذكر المنهج الوصفي والتحليلي والمقارن وأي أدوات ميدانية محتملة مع تبرير الاختيار.",
          },
          {
            id: "intro-structure",
            title: "هيكل الدراسة",
            guidance:
              "استعرض تقسيم الفصول والمباحث بإيجاز مع إبراز الفصل التطبيقي الذي سيحرره الباحث لاحقاً.",
          },
        ],
      },
    ],
  },
  {
    id: "chapter1",
    title: "الفصل الأول: الإطار العام للاتفاقية الجماعية والعلاقات المهنية",
    description:
      "يتراوح بين 25 و30 صفحة، يركز على الأسس المفاهيمية والقانونية للاتفاقية الجماعية وعلى ديناميكيات العلاقات المهنية داخل المؤسسة.",
    minPages: 25,
    maxPages: 30,
    subsections: [
      {
        id: "ch1-sec1",
        title: "المبحث الأول: الإطار العام للاتفاقية الجماعية",
        overview:
          "تناول الجوانب التعريفية والخصائص القانونية والفاعلين المعنيين بمجال الاتفاقيات الجماعية.",
        leaves: [
          {
            id: "ch1-sec1-req1",
            title: "المطلب الأول: تعريف الاتفاقية الجماعية وخصائصها",
            guidance:
              "استحضر التعريفات التشريعية والفقهية، وبيّن الخصائص الجوهرية كالطابع التعاقدي والجماعي وآليات الإلزام.",
            emphasis: "ركز على التمييز بين الاتفاقية الجماعية وباقي مصادر القانون الاجتماعي.",
          },
          {
            id: "ch1-sec1-req2",
            title: "المطلب الثاني: شروطها وأنواعها وأطرافها",
            guidance:
              "فصل في شروط صحة إبرام الاتفاقية، أنواعها (قطاعية، مؤسساتية...)، وطبيعة الأطراف وممثلي العمال.",
          },
          {
            id: "ch1-sec1-req3",
            title: "المطلب الثالث: مجال تطبيق الاتفاقية ومضمونها",
            guidance:
              "حدد النطاق الشخصي والموضوعي والزماني، مع عرض أهم البنود النموذجية والمجالات التي تغطيها.",
          },
        ],
      },
      {
        id: "ch1-sec2",
        title: "المبحث الثاني: العلاقات المهنية داخل المؤسسة",
        overview:
          "حلل أبعاد العلاقات المهنية وأهميتها والعوامل التي قد تؤدي إلى تفككها.",
        leaves: [
          {
            id: "ch1-sec2-req1",
            title: "المطلب الأول: مفهوم العلاقات المهنية وأبعادها",
            guidance:
              "قدم التعريفات الحديثة للعلاقات المهنية وربطها بالثقافة التنظيمية والتشريعات الاجتماعية.",
          },
          {
            id: "ch1-sec2-req2",
            title: "المطلب الثاني: أهداف العلاقات المهنية وأهميتها",
            guidance:
              "استعرض دور العلاقات المهنية في تحسين الإنتاجية والاستقرار المؤسسي وتقليل النزاعات.",
          },
          {
            id: "ch1-sec2-req3",
            title: "المطلب الثالث: عوامل تفكك العلاقات المهنية",
            guidance:
              "حلل الأسباب التنظيمية والتشريعية والسوسيولوجية لتدهور العلاقات المهنية مع أمثلة واقعية.",
          },
        ],
      },
    ],
    recommendations: [
      "اعتمد الربط بين التحليل النظري والنصوص القانونية الوطنية والمقارنة.",
      "استثمر الدراسات الميدانية والإحصاءات لتدعيم الطروحات.",
    ],
  },
  {
    id: "chapter2",
    title: "الفصل الثاني: مساهمة الاتفاقية الجماعية في تسيير العلاقات المهنية",
    description:
      "خصص ما بين 25 و30 صفحة لدراسة دور الاتفاقية الجماعية في ضبط شروط العمل وتحقيق التوازن التعاقدي.",
    minPages: 25,
    maxPages: 30,
    subsections: [
      {
        id: "ch2-sec1",
        title: "المبحث الأول: الاتفاقية الجماعية وتنظيم شروط العمل",
        overview:
          "تعمق في دور الاتفاقية في ضبط الزمن والظروف المهنية وحماية الصحة والسلامة.",
        leaves: [
          {
            id: "ch2-sec1-req1",
            title:
              "المطلب الأول: تنظيم الزمن والظروف المهنية (الوقت، الإجازة، السلامة)",
            guidance:
              "حلل كيفية تحديد ساعات العمل، الراحة، الإجازات، والآليات الوقائية داخل الاتفاقية.",
          },
          {
            id: "ch2-sec1-req2",
            title: "المطلب الثاني: تحديد الأجور والامتيازات والتحفيزات",
            guidance:
              "بيّن أثر الاتفاقية في وضع جداول الأجور، التعويضات، الحوافز، وآليات مراجعتها.",
          },
          {
            id: "ch2-sec1-req3",
            title:
              "المطلب الثالث: تحديد حقوق والتزامات طرفي علاقة العمل",
            guidance:
              "استعرض الالتزامات المتبادلة وآليات فض النزاعات وحماية الحقوق الفردية والجماعية.",
          },
        ],
      },
      {
        id: "ch2-sec2",
        title: "المبحث الثاني: آليات تفعيل الاتفاقية ومتابعة تنفيذها",
        overview:
          "اقترح آليات المراقبة والتقييم وسبل تسوية الخلافات المرتبطة بتنفيذ مقتضيات الاتفاقية.",
        leaves: [
          {
            id: "ch2-sec2-req1",
            title: "المطلب الأول: الأجهزة المشتركة للمتابعة",
            guidance:
              "تحدث عن اللجان الثنائية، دور ممثلي العمال، والآليات التشاركية لمراقبة التنفيذ.",
          },
          {
            id: "ch2-sec2-req2",
            title: "المطلب الثاني: تسوية نزاعات تطبيق الاتفاقية",
            guidance:
              "عرض إجراءات الوساطة والتحكيم والتوفيق ودور القضاء الاجتماعي.",
          },
          {
            id: "ch2-sec2-req3",
            title: "المطلب الثالث: مؤشرات تقييم الأثر",
            guidance:
              "اقترح مؤشرات كمية ونوعية لقياس أثر الاتفاقية على المناخ الاجتماعي والأداء المؤسسي.",
          },
        ],
      },
    ],
    recommendations: [
      "اربط التحليل بالتجارب المقارنة والاتفاقيات الجماعية في قطاعات مختلفة.",
      "وظف الجداول والرسوم التوضيحية عند الحاجة لإبراز الأثر التنظيمي.",
    ],
  },
  {
    id: "chapter3",
    title: "الفصل الثالث: الفصل التطبيقي",
    description:
      "يتولى الباحث تحريره لاحقاً بناء على المعطيات الميدانية والمراجع التي سيتم تجميعها.",
    minPages: 25,
    maxPages: 30,
    subsections: [
      {
        id: "ch3-placeholder",
        title: "تذكير بالمسؤوليات",
        overview:
          "خصص هذا الفصل لدراسة حالة أو تحليل تطبيقي وفق ما ستجمعه لاحقاً من بيانات ومراجع.",
        leaves: [
          {
            id: "ch3-notes",
            title: "ملاحظات أولية",
            guidance:
              "دون ملاحظات حول المنهجية التطبيقية، أدوات البحث الميداني، وطريقة تحليل النتائج.",
          },
        ],
      },
    ],
  },
];

const flattenLeaves = (sections: Section[]) =>
  sections.flatMap((section) =>
    section.subsections.flatMap((sub) =>
      sub.leaves.map((leaf) => ({
        sectionId: section.id,
        subsectionId: sub.id,
        leaf,
      })),
    ),
  );

const defaultContent = () =>
  flattenLeaves(researchPlan).reduce<Record<string, string>>((acc, entry) => {
    acc[entry.leaf.id] = "";
    return acc;
  }, {});

const createId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 11);

const calculateWords = (text: string) => {
  const normalized = text.trim();
  if (!normalized) {
    return 0;
  }
  return normalized.split(/\s+/u).length;
};

const loadStoredContent = () => {
  if (typeof window === "undefined") {
    return defaultContent();
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return defaultContent();
  }
  try {
    const parsed = JSON.parse(stored) as Record<string, string>;
    return { ...defaultContent(), ...parsed };
  } catch (error) {
    console.error("تعذر قراءة المحتوى المخزن", error);
    return defaultContent();
  }
};

const loadStoredReferences = () => {
  if (typeof window === "undefined") {
    return [] as ReferenceEntry[];
  }
  const stored = window.localStorage.getItem(REF_STORAGE_KEY);
  if (!stored) {
    return [];
  }
  try {
    return JSON.parse(stored) as ReferenceEntry[];
  } catch (error) {
    console.error("تعذر قراءة المراجع المخزنة", error);
    return [];
  }
};

export default function Home() {
  const [content, setContent] = useState<Record<string, string>>(
    loadStoredContent,
  );
  const [references, setReferences] =
    useState<ReferenceEntry[]>(loadStoredReferences);
  const [activeSection, setActiveSection] = useState<string>("intro");
  const [exportState, setExportState] = useState<"idle" | "copied">("idle");

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  }, [content]);

  useEffect(() => {
    window.localStorage.setItem(REF_STORAGE_KEY, JSON.stringify(references));
  }, [references]);

  const stats = useMemo(() => {
    const leaves = flattenLeaves(researchPlan);
    const bySection = new Map<
      string,
      { words: number; pages: number; title: string; min: number; max: number }
    >();

    leaves.forEach(({ sectionId, leaf }) => {
      const currentWords = calculateWords(content[leaf.id] ?? "");
      const currentPages = currentWords / WORDS_PER_PAGE;
      const parentSection = researchPlan.find((sec) => sec.id === sectionId);
      if (!parentSection) return;

      const existing = bySection.get(sectionId) ?? {
        words: 0,
        pages: 0,
        title: parentSection.title,
        min: parentSection.minPages,
        max: parentSection.maxPages,
      };

      existing.words += currentWords;
      existing.pages += currentPages;
      bySection.set(sectionId, existing);
    });

    const totalWords = Array.from(bySection.values()).reduce(
      (total, item) => total + item.words,
      0,
    );

    return {
      totalWords,
      totalPages: totalWords / WORDS_PER_PAGE,
      bySection: Array.from(bySection.entries()).map(([id, data]) => ({
        id,
        ...data,
      })),
    };
  }, [content]);

  const handleChange = (id: string, value: string) => {
    setContent((prev) => ({ ...prev, [id]: value }));
  };

  const handleAddReference = () => {
    setReferences((prev) => [
      ...prev,
      {
        id: createId(),
        citation: "",
        sourceType: "كتاب",
        language: "ar",
      },
    ]);
  };

  const handleReferenceChange = (
    id: string,
    key: keyof Omit<ReferenceEntry, "id">,
    value: string,
  ) => {
    setReferences((prev) =>
      prev.map((entry) =>
        entry.id === id ? { ...entry, [key]: value } : entry,
      ),
    );
  };

  const handleRemoveReference = (id: string) => {
    setReferences((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        content,
        references,
      },
      null,
      2,
    );

    const blob = new Blob([payload], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "collective-agreement-draft.json";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const handleCopyAll = async () => {
    const lines: string[] = [];
    researchPlan.forEach((section) => {
      lines.push(section.title);
      section.subsections.forEach((sub) => {
        lines.push(`  ${sub.title}`);
        sub.leaves.forEach((leaf) => {
          lines.push(`    ${leaf.title}`);
          lines.push(content[leaf.id] ?? "");
          lines.push("");
        });
      });
      lines.push("");
    });

    references.forEach((ref, index) => {
      if (index === 0) {
        lines.push("قائمة المراجع (نظام APA):");
      }
      lines.push(
        `- ${ref.citation} (${ref.sourceType}${ref.language === "other" ? " - لغة أجنبية" : ""})`,
      );
    });

    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setExportState("copied");
      setTimeout(() => setExportState("idle"), 3000);
    } catch (error) {
      console.error("تعذر نسخ المحتوى", error);
    }
  };

  const currentSection = researchPlan.find((sec) => sec.id === activeSection);

  return (
    <div className="min-h-screen bg-[#eef2ff] pb-24 pt-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 sm:px-6 lg:px-8">
        <header className="rounded-3xl bg-white px-8 py-10 shadow-sm ring-1 ring-slate-200">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-4">
              <span className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-600">
                منصة تحرير الأطروحة
              </span>
              <h1 className="text-3xl font-bold text-slate-900">
                الاتفاقية الجماعية وتسيير العلاقات المهنية
              </h1>
              <p className="max-w-3xl text-lg leading-relaxed text-slate-600">
                حرر الدراسة بالكامل باللغة العربية مع احترام بنية الفصول
                والمباحث والمطالب المحددة. تعتمد تقديرات الصفحات على متوسط
                {` `}
                {WORDS_PER_PAGE} كلمة لكل صفحة وفق المعايير الأكاديمية.
              </p>
            </div>
            <div className="shrink-0 rounded-2xl bg-gradient-to-b from-indigo-500 to-indigo-700 px-6 py-5 text-white shadow-md">
              <p className="text-sm text-indigo-100">إجمالي التقدم التقريبي</p>
              <p className="mt-2 text-3xl font-semibold">
                {stats.totalPages.toFixed(1)} صفحة
              </p>
              <p className="text-sm text-indigo-100">
                ({stats.totalWords} كلمة)
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-500">
            <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              الحفظ تلقائي في المتصفح
            </div>
            <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1">
              <span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />
              حجم الصفحة التقريبي: {WORDS_PER_PAGE} كلمة
            </div>
            <div className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              التهميش وفق APA
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="flex flex-col gap-4">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-lg font-semibold text-slate-900">
                مخطط الفصول
              </h2>
              <nav className="mt-4 space-y-2">
                {researchPlan.map((section) => {
                  const sectionStats = stats.bySection.find(
                    (item) => item.id === section.id,
                  );
                  const currentPages = sectionStats?.pages ?? 0;
                  const progress =
                    Math.min(
                      100,
                      (currentPages / section.maxPages) * 100,
                    ) || 0;
                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`w-full rounded-2xl border px-4 py-3 text-right transition hover:shadow-sm ${
                        activeSection === section.id
                          ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                          : "border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-medium">
                          {section.title}
                        </span>
                        <span className="text-xs text-slate-500">
                          {section.minPages}-{section.maxPages} صفحات
                        </span>
                        <div className="relative mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <span
                            className="absolute inset-y-0 right-0 rounded-full bg-indigo-500 transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h3 className="text-lg font-semibold text-slate-900">
                نظرة سريعة
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {stats.bySection.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col gap-1 rounded-2xl bg-slate-50 px-3 py-2"
                  >
                    <span className="font-medium text-slate-800">
                      {item.title}
                    </span>
                    <span>
                      {item.words} كلمة ({item.pages.toFixed(1)} صفحة)
                    </span>
                    <span className="text-xs text-slate-500">
                      المدى المطلوب: {item.min}-{item.max} صفحات
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-col gap-2">
                <button
                  onClick={handleCopyAll}
                  className="rounded-2xl bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-indigo-600"
                >
                  {exportState === "copied"
                    ? "تم نسخ المحتوى بالكامل"
                    : "نسخ المسودة كاملة"}
                </button>
                <button
                  onClick={handleExportJson}
                  className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  تنزيل نسخة JSON للحفظ
                </button>
              </div>
            </div>
          </aside>

          <div className="space-y-6">
            {currentSection ? (
              <div className="space-y-6">
                <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                  <div className="flex flex-col gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">
                        {currentSection.title}
                      </h2>
                      <p className="mt-3 text-slate-600">
                        {currentSection.description}
                      </p>
                    </div>
                    {currentSection.recommendations ? (
                      <div className="rounded-2xl bg-indigo-50 px-4 py-3 text-sm text-indigo-700">
                        <h4 className="font-semibold text-indigo-800">
                          إرشادات منهجية
                        </h4>
                        <ul className="mt-2 list-disc space-y-1 pr-4">
                          {currentSection.recommendations.map((tip) => (
                            <li key={tip}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </section>

                {currentSection.subsections.map((subsection) => (
                  <section
                    key={subsection.id}
                    className="space-y-6 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
                  >
                    <header className="border-b border-slate-100 pb-4">
                      <h3 className="text-xl font-semibold text-slate-900">
                        {subsection.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-600">
                        {subsection.overview}
                      </p>
                    </header>

                    <div className="space-y-6">
                      {subsection.leaves.map((leaf) => {
                        const words = calculateWords(content[leaf.id] ?? "");
                        const pages = words / WORDS_PER_PAGE;
                        return (
                          <article
                            key={leaf.id}
                            className="rounded-2xl border border-slate-100 bg-slate-50 p-6"
                          >
                            <div className="flex flex-col gap-3">
                              <div>
                                <h4 className="text-lg font-semibold text-slate-900">
                                  {leaf.title}
                                </h4>
                                <p className="mt-1 text-sm text-slate-600">
                                  {leaf.guidance}
                                </p>
                                {leaf.emphasis ? (
                                  <p className="mt-1 text-sm font-medium text-indigo-600">
                                    {leaf.emphasis}
                                  </p>
                                ) : null}
                              </div>
                              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                <span className="rounded-full bg-white px-3 py-1">
                                  {words} كلمة
                                </span>
                                <span className="rounded-full bg-white px-3 py-1">
                                  {pages.toFixed(2)} صفحة تقريباً
                                </span>
                              </div>
                              <textarea
                                value={content[leaf.id] ?? ""}
                                onChange={(event) =>
                                  handleChange(leaf.id, event.target.value)
                                }
                                placeholder="ابدأ التحرير هنا..."
                                className="min-h-[220px] w-full resize-y rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm leading-7 text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                              />
                            </div>
                          </article>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
            ) : null}
          </div>
        </section>

        <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <header className="flex flex-col gap-3 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                إدارة المراجع (APA)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                أدخل بياناتك وفق نظام APA. المراجع العربية تشكل القاعدة مع إدراج
                القليل من اللغات الأجنبية عند الضرورة.
              </p>
            </div>
            <button
              onClick={handleAddReference}
              className="self-start rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-emerald-600"
            >
              إضافة مرجع جديد
            </button>
          </header>

          {references.length === 0 ? (
            <p className="mt-6 rounded-2xl bg-slate-50 px-4 py-6 text-center text-sm text-slate-500">
              لم تتم إضافة مراجع بعد. استخدم الزر أعلاه لتوثيق المصادر.
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {references.map((reference, index) => (
                <div
                  key={reference.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-sm font-semibold text-slate-700">
                      مرجع رقم {index + 1}
                    </div>
                    <button
                      onClick={() => handleRemoveReference(reference.id)}
                      className="text-xs font-medium text-rose-500 hover:text-rose-600"
                    >
                      إزالة
                    </button>
                  </div>
                  <div className="mt-4 grid gap-4 md:grid-cols-2">
                    <label className="flex flex-col gap-2 text-sm text-slate-700">
                      <span>نوع المصدر</span>
                      <select
                        value={reference.sourceType}
                        onChange={(event) =>
                          handleReferenceChange(
                            reference.id,
                            "sourceType",
                            event.target.value,
                          )
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                      >
                        <option value="كتاب">كتاب</option>
                        <option value="رسالة جامعية">رسالة جامعية</option>
                        <option value="مقال علمي">مقال علمي</option>
                        <option value="تشريع">تشريع</option>
                        <option value="تقرير رسمي">تقرير رسمي</option>
                        <option value="مرجع إلكتروني">مرجع إلكتروني</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-2 text-sm text-slate-700">
                      <span>لغة المرجع</span>
                      <select
                        value={reference.language}
                        onChange={(event) =>
                          handleReferenceChange(
                            reference.id,
                            "language",
                            event.target.value,
                          )
                        }
                        className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                      >
                        <option value="ar">العربية</option>
                        <option value="other">لغة أجنبية</option>
                      </select>
                    </label>
                  </div>
                  <label className="mt-4 flex flex-col gap-2 text-sm text-slate-700">
                    <span>صيغة الاستشهاد حسب APA</span>
                    <textarea
                      value={reference.citation}
                      onChange={(event) =>
                        handleReferenceChange(
                          reference.id,
                          "citation",
                          event.target.value,
                        )
                      }
                      placeholder="مثال: الاسم العائلي، الحرف الأول. (السنة). عنوان الكتاب. دار النشر."
                      className="min-h-[120px] w-full resize-y rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm leading-7 text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                    />
                  </label>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-2xl font-bold text-slate-900">ملاحظات ختامية</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-5 text-sm text-indigo-700">
              <h3 className="text-base font-semibold text-indigo-900">
                ضبط الصفحات
              </h3>
              <p className="mt-2 leading-7">
                راجع مؤشرات عدد الكلمات لكل مطلب لضمان التوازن بين الأقسام، مع
                الالتزام بالمدى المطلوب بين 25 و30 صفحة لكل فصل نظري.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5 text-sm text-emerald-700">
              <h3 className="text-base font-semibold text-emerald-900">
                التوثيق
              </h3>
              <p className="mt-2 leading-7">
                استخدم نظام APA مع التركيز على المراجع العربية وإدراج المراجع
                الأجنبية عند الضرورة العلمية لدعم التحليل المقارن.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5 text-sm text-amber-700">
              <h3 className="text-base font-semibold text-amber-900">
                الفصل التطبيقي
              </h3>
              <p className="mt-2 leading-7">
                سيُنجز لاحقاً وفق المعطيات الميدانية التي ستجمعها. استخدم
                الملاحظات أعلاه لتجهيز خطة جمع البيانات والتحليل.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
