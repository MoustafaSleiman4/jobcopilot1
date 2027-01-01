import type { SiteId } from "@/lib/site/config";
import type { SeoLocale } from "./site";

// Job fields used for the "<field> jobs in <place>" pages. `industry` is the
// exact value stored in retrieved_jobs.industry. Copy is deliberately generic
// about the field (no salary or legal claims); what makes each combined page
// unique is the live, place-specific job data rendered on it.
export type Category = {
  slug: string;
  /** Exact retrieved_jobs.industry value (field pages). */
  industry?: string;
  /** Case-insensitive regex source matched against the job title (role pages). */
  titleRe?: string;
  /** Matches retrieved_jobs.work_type exactly (e.g. "remote"). */
  workType?: string;
  /** Only on AmericaJobCopilot, and only for jobs with a page of their own. */
  usaOnly?: true;
  name: Record<SeoLocale, string>;
  blurb: Record<SeoLocale, string>;
  tips: Record<SeoLocale, string[]>;
};

/** Live jobs needed before a page is listed in the sitemap and linked to. */
export const MIN_COMBO_JOBS = 8;

/**
 * Live jobs needed for an existing page to keep being served. Lower than
 * MIN_COMBO_JOBS on purpose: with one shared threshold, a page hovering around
 * it flips between 200 and 404 as jobs expire, and Google drops it each time.
 */
export const MIN_SERVE_JOBS = 3;

export const CATEGORIES: Category[] = [
  {
    slug: "technology",
    industry: "Technology/Software/IT",
    name: { en: "Technology & IT", ar: "التقنية وتكنولوجيا المعلومات" },
    blurb: {
      en: "Technology roles cover software and web development, data, cloud and infrastructure, cybersecurity, IT support and product management.",
      ar: "تشمل وظائف التقنية تطوير البرمجيات والويب والبيانات والحوسبة السحابية والبنية التحتية والأمن السيبراني والدعم التقني وإدارة المنتجات.",
    },
    tips: {
      en: ["List the exact tools, languages and certifications you use, since recruiters and applicant tracking systems search for them.", "Link a portfolio, GitHub profile or project write-ups where you can.", "Quantify impact: systems shipped, users supported, downtime reduced."],
      ar: ["اذكر الأدوات واللغات والشهادات التي تستخدمها بدقة، فالمسؤولون وأنظمة تتبع المتقدمين يبحثون عنها.", "أضف رابطًا لأعمالك أو حسابك على GitHub أو وصفًا لمشاريعك قدر الإمكان.", "اذكر الأثر بالأرقام: أنظمة أُطلقت أو مستخدمين تم دعمهم أو تقليل فترات التعطل."],
    },
  },
  {
    slug: "marketing",
    industry: "Marketing",
    name: { en: "Marketing", ar: "التسويق" },
    blurb: {
      en: "Marketing roles include digital and performance marketing, social media, content, brand, public relations and marketing management.",
      ar: "تشمل وظائف التسويق التسويق الرقمي والأداء ووسائل التواصل والمحتوى والعلامة التجارية والعلاقات العامة وإدارة التسويق.",
    },
    tips: {
      en: ["Show campaign results with numbers: reach, leads, conversion or return on ad spend.", "Name the platforms and tools you have run campaigns on.", "Include examples of Arabic and English content if you can write in both."],
      ar: ["أظهر نتائج الحملات بالأرقام: الوصول والعملاء المحتملون والتحويل أو العائد على الإنفاق الإعلاني.", "اذكر المنصات والأدوات التي أدرت عليها حملات.", "أرفق أمثلة لمحتوى عربي وإنجليزي إن كنت تكتب باللغتين."],
    },
  },
  {
    slug: "finance",
    industry: "Finance & Banking",
    name: { en: "Finance & Banking", ar: "المالية والبنوك" },
    blurb: {
      en: "Finance roles include accounting, financial analysis, audit, treasury, banking operations, risk and compliance.",
      ar: "تشمل وظائف المالية المحاسبة والتحليل المالي والتدقيق والخزينة وعمليات البنوك وإدارة المخاطر والالتزام.",
    },
    tips: {
      en: ["List professional qualifications and the accounting or ERP systems you have used.", "State the size of the budgets, portfolios or teams you handled.", "Keep the CV precise and well structured, since accuracy is part of the role."],
      ar: ["اذكر المؤهلات المهنية وأنظمة المحاسبة أو تخطيط الموارد التي استخدمتها.", "وضّح حجم الميزانيات أو المحافظ أو الفرق التي أدرتها.", "اجعل السيرة دقيقة ومنظمة، فالدقة جزء من طبيعة العمل."],
    },
  },
  {
    slug: "human-resources",
    industry: "Human Resources",
    name: { en: "Human Resources", ar: "الموارد البشرية" },
    blurb: {
      en: "Human resources roles cover recruitment and talent acquisition, HR operations, payroll, learning and development, and employee relations.",
      ar: "تشمل وظائف الموارد البشرية الاستقطاب والتوظيف وعمليات الموارد البشرية والرواتب والتدريب والتطوير وعلاقات الموظفين.",
    },
    tips: {
      en: ["Mention the HR systems you use and the volume of hiring or employees you supported.", "Highlight experience across more than one country or labour framework where relevant.", "Add HR certifications you hold."],
      ar: ["اذكر أنظمة الموارد البشرية التي تستخدمها وحجم التوظيف أو عدد الموظفين الذين دعمتهم.", "أبرز خبرتك في أكثر من دولة أو إطار عمل عند الاقتضاء.", "أضف شهادات الموارد البشرية التي تحملها."],
    },
  },
  {
    slug: "sales",
    industry: "Sales & Business Development",
    name: { en: "Sales & Business Development", ar: "المبيعات وتطوير الأعمال" },
    blurb: {
      en: "Sales roles include account management, business development, inside and field sales, and regional sales leadership.",
      ar: "تشمل وظائف المبيعات إدارة الحسابات وتطوير الأعمال والمبيعات الداخلية والميدانية وقيادة المبيعات الإقليمية.",
    },
    tips: {
      en: ["Lead with numbers: quota attainment, revenue closed, accounts grown.", "Name the sectors and customer types you sold to.", "Mention the languages you can sell in."],
      ar: ["ابدأ بالأرقام: تحقيق المستهدف والإيرادات المغلقة والحسابات التي نمّيتها.", "اذكر القطاعات وأنواع العملاء الذين بعت لهم.", "اذكر اللغات التي تستطيع البيع بها."],
    },
  },
  {
    slug: "operations-supply-chain",
    industry: "Operations & Supply Chain",
    name: { en: "Operations & Supply Chain", ar: "العمليات وسلاسل الإمداد" },
    blurb: {
      en: "Operations roles include logistics, procurement, warehousing, planning, project and operations management.",
      ar: "تشمل وظائف العمليات اللوجستيات والمشتريات والمستودعات والتخطيط وإدارة المشاريع والعمليات.",
    },
    tips: {
      en: ["Show efficiency gains: cost saved, lead time cut, on-time delivery rate.", "List the systems and processes you have managed.", "Mention relevant certifications."],
      ar: ["أظهر مكاسب الكفاءة: التكلفة الموفّرة وتقليص المدة ونسبة التسليم في الموعد.", "اذكر الأنظمة والعمليات التي أدرتها.", "اذكر الشهادات ذات الصلة."],
    },
  },
  {
    slug: "customer-support",
    industry: "Customer Support",
    name: { en: "Customer Support", ar: "خدمة العملاء" },
    blurb: {
      en: "Customer support roles include customer service, call-centre and chat support, customer success and client relations.",
      ar: "تشمل وظائف خدمة العملاء خدمة العملاء ومراكز الاتصال والدعم عبر المحادثة ونجاح العملاء وعلاقات العملاء.",
    },
    tips: {
      en: ["State the languages you handle customers in.", "Show service results such as satisfaction scores or resolution times.", "Name the support tools and CRMs you know."],
      ar: ["اذكر اللغات التي تتعامل بها مع العملاء.", "أظهر نتائج الخدمة مثل رضا العملاء أو أوقات الحل.", "اذكر أدوات الدعم وأنظمة إدارة العملاء التي تعرفها."],
    },
  },
  {
    slug: "design",
    industry: "Design",
    name: { en: "Design", ar: "التصميم" },
    blurb: {
      en: "Design roles include graphic, UI/UX, product, brand and motion design.",
      ar: "تشمل وظائف التصميم التصميم الجرافيكي وتصميم واجهات وتجربة المستخدم وتصميم المنتجات والهوية والموشن.",
    },
    tips: {
      en: ["A portfolio link matters more than the CV text.", "Show your process and the result for each project.", "Include work in both Arabic and Latin typography if you have it."],
      ar: ["رابط أعمالك أهم من نص السيرة.", "اعرض خطوات عملك ونتيجة كل مشروع.", "أضف أعمالًا بالخط العربي واللاتيني إن وُجدت."],
    },
  },
  {
    slug: "engineering",
    industry: "Construction & Engineering",
    name: { en: "Construction & Engineering", ar: "الإنشاءات والهندسة" },
    blurb: {
      en: "Construction and engineering roles include civil, mechanical and electrical engineering, site and project management, and quantity surveying.",
      ar: "تشمل وظائف الإنشاءات والهندسة الهندسة المدنية والميكانيكية والكهربائية وإدارة المواقع والمشاريع وحصر الكميات.",
    },
    tips: {
      en: ["List project names, values and your role on each.", "Include professional registrations and software skills.", "Mention site safety training."],
      ar: ["اذكر أسماء المشاريع وقيمها ودورك في كل منها.", "أضف التسجيلات المهنية والمهارات البرمجية.", "اذكر تدريب السلامة في المواقع."],
    },
  },
  {
    slug: "retail-ecommerce",
    industry: "Retail & E-commerce",
    name: { en: "Retail & E-commerce", ar: "التجزئة والتجارة الإلكترونية" },
    blurb: {
      en: "Retail and e-commerce roles include store and category management, merchandising, online marketplace and e-commerce operations.",
      ar: "تشمل وظائف التجزئة والتجارة الإلكترونية إدارة المتاجر والفئات والعرض التجاري وعمليات المتاجر الإلكترونية.",
    },
    tips: {
      en: ["Show sales growth, store or category results and inventory handling.", "Name the platforms and POS systems you have used.", "Mention customer-facing language skills."],
      ar: ["أظهر نمو المبيعات ونتائج المتجر أو الفئة وإدارة المخزون.", "اذكر المنصات وأنظمة نقاط البيع التي استخدمتها.", "اذكر مهاراتك اللغوية في التعامل مع العملاء."],
    },
  },
  {
    slug: "hospitality-travel",
    industry: "Aviation, Travel & Hospitality",
    name: { en: "Aviation, Travel & Hospitality", ar: "الطيران والسفر والضيافة" },
    blurb: {
      en: "Aviation, travel and hospitality roles include airline and airport, hotel, tourism, events and guest-service positions.",
      ar: "تشمل وظائف الطيران والسفر والضيافة الطيران والمطارات والفنادق والسياحة والفعاليات وخدمة الضيوف.",
    },
    tips: {
      en: ["List the languages you speak, since guest-facing roles value them.", "Mention the brands, property types or airlines you worked for.", "Show service standards and guest-satisfaction results."],
      ar: ["اذكر اللغات التي تتحدثها، فالوظائف المواجهة للضيوف تقدّرها.", "اذكر العلامات وأنواع المنشآت أو شركات الطيران التي عملت لديها.", "أظهر معايير الخدمة ونتائج رضا الضيوف."],
    },
  },
  {
    slug: "healthcare",
    industry: "Healthcare",
    name: { en: "Healthcare", ar: "الرعاية الصحية" },
    blurb: {
      en: "Healthcare roles include clinical, nursing, allied health, pharmacy and healthcare administration positions.",
      ar: "تشمل وظائف الرعاية الصحية الوظائف السريرية والتمريض والمهن الصحية المساندة والصيدلة والإدارة الصحية.",
    },
    tips: {
      en: ["List licences and registrations clearly and check the licensing requirements of the country you apply to.", "State your specialty, setting and years of experience.", "Keep dates and qualifications exact."],
      ar: ["اذكر التراخيص والتسجيلات بوضوح وتحقق من متطلبات الترخيص في الدولة التي تتقدم إليها.", "وضّح تخصصك وبيئة عملك وسنوات خبرتك.", "اجعل التواريخ والمؤهلات دقيقة."],
    },
  },
  {
    slug: "education",
    industry: "Education",
    name: { en: "Education", ar: "التعليم" },
    blurb: {
      en: "Education roles include teaching, school and university positions, training, curriculum and academic administration.",
      ar: "تشمل وظائف التعليم التدريس والمدارس والجامعات والتدريب والمناهج والإدارة الأكاديمية.",
    },
    tips: {
      en: ["List the subjects, levels and curricula you teach.", "Include teaching qualifications and relevant licences.", "Add results such as student progress or programmes you launched."],
      ar: ["اذكر المواد والمستويات والمناهج التي تدرّسها.", "أضف مؤهلات التدريس والتراخيص ذات الصلة.", "أضف النتائج مثل تقدم الطلاب أو برامج أطلقتها."],
    },
  },
];


function role(
  slug: string,
  titleRe: string,
  en: string,
  ar: string,
  blurbEn: string,
  blurbAr: string,
  tipsEn: string[],
  tipsAr: string[]
): Category {
  return { slug, titleRe, name: { en, ar }, blurb: { en: blurbEn, ar: blurbAr }, tips: { en: tipsEn, ar: tipsAr } };
}

const COMMON_EN = "Tailor your CV to the job description and keep it to one or two pages.";
const COMMON_AR = "خصّص سيرتك الذاتية لوصف الوظيفة واجعلها في صفحة أو صفحتين.";

export const ROLES: Category[] = [
  role("engineer", "engineer", "Engineer", "مهندس",
    "Engineer vacancies span software, civil, mechanical, electrical, network and site roles.",
    "تشمل وظائف المهندسين البرمجيات والمدني والميكانيكي والكهربائي والشبكات والمواقع.",
    ["Name the engineering discipline and the tools or standards you work with.", "List projects with scale and your role.", COMMON_EN],
    ["حدد تخصصك الهندسي والأدوات أو المعايير التي تعمل بها.", "اذكر المشاريع وحجمها ودورك فيها.", COMMON_AR]),
  role("developer", "developer", "Developer", "مطوّر",
    "Developer vacancies include full-stack, front-end, back-end, mobile and application development roles.",
    "تشمل وظائف المطورين تطوير الواجهات الكاملة والأمامية والخلفية والجوال والتطبيقات.",
    ["List your languages and frameworks near the top.", "Link GitHub or live projects.", COMMON_EN],
    ["اذكر لغات البرمجة والأطر في أعلى السيرة.", "أضف رابط GitHub أو مشاريع منشورة.", COMMON_AR]),
  role("manager", "manager", "Manager", "مدير",
    "Manager vacancies cover project, product, operations, sales, marketing, finance and general management roles.",
    "تشمل وظائف المديرين إدارة المشاريع والمنتجات والعمليات والمبيعات والتسويق والمالية والإدارة العامة.",
    ["Show team size, budget and results you were accountable for.", "Lead with outcomes rather than duties.", COMMON_EN],
    ["أظهر حجم الفريق والميزانية والنتائج التي كنت مسؤولًا عنها.", "ابدأ بالنتائج بدل المهام.", COMMON_AR]),
  role("project-manager", "project manager", "Project Manager", "مدير مشروع",
    "Project manager vacancies cover IT, construction, engineering, marketing and business projects.",
    "تشمل وظائف مديري المشاريع مشاريع التقنية والإنشاءات والهندسة والتسويق والأعمال.",
    ["Mention project value, duration and team size.", "List methodologies and certifications you hold.", COMMON_EN],
    ["اذكر قيمة المشروع ومدته وحجم الفريق.", "اذكر المنهجيات والشهادات التي تحملها.", COMMON_AR]),
  role("sales", "\\bsales\\b", "Sales", "مبيعات",
    "Sales vacancies include sales executives, representatives, account managers and business development roles.",
    "تشمل وظائف المبيعات مسؤولي المبيعات والمندوبين ومديري الحسابات وتطوير الأعمال.",
    ["Lead with targets met and revenue closed.", "Name the products and customer types you sold to.", COMMON_EN],
    ["ابدأ بالمستهدفات المحققة والإيرادات المغلقة.", "اذكر المنتجات وأنواع العملاء.", COMMON_AR]),
  role("analyst", "analyst", "Analyst", "محلل",
    "Analyst vacancies include data, business, financial, systems and security analysts.",
    "تشمل وظائف المحللين تحليل البيانات والأعمال والمالية والأنظمة والأمن.",
    ["List the tools you use, such as SQL, Excel, Power BI or Python.", "Show decisions your analysis changed.", COMMON_EN],
    ["اذكر الأدوات التي تستخدمها مثل SQL وExcel وPower BI وPython.", "أظهر القرارات التي غيّرها تحليلك.", COMMON_AR]),
  role("designer", "designer", "Designer", "مصمم",
    "Designer vacancies include graphic, UI/UX, product and brand designers.",
    "تشمل وظائف المصممين المصمم الجرافيكي وواجهات وتجربة المستخدم والمنتجات والهوية.",
    ["Link a portfolio.", "Show your process and results.", COMMON_EN],
    ["أضف رابط أعمالك.", "اعرض خطوات عملك ونتائجه.", COMMON_AR]),
  role("customer-service", "customer (service|support|success)", "Customer Service", "خدمة العملاء",
    "Customer service vacancies include support agents, customer success and client-care roles.",
    "تشمل وظائف خدمة العملاء موظفي الدعم ونجاح العملاء ورعاية العملاء.",
    ["State the languages you support customers in.", "Show service results such as response time or satisfaction.", COMMON_EN],
    ["اذكر اللغات التي تدعم بها العملاء.", "أظهر نتائج الخدمة مثل زمن الاستجابة أو الرضا.", COMMON_AR]),
  role("hr", "(\\bhr\\b|human resources|recruit|talent acquisition)", "HR & Recruitment", "الموارد البشرية والتوظيف",
    "HR vacancies include recruiters, HR business partners, payroll and talent acquisition roles.",
    "تشمل وظائف الموارد البشرية المستقطبين وشركاء الأعمال والرواتب واستقطاب المواهب.",
    ["Mention hiring volumes and the HR systems you use.", "Add HR certifications.", COMMON_EN],
    ["اذكر حجم التوظيف وأنظمة الموارد البشرية التي تستخدمها.", "أضف شهادات الموارد البشرية.", COMMON_AR]),
  role("devops-cloud", "(devops|cloud|sre\\b|infrastructure)", "DevOps & Cloud", "ديف أوبس والحوسبة السحابية",
    "DevOps and cloud vacancies include DevOps, site reliability, cloud and infrastructure engineers.",
    "تشمل وظائف ديف أوبس والسحابة مهندسي ديف أوبس وموثوقية المواقع والسحابة والبنية التحتية.",
    ["List cloud platforms, CI/CD and infrastructure-as-code tools.", "Show uptime or deployment improvements.", COMMON_EN],
    ["اذكر منصات السحابة وأدوات CI/CD والبنية ككود.", "أظهر تحسن التوفر أو النشر.", COMMON_AR]),
  role("accountant", "account(ant|ing)", "Accountant", "محاسب",
    "Accounting vacancies include accountants, senior accountants, accounts payable and receivable and finance officers.",
    "تشمل وظائف المحاسبة المحاسبين والمحاسبين الأوائل والحسابات الدائنة والمدينة وموظفي المالية.",
    ["List accounting systems and qualifications.", "State the volumes you handled.", COMMON_EN],
    ["اذكر أنظمة المحاسبة والمؤهلات.", "وضّح حجم العمل الذي تولّيته.", COMMON_AR]),
  role("operations", "operations", "Operations", "عمليات",
    "Operations vacancies include operations managers, executives, coordinators and logistics roles.",
    "تشمل وظائف العمليات مديري العمليات والتنفيذيين والمنسقين واللوجستيات.",
    ["Show efficiency gains and cost savings.", "List systems and processes you managed.", COMMON_EN],
    ["أظهر مكاسب الكفاءة وتوفير التكاليف.", "اذكر الأنظمة والعمليات التي أدرتها.", COMMON_AR]),
  { slug: "remote", workType: "remote", name: { en: "Remote", ar: "عن بُعد" },
    blurb: { en: "Remote vacancies let you work from outside the office; check the employer's location or time-zone requirements before applying.", ar: "تتيح الوظائف عن بُعد العمل من خارج المكتب؛ تحقق من متطلبات الموقع أو المنطقة الزمنية لدى صاحب العمل قبل التقديم." },
    tips: { en: ["Show experience working independently across time zones.", "List the collaboration tools you use.", COMMON_EN], ar: ["أظهر خبرتك في العمل باستقلالية عبر مناطق زمنية.", "اذكر أدوات التعاون التي تستخدمها.", COMMON_AR] } },
];

// Searches Americans make that the shared roles miss. Only on AmericaJobCopilot,
// and counting only jobs with a page of their own, so every row leads somewhere.
const US_TIP_EN = "Tailor your resume to the posting and keep it to one or two pages.";
const usRole = (...args: Parameters<typeof role>): Category => ({ ...role(...args), usaOnly: true });

export const USA_ROLES: Category[] = [
  usRole("software-engineer", "\\bsoftware (development )?(engineer|developer)|\\bswe\\b", "Software Engineer", "مهندس برمجيات",
    "Software engineer openings range from new-graduate to principal level, across back-end, front-end, mobile, infrastructure and AI teams.",
    "تتراوح وظائف مهندسي البرمجيات من حديثي التخرج إلى المستويات العليا، في فرق الخلفيات والواجهات والجوال والبنية التحتية والذكاء الاصطناعي.",
    ["Put your main languages and systems in the first third of the page.", "Describe scale: users, requests, data size or team size.", US_TIP_EN],
    ["ضع لغاتك وأنظمتك الرئيسية في الثلث الأول من الصفحة.", "صف الحجم: المستخدمون أو الطلبات أو البيانات أو الفريق.", COMMON_AR]),
  usRole("account-executive", "\\baccount executive", "Account Executive", "مسؤول حسابات مبيعات",
    "Account executives own the sale from first meeting to signature. Postings are usually split by customer size, such as small business, mid-market and enterprise.",
    "يتولى مسؤول الحسابات البيع من أول اجتماع حتى التوقيع، وتُقسَّم الإعلانات عادةً حسب حجم العميل: صغير أو متوسط أو مؤسسي.",
    ["State your quota and how much of it you reached.", "Name your usual deal size, sales cycle and customer type.", US_TIP_EN],
    ["اذكر المستهدف ونسبة ما حققته منه.", "اذكر حجم الصفقات المعتاد ومدة دورة البيع ونوع العملاء.", COMMON_AR]),
  usRole("technician", "\\btechnicians?\\b", "Technician", "فني",
    "Technician openings include automotive, electrical, manufacturing, test, field service and laboratory work, often with set shifts.",
    "تشمل وظائف الفنيين السيارات والكهرباء والتصنيع والاختبار والخدمة الميدانية والمختبرات، وغالبًا بمناوبات محددة.",
    ["List certifications, equipment and the tools you can use without supervision.", "Say which shifts you can work and whether you can travel to sites.", US_TIP_EN],
    ["اذكر الشهادات والمعدات والأدوات التي تستخدمها من دون إشراف.", "اذكر المناوبات التي تناسبك وإن كنت تستطيع التنقل بين المواقع.", COMMON_AR]),
  usRole("product-manager", "\\bproduct manager", "Product Manager", "مدير منتج",
    "Product managers decide what gets built and why. Openings cover consumer apps, business software, data platforms, payments and hardware.",
    "يحدد مديرو المنتجات ما يُبنى ولماذا، وتشمل الوظائف التطبيقات الاستهلاكية وبرمجيات الأعمال ومنصات البيانات والمدفوعات والأجهزة.",
    ["Lead with a product you shipped and the number it moved.", "Show how you chose between options, not only what you launched.", US_TIP_EN],
    ["ابدأ بمنتج أطلقته والرقم الذي حسّنه.", "أظهر كيف اخترت بين البدائل لا ما أطلقته فقط.", COMMON_AR]),
  usRole("internship", "\\b(interns?|internships?|co-op)\\b", "Internship", "تدريب",
    "Internship openings for students and recent graduates, including summer programs, semester placements and co-ops in engineering, business, research and design.",
    "فرص تدريب للطلاب وحديثي التخرج، تشمل البرامج الصيفية والفصلية والتعاونية في الهندسة والأعمال والبحث والتصميم.",
    ["Add your expected graduation date and the semester you are available.", "Link a class or personal project that matches the team's work.", US_TIP_EN],
    ["أضف موعد تخرجك المتوقع والفصل الذي تتوفر فيه.", "أضف رابط مشروع دراسي أو شخصي يناسب عمل الفريق.", COMMON_AR]),
  usRole("machine-learning", "machine learning|\\b(ml|ai) (engineer|research|scientist)", "AI & Machine Learning", "الذكاء الاصطناعي وتعلم الآلة",
    "AI and machine learning openings include machine learning engineers, applied AI engineers and research scientists working on models, data and products.",
    "تشمل وظائف الذكاء الاصطناعي وتعلم الآلة مهندسي تعلم الآلة والذكاء الاصطناعي التطبيقي وعلماء الأبحاث العاملين على النماذج والبيانات والمنتجات.",
    ["Separate research from production work, and say what reached real users.", "Name the frameworks, model types and data sizes you worked with.", US_TIP_EN],
    ["افصل بين العمل البحثي والإنتاجي، واذكر ما وصل إلى مستخدمين فعليين.", "اذكر الأطر وأنواع النماذج وأحجام البيانات التي عملت عليها.", COMMON_AR]),
  usRole("nurse", "\\b(nurses?|rn|lpn)\\b", "Nurse", "تمريض",
    "Nursing openings include registered nurses, licensed practical nurses and nurse practitioners in clinics, hospitals, home care and telehealth.",
    "تشمل وظائف التمريض الممرضين المسجّلين والعمليين المرخّصين والممرضين الممارسين في العيادات والمستشفيات والرعاية المنزلية والرعاية عن بُعد.",
    ["Put your license, state and expiration date at the top, and say if it is a multistate license.", "Name your units, patient ratios and certifications such as BLS or ACLS.", US_TIP_EN],
    ["ضع ترخيصك والولاية وتاريخ الانتهاء في الأعلى، واذكر إن كان ساريًا في عدة ولايات.", "اذكر الأقسام ونسبة المرضى والشهادات مثل BLS أو ACLS.", COMMON_AR]),
  usRole("administrative-assistant", "\\b(executive|administrative|admin|personal) assistant|\\boffice (manager|coordinator|assistant)|\\breceptionist", "Administrative Assistant", "مساعد إداري",
    "Administrative openings include administrative and executive assistants, office managers, office coordinators and receptionists.",
    "تشمل الوظائف الإدارية المساعدين الإداريين والتنفيذيين ومديري المكاتب ومنسقيها وموظفي الاستقبال.",
    ["Say how many people you supported and at what level.", "List calendar, travel, expense and document tools by name.", US_TIP_EN],
    ["اذكر عدد من دعمتهم ومستواهم الوظيفي.", "اذكر أدوات المواعيد والسفر والمصروفات والمستندات بالاسم.", COMMON_AR]),
  usRole("cybersecurity", "cyber ?security|\\b(security|detection|threat) (engineer|analyst|architect|researcher)", "Cybersecurity", "الأمن السيبراني",
    "Cybersecurity openings include security engineers, analysts, architects and researchers working on products, cloud systems and incident response.",
    "تشمل وظائف الأمن السيبراني المهندسين والمحللين والمعماريين والباحثين العاملين على المنتجات والأنظمة السحابية والاستجابة للحوادث.",
    ["List certifications, and any clearance you already hold.", "Describe an incident or weakness you handled without naming the client.", US_TIP_EN],
    ["اذكر الشهادات وأي تصريح أمني تحمله.", "صف حادثة أو ثغرة عالجتها من دون ذكر اسم العميل.", COMMON_AR]),
  usRole("sales-representative", "\\bsales (development |service )?(rep|representative)s?\\b|\\b(sdr|bdr)\\b", "Sales Representative", "مندوب مبيعات",
    "Sales representative openings include inside, outside and sales development roles, many of them open to people early in their career.",
    "تشمل وظائف مندوبي المبيعات المبيعات الداخلية والميدانية وتطوير المبيعات، وكثير منها متاح لمن هم في بداية مسيرتهم.",
    ["Give daily activity and results: calls, meetings booked, deals closed.", "Ask how pay splits between base and commission before you accept.", US_TIP_EN],
    ["اذكر نشاطك اليومي ونتائجك: المكالمات والاجتماعات والصفقات.", "اسأل عن تقسيم الأجر بين الثابت والعمولة قبل القبول.", COMMON_AR]),
  usRole("entry-level", "\\bentry[- ]level|\\bnew grad|\\bearly career|\\bjunior\\b", "Entry-Level", "للمبتدئين",
    "Openings whose title says entry level, junior, early career or new grad, in technology, sales, research, healthcare and skilled trades.",
    "وظائف يذكر مسماها أنها للمبتدئين أو حديثي التخرج أو بداية المسيرة، في التقنية والمبيعات والبحث والرعاية الصحية والمهن الفنية.",
    ["Apply if you meet most of the list; projects and part-time work can count as experience.", "Check whether the program has a fixed start date or graduation year.", US_TIP_EN],
    ["قدّم إن كنت تستوفي معظم القائمة، فالمشاريع والعمل الجزئي قد يُحسبان خبرة.", "تحقق من وجود موعد بدء ثابت أو سنة تخرج محددة للبرنامج.", COMMON_AR]),
  usRole("data-scientist", "\\bdata scien", "Data Scientist", "عالم بيانات",
    "Data scientist openings cover product analytics, experimentation, forecasting, risk and applied machine learning.",
    "تشمل وظائف علماء البيانات تحليلات المنتجات والتجارب والتوقع والمخاطر وتعلم الآلة التطبيقي.",
    ["Name a decision that changed because of your analysis.", "List SQL, Python or R along with the statistical methods you really use.", US_TIP_EN],
    ["اذكر قرارًا تغيّر بسبب تحليلك.", "اذكر SQL وPython أو R مع الأساليب الإحصائية التي تستخدمها فعلًا.", COMMON_AR]),
  usRole("solutions-engineer", "\\bsolutions? (engineer|architect)", "Solutions Engineer", "مهندس حلول",
    "Solutions engineers and architects help customers choose, test and set up technical products, usually working beside the sales team.",
    "يساعد مهندسو الحلول ومعماريوها العملاء على اختيار المنتجات التقنية واختبارها وإعدادها، وغالبًا إلى جانب فريق المبيعات.",
    ["Show both sides: a technical setup you built and a customer you won over.", "Mention demos, proofs of concept and the systems you connected.", US_TIP_EN],
    ["أظهر الجانبين: إعدادًا تقنيًا بنيته وعميلًا أقنعته.", "اذكر العروض التوضيحية وإثباتات المفهوم والأنظمة التي ربطتها.", COMMON_AR]),
  usRole("financial-analyst", "\\bfinancial analyst|fp&a", "Financial Analyst", "محلل مالي",
    "Financial analyst openings include budgeting, forecasting, reporting and financial planning roles at companies of every size.",
    "تشمل وظائف المحللين الماليين إعداد الميزانيات والتوقعات والتقارير والتخطيط المالي في شركات من كل الأحجام.",
    ["State the size of the budget or business you supported.", "Name your modeling, reporting and accounting tools.", US_TIP_EN],
    ["اذكر حجم الميزانية أو النشاط الذي دعمته.", "اذكر أدوات النمذجة والتقارير والمحاسبة التي تستخدمها.", COMMON_AR]),
];

// First entry wins on a repeated slug ("sales" is both a field and a role),
// matching getCategory(). Without this the sitemap listed those URLs twice.
export const ALL_CATEGORIES: Category[] = [...CATEGORIES, ...ROLES, ...USA_ROLES].filter(
  (c, i, all) => all.findIndex((x) => x.slug === c.slug) === i
);

/**
 * Roles that list almost the same jobs as a field on AmericaJobCopilot (over 80%
 * shared), where Google left out both pages of the pair. The role's address leads
 * to the field's page. The Gulf site keeps both: its pages are already ranked.
 */
const SAME_AS_USA: Record<string, string> = { hr: "human-resources", "customer-service": "customer-support" };

/** The slug to use instead, when this one has no page of its own on the site. */
export const mergedInto = (site: SiteId, slug: string): string | undefined => (site === "usa" ? SAME_AS_USA[slug] : undefined);

export const categoriesOf = (site: SiteId): Category[] => ALL_CATEGORIES.filter((c) => !mergedInto(site, c.slug) && (site === "usa" || !c.usaOnly));

const titleRegexes = new Map<string, RegExp>();
function titleRegex(source: string): RegExp {
  let re = titleRegexes.get(source);
  if (!re) titleRegexes.set(source, (re = new RegExp(source, "i")));
  return re;
}

/** Does a live job belong to this field / role / work-type page? */
export function jobMatches(
  c: Category,
  job: { title: string; industry: string | null; workType: string | null; page?: boolean }
): boolean {
  if (c.usaOnly && !job.page) return false;
  if (c.industry) return job.industry === c.industry;
  if (c.titleRe) return titleRegex(c.titleRe).test(job.title);
  if (c.workType) return job.workType === c.workType;
  return false;
}

export function getCategory(slug: string, site: SiteId): Category | undefined {
  return ALL_CATEGORIES.find((c) => c.slug === slug && (site === "usa" || !c.usaOnly));
}
