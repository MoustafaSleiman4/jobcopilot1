import type { SeoLocale } from "./site";

export type FaqItem = { q: string; a: string };

// Homepage FAQ. Every answer here is something the product actually does
// (see the plan gates in app/api/jobs/search/route.ts and the pricing page).
// The same list drives both the visible section and the FAQPage JSON-LD, so
// the markup always matches what a visitor can read on the page.
export const HOME_FAQ: Record<SeoLocale, FaqItem[]> = {
  en: [
    {
      q: "What is GulfJobCopilot?",
      a: "GulfJobCopilot is a bilingual (Arabic and English) job-search platform for the Gulf, Lebanon, Egypt, Jordan and the wider Middle East. It brings openings from many sources into one place and adds an AI resume builder, cover letters, an application tracker and a career assistant.",
    },
    {
      q: "Is GulfJobCopilot free?",
      a: "You can create an account, build a resume with one AI enhancement and browse jobs for free. Pro ($9.99 per month or $99.90 per year) unlocks applying through GulfJobCopilot, cover letters, reports, certifications and auto-apply.",
    },
    {
      q: "Which countries does GulfJobCopilot cover?",
      a: "Saudi Arabia, the UAE, Qatar, Kuwait, Bahrain, Oman, Egypt, Jordan and Lebanon, including cities such as Dubai, Abu Dhabi, Riyadh, Jeddah, Doha, Kuwait City, Manama, Muscat, Cairo, Amman and Beirut.",
    },
    {
      q: "Does it work in Arabic?",
      a: "Yes. The whole site, including the resume tools and the AI assistant, works in Arabic with full right-to-left layout, and you can switch to English at any time.",
    },
    {
      q: "How does the AI resume builder help?",
      a: "You can upload an existing CV or start from scratch. The builder structures it for applicant tracking systems and the AI improves the wording of your summary and experience so recruiters can scan it quickly.",
    },
    {
      q: "Can I cancel Pro whenever I want?",
      a: "Yes. You can request cancellation from the subscription page in your dashboard.",
    },
  ],
  ar: [
    {
      q: "ما هو GulfJobCopilot؟",
      a: "GulfJobCopilot منصة بحث عن وظائف ثنائية اللغة (العربية والإنجليزية) لدول الخليج ولبنان ومصر والأردن والشرق الأوسط. تجمع الوظائف من مصادر متعددة في مكان واحد، وتضيف منشئ سيرة ذاتية بالذكاء الاصطناعي ورسائل تغطية ومتتبع طلبات ومساعد مهني.",
    },
    {
      q: "هل GulfJobCopilot مجاني؟",
      a: "يمكنك إنشاء حساب وبناء سيرة ذاتية مع تحسين واحد بالذكاء الاصطناعي وتصفّح الوظائف مجانًا. اشتراك Pro (9.99 دولار شهريًا أو 99.90 دولارًا سنويًا) يتيح التقديم عبر GulfJobCopilot ورسائل التغطية والتقارير والشهادات والتقديم التلقائي.",
    },
    {
      q: "ما الدول التي يغطيها GulfJobCopilot؟",
      a: "السعودية والإمارات وقطر والكويت والبحرين وعُمان ومصر والأردن ولبنان، بما في ذلك مدن مثل دبي وأبوظبي والرياض وجدة والدوحة ومدينة الكويت والمنامة ومسقط والقاهرة وعمّان وبيروت.",
    },
    {
      q: "هل يعمل بالعربية؟",
      a: "نعم. الموقع كاملًا، بما في ذلك أدوات السيرة الذاتية والمساعد الذكي، يعمل بالعربية مع تخطيط من اليمين إلى اليسار، ويمكنك التبديل إلى الإنجليزية في أي وقت.",
    },
    {
      q: "كيف يساعدني منشئ السيرة الذاتية بالذكاء الاصطناعي؟",
      a: "يمكنك رفع سيرتك الحالية أو البدء من الصفر. ينظّم المنشئ السيرة لتناسب أنظمة تتبع المتقدمين، ويحسّن الذكاء الاصطناعي صياغة الملخص والخبرات ليسهل على مسؤولي التوظيف قراءتها بسرعة.",
    },
    {
      q: "هل يمكنني إلغاء Pro في أي وقت؟",
      a: "نعم. يمكنك طلب الإلغاء من صفحة الاشتراك في لوحة التحكم.",
    },
  ],
};
