import type { SeoLocale } from "../site";
import type { SeoUi } from "../ui";

// Labels that differ from the Gulf site: states instead of countries.
export const USA_UI: Record<SeoLocale, Partial<SeoUi>> = {
  en: {
    jobsHubTitle: "Jobs in the USA by State and City",
    jobsHubDescription:
      "Browse live job openings across the United States by state and city, from New York and Texas to California and Florida, with local hiring insight and application tips.",
    jobsHubH1: "Jobs in the United States",
    jobsHubIntro:
      "Pick a state or city to see what is hiring there, which industries lead, and how to tailor your application. Every page shows live openings from our jobs feed.",
    byCountry: "Browse by state",
    guidesHubTitle: "Job Search Guides for the USA",
    guidesHubDescription:
      "Practical guides on writing a US resume and cover letter, finding a job in the United States, and spotting fake job offers.",
    guidesHubIntro: "Short, practical guides for job seekers in the United States, written to be used, not just read.",
    footerJobs: "Jobs by state",
    allCountries: "All states & cities",
    homeBrowseTitle: "Browse jobs by state",
    homeBrowseSubtitle: "See what is hiring in each state and how to tailor your application.",
    latestOpenings: (p) => `Latest openings in ${p}`,
    liveOpenings: (n) => `${n.toLocaleString("en-US")} live openings right now`,
    freeNote: "Searching is free for everyone. A free account lets you apply on the employer's own site and build your resume. One-click apply and cover letters are part of Pro.",
  },
  ar: {
    jobsHubTitle: "وظائف أمريكا حسب الولاية والمدينة",
    jobsHubDescription:
      "تصفّح الوظائف الشاغرة في الولايات المتحدة حسب الولاية والمدينة، من نيويورك وتكساس إلى كاليفورنيا وفلوريدا، مع معلومات عن التوظيف المحلي ونصائح للتقديم.",
    jobsHubH1: "وظائف في الولايات المتحدة",
    jobsHubIntro:
      "اختر ولاية أو مدينة لتعرف من يوظّف فيها وأي القطاعات تتصدر وكيف تخصّص طلبك. وتعرض كل صفحة وظائف حية من قاعدة وظائفنا.",
    byCountry: "تصفّح حسب الولاية",
    guidesHubTitle: "أدلة البحث عن وظيفة في أمريكا",
    guidesHubDescription:
      "أدلة عملية لكتابة السيرة الذاتية ورسالة التقديم على الطريقة الأمريكية وإيجاد وظيفة في الولايات المتحدة واكتشاف عروض العمل الوهمية.",
    guidesHubIntro: "أدلة قصيرة وعملية للباحثين عن عمل في الولايات المتحدة، كُتبت لتُستخدم لا لتُقرأ فقط.",
    footerJobs: "الوظائف حسب الولاية",
    allCountries: "كل الولايات والمدن",
    homeBrowseTitle: "تصفّح الوظائف حسب الولاية",
    homeBrowseSubtitle: "تعرّف على من يوظّف في كل ولاية وكيف تخصّص طلبك.",
    freeNote: "البحث مجاني للجميع. ويتيح لك الحساب المجاني التقديم على موقع صاحب العمل وإنشاء سيرتك الذاتية. أما التقديم بضغطة واحدة وخطابات التقديم فضمن اشتراك Pro.",
  },
};
