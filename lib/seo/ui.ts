import type { SeoLocale } from "./site";

// UI strings for the public SEO pages (jobs hub, place pages, guides) and the
// footer's link columns. Kept next to the content they frame rather than in
// messages/*.json because the content itself lives in TypeScript data files.

export type SeoUi = {
  home: string;
  jobs: string;
  guides: string;
  jobsHubTitle: string;
  jobsHubDescription: string;
  jobsHubH1: string;
  jobsHubIntro: string;
  byCountry: string;
  citiesIn: (place: string) => string;
  liveOpenings: (count: number) => string;
  liveNote: string;
  latestOpenings: (place: string) => string;
  topFields: string;
  topEmployers: (place: string) => string;
  employersNote: (n: number) => string;
  workTypesLine: (remote: number, hybrid: number, place: string) => string;
  updatedOn: (d: string) => string;
  sectorsTitle: (place: string) => string;
  tipsTitle: string;
  faqTitle: string;
  relatedTitle: string;
  moreIn: (country: string) => string;
  howHelpsTitle: string;
  howHelps: string[];
  freeNote: string;
  ctaTitle: (place: string) => string;
  ctaBody: string;
  ctaPrimary: string;
  ctaSecondary: string;
  seeMatches: string;
  guidesHubTitle: string;
  guidesHubDescription: string;
  guidesHubH1: string;
  guidesHubIntro: string;
  readGuide: string;
  updated: string;
  keyTakeaway: string;
  moreGuides: string;
  openRoles: string;
  // footer
  footerProduct: string;
  footerJobs: string;
  footerGuides: string;
  footerCompany: string;
  pricing: string;
  signUp: string;
  logIn: string;
  help: string;
  employers: string;
  allCountries: string;
  allGuides: string;
  // home sections
  homeBrowseTitle: string;
  homeBrowseSubtitle: string;
  homeFaqTitle: string;
};

export const SEO_UI: Record<SeoLocale, SeoUi> = {
  en: {
    home: "Home",
    jobs: "Jobs",
    guides: "Guides",
    jobsHubTitle: "Jobs in the Gulf & Middle East by Country and City",
    jobsHubDescription:
      "Browse live job openings by country and city across Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain, Oman, Egypt, Jordan and Lebanon, with local hiring insight and application tips.",
    jobsHubH1: "Jobs in the Gulf & Middle East",
    jobsHubIntro:
      "Pick a country or city to see what is hiring there, which sectors are growing, and how to tailor your application. Every page shows live openings from our jobs feed.",
    byCountry: "Browse by country",
    citiesIn: (p) => `Cities in ${p}`,
    liveOpenings: (n) => `${n.toLocaleString("en-US")} live job vacancies right now`,
    liveNote: "From our live jobs feed, refreshed regularly.",
    latestOpenings: (p) => `Latest job vacancies in ${p}`,
    topFields: "Fields with the most openings",
    topEmployers: (p) => `Employers hiring in ${p}`,
    employersNote: (n) => `Companies with the most open roles among the latest ${n.toLocaleString("en-US")} openings in our feed.`,
    workTypesLine: (r, h, p) =>
      [r > 0 ? `${r.toLocaleString("en-US")} remote` : "", h > 0 ? `${h.toLocaleString("en-US")} hybrid` : ""].filter(Boolean).length
        ? `Among the latest ${p} openings, ${[r > 0 ? `${r.toLocaleString("en-US")} are remote` : "", h > 0 ? `${h.toLocaleString("en-US")} are hybrid` : ""].filter(Boolean).join(" and ")}; the rest are on-site.`
        : "",
    updatedOn: (d) => `Updated ${d}`,
    sectorsTitle: (p) => `Sectors hiring in ${p}`,
    tipsTitle: "Tips for applying",
    faqTitle: "Frequently asked questions",
    relatedTitle: "Explore more",
    moreIn: (c) => `More jobs in ${c}`,
    howHelpsTitle: "How GulfJobCopilot helps",
    howHelps: [
      "Build or upload your resume and enhance it with AI, tailored to each job.",
      "Get matched to live openings from job boards and company career pages.",
      "Generate a tailored cover letter for any role in seconds.",
      "Track every application in one place, in Arabic or English.",
    ],
    freeNote: "Browsing and building your resume are free. Applying through GulfJobCopilot is part of Pro.",
    ctaTitle: (p) => `Start your job search in ${p}`,
    ctaBody: "Create a free account, upload your resume and see matched openings in minutes.",
    ctaPrimary: "Start free",
    ctaSecondary: "See pricing",
    seeMatches: "Sign up to see roles matched to your resume",
    guidesHubTitle: "Job Search Guides for the Gulf & Middle East",
    guidesHubDescription:
      "Practical guides on writing CVs and cover letters, passing applicant-tracking systems, spotting fake job offers, interviewing and finding a job in Dubai and across the Gulf.",
    guidesHubH1: "Job search guides",
    guidesHubIntro:
      "Short, practical guides for job seekers in the Gulf and the wider Middle East — written to be used, not just read.",
    readGuide: "Read the guide",
    updated: "Updated",
    keyTakeaway: "Key takeaway",
    moreGuides: "More guides",
    openRoles: "Browse open roles",
    footerProduct: "Product",
    footerJobs: "Jobs by country",
    footerGuides: "Guides",
    footerCompany: "For employers",
    pricing: "Pricing",
    signUp: "Sign up free",
    logIn: "Log in",
    help: "Help & support",
    employers: "Post a job",
    allCountries: "All countries & cities",
    allGuides: "All guides",
    homeBrowseTitle: "Browse jobs by country",
    homeBrowseSubtitle: "See what is hiring in each market and how to tailor your application.",
    homeFaqTitle: "Frequently asked questions",
  },
  ar: {
    home: "الرئيسية",
    jobs: "الوظائف",
    guides: "الأدلة",
    jobsHubTitle: "وظائف الخليج والشرق الأوسط حسب الدولة والمدينة",
    jobsHubDescription:
      "تصفّح الوظائف الشاغرة حسب الدولة والمدينة في السعودية والإمارات وقطر والكويت والبحرين وعُمان ومصر والأردن ولبنان، مع معلومات عن التوظيف المحلي ونصائح للتقديم.",
    jobsHubH1: "وظائف الخليج والشرق الأوسط",
    jobsHubIntro:
      "اختر دولة أو مدينة لتعرف ما الذي يوظّف فيها وأي القطاعات تنمو وكيف تخصّص طلبك. وتعرض كل صفحة وظائف حية من قاعدة وظائفنا.",
    byCountry: "تصفّح حسب الدولة",
    citiesIn: (p) => `مدن ${p}`,
    liveOpenings: (n) => `${n.toLocaleString("en-US")} وظيفة شاغرة الآن`,
    liveNote: "من قاعدة وظائفنا الحية التي تُحدَّث باستمرار.",
    latestOpenings: (p) => `أحدث الوظائف في ${p}`,
    topFields: "المجالات الأكثر وظائف",
    topEmployers: (p) => `الشركات التي توظّف في ${p}`,
    employersNote: (n) => `الشركات الأكثر وظائف شاغرة ضمن أحدث ${n.toLocaleString("en-US")} وظيفة في قاعدتنا.`,
    workTypesLine: (r, h, p) =>
      r > 0 || h > 0
        ? `ضمن أحدث وظائف ${p}، ${[r > 0 ? `${r.toLocaleString("en-US")} عن بُعد` : "", h > 0 ? `${h.toLocaleString("en-US")} هجينة` : ""].filter(Boolean).join(" و")}، والباقي حضورية.`
        : "",
    updatedOn: (d) => `آخر تحديث: ${d}`,
    sectorsTitle: (p) => `القطاعات التي توظّف في ${p}`,
    tipsTitle: "نصائح للتقديم",
    faqTitle: "الأسئلة الشائعة",
    relatedTitle: "استكشف المزيد",
    moreIn: (c) => `المزيد من الوظائف في ${c}`,
    howHelpsTitle: "كيف يساعدك GulfJobCopilot",
    howHelps: [
      "أنشئ سيرتك الذاتية أو ارفعها وحسّنها بالذكاء الاصطناعي بما يناسب كل وظيفة.",
      "احصل على وظائف حية مطابقة من مواقع التوظيف وصفحات الشركات.",
      "أنشئ رسالة تقديم مخصصة لأي وظيفة في ثوانٍ.",
      "تابع كل طلباتك في مكان واحد بالعربية أو الإنجليزية.",
    ],
    freeNote: "التصفح وإنشاء السيرة الذاتية مجانيان. أما التقديم عبر GulfJobCopilot فيتبع الاشتراك المميز (Pro).",
    ctaTitle: (p) => `ابدأ بحثك عن وظيفة في ${p}`,
    ctaBody: "أنشئ حسابًا مجانيًا وارفع سيرتك الذاتية وشاهد الوظائف المطابقة خلال دقائق.",
    ctaPrimary: "ابدأ مجانًا",
    ctaSecondary: "الأسعار",
    seeMatches: "سجّل لترى الوظائف المطابقة لسيرتك الذاتية",
    guidesHubTitle: "أدلة البحث عن وظيفة في الخليج والشرق الأوسط",
    guidesHubDescription:
      "أدلة عملية لكتابة السيرة الذاتية ورسالة التقديم واجتياز أنظمة تتبع المتقدمين واكتشاف عروض العمل الوهمية والمقابلات وإيجاد وظيفة في دبي والخليج.",
    guidesHubH1: "أدلة البحث عن وظيفة",
    guidesHubIntro: "أدلة قصيرة وعملية للباحثين عن عمل في الخليج والشرق الأوسط — كُتبت لتُستخدم لا لتُقرأ فقط.",
    readGuide: "اقرأ الدليل",
    updated: "آخر تحديث",
    keyTakeaway: "الخلاصة",
    moreGuides: "المزيد من الأدلة",
    openRoles: "تصفّح الوظائف الشاغرة",
    footerProduct: "المنتج",
    footerJobs: "الوظائف حسب الدولة",
    footerGuides: "الأدلة",
    footerCompany: "لأصحاب العمل",
    pricing: "الأسعار",
    signUp: "سجّل مجانًا",
    logIn: "تسجيل الدخول",
    help: "المساعدة والدعم",
    employers: "انشر وظيفة",
    allCountries: "كل الدول والمدن",
    allGuides: "كل الأدلة",
    homeBrowseTitle: "تصفّح الوظائف حسب الدولة",
    homeBrowseSubtitle: "اعرف ما الذي يوظّف في كل سوق وكيف تخصّص طلبك.",
    homeFaqTitle: "الأسئلة الشائعة",
  },
};
