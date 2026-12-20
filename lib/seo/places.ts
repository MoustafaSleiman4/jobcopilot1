// Hand-written, bilingual content for the public "Jobs in <place>" landing
// pages (app/[locale]/jobs/[slug]). Each entry is deliberately specific to its
// place — real employers, zones, national programs — rather than one template
// with the name swapped, because near-identical "doorway" pages are exactly
// what search engines demote. No salary figures or visa rules are stated:
// those change and a wrong number is worse than none, so pages point readers
// to official sources for anything legal.
//
// `terms` are SQL ILIKE patterns matched against retrieved_jobs.location to
// pull the live job count / latest openings (see lib/seo/liveJobs.ts). They
// must not contain commas or parentheses (PostgREST `or` syntax), and "oman"
// is anchored so it can't match "Romania".

export type PlaceCopy = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  sectors: { name: string; note: string }[];
  tips: string[];
  faq: { q: string; a: string }[];
};

export type Place = {
  slug: string;
  kind: "country" | "city";
  /** Slug of the parent country, for cities. */
  parent?: string;
  name: { en: string; ar: string };
  terms: string[];
  en: PlaceCopy;
  ar: PlaceCopy;
};

export const PLACES: Place[] = [
  // ───────────────────────────── Countries ─────────────────────────────
  {
    slug: "saudi-arabia",
    kind: "country",
    name: { en: "Saudi Arabia", ar: "السعودية" },
    terms: ["%saudi%", "%riyadh%", "%jeddah%", "%dammam%", "%khobar%", "%jubail%", "%madinah%", "%medina%"],
    en: {
      metaTitle: "Jobs in Saudi Arabia: Latest Openings & Application Tips",
      metaDescription:
        "Browse live job openings in Saudi Arabia, learn which sectors are hiring under Vision 2030, and build a CV that gets noticed in Riyadh, Jeddah and Dammam.",
      h1: "Jobs in Saudi Arabia",
      intro: [
        "Saudi Arabia is the largest job market in the Gulf. Vision 2030 has pushed hiring far beyond oil: giga-projects such as NEOM, Red Sea Global, Qiddiya and ROSHN, a fast-growing tourism and entertainment sector, new financial and technology employers, and the regional-headquarters programme that has drawn international companies to Riyadh all create demand for engineers, project managers, finance professionals, healthcare staff and technologists.",
        "Employers in the Kingdom also work within nationalisation programmes (often called Saudization or Nitaqat), so many roles prioritise Saudi nationals while specialist and senior positions remain open to experienced expatriates. Arabic is a clear advantage for client-facing and government-related roles, while English is the working language in most multinational and technical teams.",
      ],
      sectors: [
        { name: "Construction & engineering", note: "Giga-projects, infrastructure, utilities and real estate development." },
        { name: "Energy & petrochemicals", note: "Oil and gas, power, renewables and industrial manufacturing." },
        { name: "Technology & digital", note: "Software, data, cybersecurity and government digital transformation." },
        { name: "Healthcare", note: "Hospitals, clinics and a growing private healthcare sector." },
        { name: "Tourism, hospitality & retail", note: "Hotels, entertainment, events and consumer brands." },
        { name: "Banking & finance", note: "Banks, fintech, insurance and investment firms." },
      ],
      tips: [
        "Put your nationality, current location and notice period near the top of your CV; Saudi recruiters usually look for them first.",
        "Mention Arabic and English levels honestly. Arabic fluency is a real differentiator in many roles.",
        "List professional licences and certifications (for example engineering, nursing or PMP) and be ready to provide attested degree documents.",
        "Check visa and work-permit rules on official Saudi government sources — they change, and no genuine employer asks you to pay to be hired.",
      ],
      faq: [
        {
          q: "Which cities hire the most in Saudi Arabia?",
          a: "Riyadh is the largest hub for corporate, government and technology roles, Jeddah leads for trade, logistics and tourism, and the Eastern Province (Dammam, Al Khobar, Jubail) is the centre for energy and industrial jobs.",
        },
        {
          q: "Do I need Arabic to work in Saudi Arabia?",
          a: "Not for every role. Many multinational, technical and healthcare positions use English, but Arabic is strongly preferred for government-related, HR, customer-facing and legal roles.",
        },
        {
          q: "How can GulfJobCopilot help me find a job in Saudi Arabia?",
          a: "GulfJobCopilot gathers openings from job boards and company career pages, matches them to your resume, helps you tailor your CV and cover letter, and tracks your applications. You can browse for free; applying with Pro unlocks the application links.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في السعودية: أحدث الفرص ونصائح التقديم",
      metaDescription:
        "تصفّح وظائف شاغرة في السعودية الآن، وتعرّف على القطاعات التي توظّف في ظل رؤية 2030، وأعدّ سيرة ذاتية مميزة للتقديم في الرياض وجدة والدمام.",
      h1: "وظائف في السعودية",
      intro: [
        "تُعدّ السعودية أكبر سوق عمل في الخليج. فقد دفعت رؤية 2030 التوظيف إلى ما هو أبعد من النفط: مشاريع عملاقة مثل نيوم والبحر الأحمر والقدية وروشن، وقطاع سياحة وترفيه سريع النمو، وجهات مالية وتقنية جديدة، وبرنامج المقرات الإقليمية الذي جذب شركات عالمية إلى الرياض. وكل ذلك يخلق طلبًا على المهندسين ومديري المشاريع والمختصين في المالية والرعاية الصحية والتقنية.",
        "كما تعمل الشركات في المملكة ضمن برامج التوطين (المعروفة بنطاقات)، لذلك تعطي كثير من الوظائف الأولوية للمواطنين السعوديين، بينما تبقى الوظائف المتخصصة والعليا مفتوحة أمام أصحاب الخبرة من المقيمين. وتُعدّ اللغة العربية ميزة واضحة في الوظائف المرتبطة بالعملاء والجهات الحكومية، بينما تُستخدم الإنجليزية غالبًا في الشركات متعددة الجنسيات والفرق التقنية.",
      ],
      sectors: [
        { name: "الإنشاءات والهندسة", note: "المشاريع العملاقة والبنية التحتية والمرافق والتطوير العقاري." },
        { name: "الطاقة والبتروكيماويات", note: "النفط والغاز والكهرباء والطاقة المتجددة والصناعات التحويلية." },
        { name: "التقنية والتحول الرقمي", note: "البرمجيات والبيانات والأمن السيبراني والتحول الرقمي الحكومي." },
        { name: "الرعاية الصحية", note: "المستشفيات والعيادات وقطاع صحي خاص متنامٍ." },
        { name: "السياحة والضيافة والتجزئة", note: "الفنادق والترفيه والفعاليات والعلامات التجارية الاستهلاكية." },
        { name: "البنوك والمالية", note: "البنوك والتقنية المالية والتأمين وشركات الاستثمار." },
      ],
      tips: [
        "اذكر جنسيتك وموقعك الحالي وفترة الإشعار في أعلى سيرتك الذاتية، فهذه أول ما يبحث عنه المسؤولون عن التوظيف.",
        "وضّح مستوى العربية والإنجليزية بصدق؛ فإتقان العربية يصنع فرقًا حقيقيًا في كثير من الوظائف.",
        "أدرج الرخص والشهادات المهنية (مثل الهندسة أو التمريض أو PMP) وجهّز شهاداتك الجامعية موثّقة عند الطلب.",
        "راجع أنظمة التأشيرة وتصاريح العمل في المصادر الحكومية الرسمية فقط، ولا تدفع مالًا مقابل الحصول على وظيفة؛ فأصحاب العمل الحقيقيون لا يطلبون ذلك.",
      ],
      faq: [
        {
          q: "ما أكثر المدن توظيفًا في السعودية؟",
          a: "الرياض هي المركز الأكبر للوظائف المؤسسية والحكومية والتقنية، وجدة تتصدر في التجارة والخدمات اللوجستية والسياحة، والمنطقة الشرقية (الدمام والخبر والجبيل) هي مركز وظائف الطاقة والصناعة.",
        },
        {
          q: "هل أحتاج إلى العربية للعمل في السعودية؟",
          a: "ليس في كل الوظائف. فكثير من وظائف الشركات العالمية والوظائف التقنية والصحية تستخدم الإنجليزية، لكن العربية مفضّلة بقوة في الوظائف الحكومية والموارد البشرية وخدمة العملاء والقانونية.",
        },
        {
          q: "كيف يساعدني GulfJobCopilot في إيجاد وظيفة في السعودية؟",
          a: "يجمع GulfJobCopilot الوظائف من مواقع التوظيف وصفحات الشركات، ويطابقها مع سيرتك الذاتية، ويساعدك على تخصيص سيرتك ورسالة التقديم، ويتابع طلباتك. يمكنك التصفح مجانًا، بينما يفتح الاشتراك المميز (Pro) روابط التقديم.",
        },
      ],
    },
  },
  {
    slug: "uae",
    kind: "country",
    name: { en: "United Arab Emirates", ar: "الإمارات" },
    terms: ["%emirates%", "%uae%", "%dubai%", "%abu dhabi%", "%sharjah%", "%ajman%", "%ras al khaimah%"],
    en: {
      metaTitle: "Jobs in the UAE: Latest Openings & Application Tips",
      metaDescription:
        "Find live job openings across the UAE — Dubai, Abu Dhabi, Sharjah and beyond — plus guidance on the sectors hiring and how to apply from inside or outside the country.",
      h1: "Jobs in the UAE",
      intro: [
        "The UAE is the Gulf's most international job market. Dubai combines trade, logistics, aviation, real estate, hospitality and a large technology and media scene, while Abu Dhabi anchors energy, government-linked investment, finance and advanced industry. Free zones such as DIFC, DMCC, Dubai Internet City and ADGM host thousands of companies, so employers range from global banks and airlines to start-ups.",
        "Hiring is fast and competitive: recruiters often screen a CV in seconds, expect a short, clear, one-to-two-page document, and commonly ask about your notice period and visa status early on. Many roles are open to candidates applying from abroad, but employers generally prefer people who can start soon.",
      ],
      sectors: [
        { name: "Technology & digital", note: "Software, data, e-commerce, fintech and cloud roles across both emirates." },
        { name: "Finance & banking", note: "DIFC and ADGM firms, banks, insurance and wealth management." },
        { name: "Aviation, travel & hospitality", note: "Airlines, airports, hotels, tourism and events." },
        { name: "Real estate & construction", note: "Developers, contractors, facilities management and design." },
        { name: "Sales, marketing & retail", note: "Consumer brands, agencies, trading companies and luxury retail." },
        { name: "Logistics & trade", note: "Ports, free zones, freight forwarding and supply chain." },
      ],
      tips: [
        "Keep your CV to one or two pages and lead with your latest role, key achievements and measurable results.",
        "State your visa status (resident, visit visa, or outside the UAE) and your notice period — recruiters ask for both.",
        "Tailor each application to the job description; many companies use applicant-tracking systems that match keywords.",
        "Verify any employer before sharing documents, and never pay a fee for a job offer. Check visa rules on official UAE government sources.",
      ],
      faq: [
        {
          q: "Can I find a job in the UAE before moving there?",
          a: "Yes. Many employers interview by video and sponsor the work visa for the right candidate, although companies often prefer applicants who are already in the country or can join quickly.",
        },
        {
          q: "Is Dubai or Abu Dhabi better for job seekers?",
          a: "Dubai has the larger and more varied market — especially in trade, hospitality, technology and marketing. Abu Dhabi is stronger for energy, government-linked entities, finance and advanced industry.",
        },
        {
          q: "How does GulfJobCopilot help with UAE job applications?",
          a: "It matches live openings to your resume, helps you rewrite your CV for applicant-tracking systems, drafts tailored cover letters and tracks every application. Browsing is free; Pro unlocks applying.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في الإمارات: أحدث الفرص ونصائح التقديم",
      metaDescription:
        "اعثر على وظائف شاغرة في الإمارات — دبي وأبوظبي والشارقة وغيرها — مع إرشادات حول القطاعات التي توظّف وطريقة التقديم من داخل الدولة أو خارجها.",
      h1: "وظائف في الإمارات",
      intro: [
        "تُعدّ الإمارات أكثر أسواق العمل الخليجية انفتاحًا على العالم. فدبي تجمع التجارة والخدمات اللوجستية والطيران والعقارات والضيافة ومشهدًا تقنيًا وإعلاميًا كبيرًا، بينما تتركز في أبوظبي الطاقة والاستثمار المرتبط بالحكومة والتمويل والصناعات المتقدمة. وتستضيف المناطق الحرة مثل مركز دبي المالي العالمي وDMCC ومدينة دبي للإنترنت وسوق أبوظبي العالمي آلاف الشركات، فتتنوع جهات التوظيف بين البنوك والطيران العالمية والشركات الناشئة.",
        "التوظيف سريع وتنافسي؛ إذ يفحص المسؤولون السيرة الذاتية في ثوانٍ، ويتوقعون وثيقة واضحة من صفحة إلى صفحتين، ويسألون مبكرًا عن فترة الإشعار وحالة التأشيرة. كثير من الوظائف مفتوحة للمتقدمين من خارج الدولة، لكن الشركات تفضّل عادةً من يستطيع المباشرة سريعًا.",
      ],
      sectors: [
        { name: "التقنية والتحول الرقمي", note: "البرمجيات والبيانات والتجارة الإلكترونية والتقنية المالية والحوسبة السحابية." },
        { name: "المالية والبنوك", note: "شركات مركز دبي المالي وسوق أبوظبي العالمي والبنوك والتأمين وإدارة الثروات." },
        { name: "الطيران والسفر والضيافة", note: "شركات الطيران والمطارات والفنادق والسياحة والفعاليات." },
        { name: "العقارات والإنشاءات", note: "المطورون والمقاولون وإدارة المرافق والتصميم." },
        { name: "المبيعات والتسويق والتجزئة", note: "العلامات التجارية والوكالات وشركات التجارة وتجارة التجزئة الفاخرة." },
        { name: "اللوجستيات والتجارة", note: "الموانئ والمناطق الحرة والشحن وسلاسل الإمداد." },
      ],
      tips: [
        "اجعل سيرتك الذاتية في صفحة أو صفحتين، وابدأ بآخر وظيفة لك وأبرز إنجازاتك ونتائجك القابلة للقياس.",
        "وضّح حالة التأشيرة (مقيم أو زيارة أو خارج الدولة) وفترة الإشعار، فكلاهما يُسأل عنه دائمًا.",
        "خصّص كل طلب بحسب الوصف الوظيفي؛ فكثير من الشركات تستخدم أنظمة تتبع المتقدمين التي تطابق الكلمات المفتاحية.",
        "تحقق من جهة العمل قبل مشاركة أي مستندات، ولا تدفع رسومًا مقابل عرض وظيفي. وراجع أنظمة التأشيرات في المصادر الحكومية الإماراتية الرسمية.",
      ],
      faq: [
        {
          q: "هل يمكنني إيجاد وظيفة في الإمارات قبل الانتقال إليها؟",
          a: "نعم. تجري كثير من الشركات المقابلات عبر الفيديو وتتكفل بتأشيرة العمل للمرشح المناسب، مع أن الشركات غالبًا تفضّل المتقدمين الموجودين في الدولة أو القادرين على المباشرة سريعًا.",
        },
        {
          q: "أيهما أفضل للباحث عن عمل: دبي أم أبوظبي؟",
          a: "لدبي سوق أكبر وأكثر تنوعًا، خاصة في التجارة والضيافة والتقنية والتسويق. أما أبوظبي فهي أقوى في الطاقة والجهات المرتبطة بالحكومة والتمويل والصناعات المتقدمة.",
        },
        {
          q: "كيف يساعدني GulfJobCopilot في التقديم على وظائف الإمارات؟",
          a: "يطابق الوظائف الحية مع سيرتك الذاتية، ويساعدك على إعادة صياغتها لأنظمة تتبع المتقدمين، ويكتب رسائل تقديم مخصصة، ويتابع كل طلب. التصفح مجاني، والاشتراك المميز (Pro) يفتح التقديم.",
        },
      ],
    },
  },
  {
    slug: "qatar",
    kind: "country",
    name: { en: "Qatar", ar: "قطر" },
    terms: ["%qatar%", "%doha%", "%lusail%"],
    en: {
      metaTitle: "Jobs in Qatar: Latest Openings & Application Tips",
      metaDescription:
        "Explore live job openings in Qatar, from energy and finance to healthcare and education, with practical tips for applying in Doha.",
      h1: "Jobs in Qatar",
      intro: [
        "Qatar's economy is built on natural gas, and QatarEnergy and its partners remain major employers of engineers and technical specialists. The country has also invested heavily in finance through the Qatar Financial Centre, in education and research through Qatar Foundation, in aviation through Qatar Airways and Hamad International Airport, and in healthcare, creating steady demand well beyond the energy sector.",
        "The market is smaller than Saudi Arabia's or the UAE's, which means fewer openings but often a closer, relationship-driven hiring process. Qatarisation policies shape public-sector and some corporate hiring, while specialist, technical and senior roles continue to recruit internationally.",
      ],
      sectors: [
        { name: "Energy & engineering", note: "LNG, oil and gas, utilities, construction and project delivery." },
        { name: "Healthcare", note: "Public and private hospitals, nursing, allied health and administration." },
        { name: "Education & research", note: "Universities, schools and research institutions." },
        { name: "Aviation & logistics", note: "Airline, airport, freight and supply-chain roles." },
        { name: "Finance & banking", note: "Banks, insurance and Qatar Financial Centre firms." },
        { name: "Hospitality & events", note: "Hotels, tourism, retail and large-scale events." },
      ],
      tips: [
        "Highlight specific technical skills, certifications and project experience; Qatar's biggest employers hire against clear technical requirements.",
        "Expect background and document checks, including attested degrees, so keep certificates scanned and ready.",
        "Network on professional platforms and respond quickly — recruiters in a smaller market often move fast on strong profiles.",
        "Check visa and work-permit rules on official Qatari government sources, and never pay anyone for a job offer.",
      ],
      faq: [
        {
          q: "What are the biggest industries hiring in Qatar?",
          a: "Energy and engineering lead, followed by healthcare, education, aviation, finance and construction. Large public and semi-government organisations are significant employers.",
        },
        {
          q: "Is it easy to get a job in Qatar from abroad?",
          a: "Many technical and specialist roles recruit internationally, with employer-sponsored visas. Competition is strong, so a tailored CV and clear evidence of relevant experience matter.",
        },
        {
          q: "Can GulfJobCopilot show me Qatar jobs?",
          a: "Yes. GulfJobCopilot lists live openings across Qatar from job boards and company pages and matches them to your resume. Browsing is free, and Pro unlocks the application links.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في قطر: أحدث الفرص ونصائح التقديم",
      metaDescription:
        "استكشف وظائف شاغرة في قطر من الطاقة والمالية إلى الرعاية الصحية والتعليم، مع نصائح عملية للتقديم في الدوحة.",
      h1: "وظائف في قطر",
      intro: [
        "يقوم اقتصاد قطر على الغاز الطبيعي، وتبقى قطر للطاقة وشركاؤها من كبرى جهات توظيف المهندسين والمختصين التقنيين. كما استثمرت الدولة بقوة في التمويل عبر مركز قطر للمال، وفي التعليم والبحث عبر مؤسسة قطر، وفي الطيران عبر الخطوط القطرية ومطار حمد الدولي، وفي الرعاية الصحية، ما يخلق طلبًا مستمرًا يتجاوز قطاع الطاقة.",
        "السوق أصغر من السعودية والإمارات، أي فرص أقل لكن بعملية توظيف أقرب وأكثر اعتمادًا على العلاقات. وتؤثر سياسات التقطير في التوظيف الحكومي وبعض الشركات، بينما تستمر الوظائف التخصصية والتقنية والعليا في الاستقطاب من الخارج.",
      ],
      sectors: [
        { name: "الطاقة والهندسة", note: "الغاز المسال والنفط والغاز والمرافق والإنشاءات وتنفيذ المشاريع." },
        { name: "الرعاية الصحية", note: "المستشفيات الحكومية والخاصة والتمريض والمهن الصحية المساندة والإدارة." },
        { name: "التعليم والبحث", note: "الجامعات والمدارس والمؤسسات البحثية." },
        { name: "الطيران واللوجستيات", note: "وظائف شركات الطيران والمطارات والشحن وسلاسل الإمداد." },
        { name: "المالية والبنوك", note: "البنوك والتأمين وشركات مركز قطر للمال." },
        { name: "الضيافة والفعاليات", note: "الفنادق والسياحة والتجزئة والفعاليات الكبرى." },
      ],
      tips: [
        "أبرز مهاراتك التقنية وشهاداتك وخبرتك في المشاريع؛ فكبرى الجهات في قطر توظّف وفق متطلبات تقنية واضحة.",
        "توقّع فحص الخلفية والمستندات، بما في ذلك توثيق الشهادات الجامعية، فاحتفظ بنسخ ممسوحة جاهزة.",
        "تواصل عبر المنصات المهنية وردّ بسرعة؛ ففي سوق أصغر يتحرك المسؤولون سريعًا مع الملفات القوية.",
        "راجع أنظمة التأشيرة وتصاريح العمل في المصادر الحكومية القطرية الرسمية، ولا تدفع لأي أحد مقابل عرض وظيفي.",
      ],
      faq: [
        {
          q: "ما أكبر القطاعات التي توظّف في قطر؟",
          a: "تتصدر الطاقة والهندسة، ثم الرعاية الصحية والتعليم والطيران والمالية والإنشاءات. وتُعدّ المؤسسات الحكومية وشبه الحكومية من كبرى جهات التوظيف.",
        },
        {
          q: "هل من السهل الحصول على وظيفة في قطر من الخارج؟",
          a: "كثير من الوظائف التقنية والتخصصية تستقطب من الخارج مع تكفل جهة العمل بالتأشيرة. المنافسة قوية، لذلك تهم سيرة ذاتية مخصصة وأدلة واضحة على الخبرة ذات الصلة.",
        },
        {
          q: "هل يعرض GulfJobCopilot وظائف قطر؟",
          a: "نعم. يعرض GulfJobCopilot وظائف حية في قطر من مواقع التوظيف وصفحات الشركات ويطابقها مع سيرتك الذاتية. التصفح مجاني، والاشتراك المميز (Pro) يفتح روابط التقديم.",
        },
      ],
    },
  },
  {
    slug: "kuwait",
    kind: "country",
    name: { en: "Kuwait", ar: "الكويت" },
    terms: ["%kuwait%"],
    en: {
      metaTitle: "Jobs in Kuwait: Latest Openings & Application Tips",
      metaDescription:
        "Browse live job openings in Kuwait across oil, banking, telecoms, retail and healthcare, and learn how to apply successfully in Kuwait City.",
      h1: "Jobs in Kuwait",
      intro: [
        "Kuwait's economy is anchored by oil, with Kuwait Petroleum Corporation and its subsidiaries among the country's largest employers. Alongside energy, established banks such as National Bank of Kuwait, telecom groups like Zain, a large retail and consumer sector, and a significant public sector provide a broad range of professional jobs, most of them concentrated in and around Kuwait City.",
        "Government hiring is largely reserved for Kuwaiti nationals under national-employment policies, while the private sector recruits expatriates across engineering, finance, sales, IT, healthcare and customer service. Employers often value regional experience and, for many roles, Arabic-language skills.",
      ],
      sectors: [
        { name: "Oil, gas & petrochemicals", note: "Upstream, refining, engineering and contracting." },
        { name: "Banking & finance", note: "Retail and corporate banking, investment and insurance." },
        { name: "Telecom & technology", note: "Network, software, IT services and digital roles." },
        { name: "Retail & consumer", note: "Malls, e-commerce, franchises and distribution." },
        { name: "Healthcare", note: "Hospitals, clinics, pharmacy and administration." },
        { name: "Customer service & administration", note: "Contact centres, office management and HR." },
      ],
      tips: [
        "Be specific about regional experience — Kuwait employers value people who already understand Gulf business culture.",
        "Include an Arabic section or Arabic CV version if the role is customer- or government-facing.",
        "Keep professional references and attested degrees ready; background checks are routine.",
        "Verify any recruiter or agency before sharing documents, and never pay for a job. Check work-permit rules on official Kuwaiti sources.",
      ],
      faq: [
        {
          q: "Which industries hire the most in Kuwait?",
          a: "Oil and gas, banking, telecoms, retail and healthcare are the largest. Public-sector roles mainly go to Kuwaiti nationals, while private-sector openings recruit expatriates too.",
        },
        {
          q: "Can I apply for Kuwait jobs from outside the country?",
          a: "Yes, many employers interview remotely and sponsor the work permit for the right candidate, though quick availability helps.",
        },
        {
          q: "How does GulfJobCopilot help with Kuwait jobs?",
          a: "It collects Kuwait openings from job boards and company pages, matches them to your resume and helps you tailor your CV and cover letter. Browsing is free; Pro unlocks applying.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في الكويت: أحدث الفرص ونصائح التقديم",
      metaDescription:
        "تصفّح وظائف شاغرة في الكويت في النفط والبنوك والاتصالات والتجزئة والرعاية الصحية، وتعرّف على طريقة التقديم الناجحة في مدينة الكويت.",
      h1: "وظائف في الكويت",
      intro: [
        "يرتكز اقتصاد الكويت على النفط، وتُعدّ مؤسسة البترول الكويتية وشركاتها التابعة من أكبر جهات التوظيف في الدولة. وإلى جانب الطاقة توفّر البنوك العريقة مثل بنك الكويت الوطني، ومجموعات الاتصالات مثل زين، وقطاع التجزئة والاستهلاك الكبير، والقطاع الحكومي الواسع، مجموعة متنوعة من الوظائف المهنية يتركز معظمها في مدينة الكويت وما حولها.",
        "يُخصَّص التوظيف الحكومي في الغالب للمواطنين الكويتيين وفق سياسات التوظيف الوطنية، بينما يستقطب القطاع الخاص مقيمين في الهندسة والمالية والمبيعات وتقنية المعلومات والرعاية الصحية وخدمة العملاء. وتقدّر الشركات غالبًا الخبرة الإقليمية، ومهارات اللغة العربية في كثير من الوظائف.",
      ],
      sectors: [
        { name: "النفط والغاز والبتروكيماويات", note: "الاستكشاف والتكرير والهندسة والمقاولات." },
        { name: "البنوك والمالية", note: "الخدمات المصرفية للأفراد والشركات والاستثمار والتأمين." },
        { name: "الاتصالات والتقنية", note: "الشبكات والبرمجيات وخدمات تقنية المعلومات والوظائف الرقمية." },
        { name: "التجزئة والاستهلاك", note: "المجمعات والتجارة الإلكترونية والامتيازات والتوزيع." },
        { name: "الرعاية الصحية", note: "المستشفيات والعيادات والصيدلة والإدارة." },
        { name: "خدمة العملاء والإدارة", note: "مراكز الاتصال وإدارة المكاتب والموارد البشرية." },
      ],
      tips: [
        "كن محددًا في ذكر خبرتك الإقليمية؛ فالشركات في الكويت تقدّر من يفهم بيئة الأعمال الخليجية.",
        "أضف قسمًا بالعربية أو نسخة عربية من سيرتك إذا كانت الوظيفة تتعامل مع العملاء أو الجهات الحكومية.",
        "جهّز مراجعك المهنية وشهاداتك الموثقة؛ فالتحقق من الخلفية إجراء معتاد.",
        "تحقق من أي مسؤول توظيف أو مكتب قبل مشاركة المستندات، ولا تدفع مقابل وظيفة. وراجع أنظمة تصاريح العمل في المصادر الكويتية الرسمية.",
      ],
      faq: [
        {
          q: "ما القطاعات الأكثر توظيفًا في الكويت؟",
          a: "النفط والغاز والبنوك والاتصالات والتجزئة والرعاية الصحية هي الأكبر. وتذهب الوظائف الحكومية غالبًا إلى الكويتيين، بينما يستقطب القطاع الخاص المقيمين أيضًا.",
        },
        {
          q: "هل يمكنني التقديم على وظائف الكويت من خارجها؟",
          a: "نعم، تجري كثير من الشركات المقابلات عن بُعد وتتكفل بتصريح العمل للمرشح المناسب، مع أن سرعة المباشرة تساعد.",
        },
        {
          q: "كيف يساعدني GulfJobCopilot في وظائف الكويت؟",
          a: "يجمع وظائف الكويت من مواقع التوظيف وصفحات الشركات، ويطابقها مع سيرتك الذاتية، ويساعدك على تخصيص سيرتك ورسالة التقديم. التصفح مجاني، والاشتراك المميز (Pro) يفتح التقديم.",
        },
      ],
    },
  },
  {
    slug: "bahrain",
    kind: "country",
    name: { en: "Bahrain", ar: "البحرين" },
    terms: ["%bahrain%", "%manama%"],
    en: {
      metaTitle: "Jobs in Bahrain: Latest Openings & Application Tips",
      metaDescription:
        "Discover live job openings in Bahrain across financial services, aluminium and energy, telecoms and hospitality, with tips for applying in Manama.",
      h1: "Jobs in Bahrain",
      intro: [
        "Bahrain was the first Gulf state to move away from oil dependence, and today it is known for financial services, a regulated fintech sandbox, aluminium production through Alba, energy through Bapco, and telecoms. Manama's Bahrain Financial Harbour and the wider Seef and Diplomatic Area districts host banks, insurers and professional-services firms that hire accountants, risk and compliance specialists and relationship managers.",
        "The kingdom is compact and well connected to Saudi Arabia by the King Fahd Causeway, so professionals often combine living in Bahrain with serving regional clients. Bahrainisation policies influence some hiring, and bilingual Arabic and English candidates are in particular demand.",
      ],
      sectors: [
        { name: "Financial services & fintech", note: "Banks, Islamic finance, insurance, compliance and risk." },
        { name: "Industrial & energy", note: "Aluminium, petroleum, engineering and manufacturing." },
        { name: "Telecom & IT", note: "Telecom operators, IT services and data roles." },
        { name: "Hospitality & tourism", note: "Hotels, restaurants and leisure." },
        { name: "Professional services", note: "Accounting, legal, consulting and audit." },
        { name: "Education & healthcare", note: "Schools, universities, clinics and hospitals." },
      ],
      tips: [
        "Finance employers value recognised qualifications (such as ACCA, CFA or CPA) — put them near the top of your CV.",
        "Emphasise bilingual Arabic/English ability, especially for client-facing and compliance roles.",
        "Because Bahrain is a smaller market, a concise, targeted application usually beats mass-applying.",
        "Check work-permit rules on official Bahraini government sources, and never pay a fee for a job offer.",
      ],
      faq: [
        {
          q: "What industries hire most in Bahrain?",
          a: "Financial services lead, followed by industrial and energy companies, telecoms, professional services, hospitality and education.",
        },
        {
          q: "Is Bahrain a good place for finance careers?",
          a: "Yes. Bahrain has a long-standing banking and Islamic-finance sector and an active fintech scene, so finance, risk and compliance professionals find consistent demand.",
        },
        {
          q: "Does GulfJobCopilot list Bahrain jobs?",
          a: "Yes, live openings across Bahrain are matched to your resume. Browsing is free, and Pro unlocks applying.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في البحرين: أحدث الفرص ونصائح التقديم",
      metaDescription:
        "اكتشف وظائف شاغرة في البحرين في الخدمات المالية والألمنيوم والطاقة والاتصالات والضيافة، مع نصائح للتقديم في المنامة.",
      h1: "وظائف في البحرين",
      intro: [
        "كانت البحرين أول دولة خليجية تتجه إلى تقليل الاعتماد على النفط، وتُعرف اليوم بالخدمات المالية وبيئة تجريبية منظمة للتقنية المالية وإنتاج الألمنيوم عبر ألبا والطاقة عبر بابكو وقطاع الاتصالات. ويستضيف مرفأ البحرين المالي ومناطق السيف والمنطقة الدبلوماسية في المنامة بنوكًا وشركات تأمين ومكاتب خدمات مهنية توظّف المحاسبين ومختصي المخاطر والالتزام ومديري العلاقات.",
        "المملكة صغيرة المساحة ومرتبطة بالسعودية بجسر الملك فهد، لذلك يجمع كثير من المهنيين بين الإقامة في البحرين وخدمة عملاء في المنطقة. وتؤثر سياسات البحرنة في بعض التوظيف، ويزداد الطلب على المرشحين ثنائيي اللغة بالعربية والإنجليزية.",
      ],
      sectors: [
        { name: "الخدمات المالية والتقنية المالية", note: "البنوك والتمويل الإسلامي والتأمين والالتزام والمخاطر." },
        { name: "الصناعة والطاقة", note: "الألمنيوم والبترول والهندسة والتصنيع." },
        { name: "الاتصالات وتقنية المعلومات", note: "مشغلو الاتصالات وخدمات تقنية المعلومات ووظائف البيانات." },
        { name: "الضيافة والسياحة", note: "الفنادق والمطاعم والترفيه." },
        { name: "الخدمات المهنية", note: "المحاسبة والقانون والاستشارات والتدقيق." },
        { name: "التعليم والرعاية الصحية", note: "المدارس والجامعات والعيادات والمستشفيات." },
      ],
      tips: [
        "تقدّر الجهات المالية المؤهلات المعترف بها (مثل ACCA وCFA وCPA)، فضعها في أعلى سيرتك الذاتية.",
        "أبرز إتقانك للعربية والإنجليزية، خاصة في الوظائف التي تتعامل مع العملاء ووظائف الالتزام.",
        "لأن سوق البحرين أصغر، فالتقديم المركّز والمختصر غالبًا أفضل من التقديم العشوائي الكثيف.",
        "راجع أنظمة تصاريح العمل في المصادر الحكومية البحرينية الرسمية، ولا تدفع رسومًا مقابل عرض وظيفي.",
      ],
      faq: [
        {
          q: "ما القطاعات الأكثر توظيفًا في البحرين؟",
          a: "تتصدر الخدمات المالية، يليها الشركات الصناعية والطاقة والاتصالات والخدمات المهنية والضيافة والتعليم.",
        },
        {
          q: "هل البحرين مكان جيد لمهن المالية؟",
          a: "نعم. لدى البحرين قطاع مصرفي وتمويل إسلامي عريق ومشهد نشط للتقنية المالية، لذلك يجد مختصو المالية والمخاطر والالتزام طلبًا مستمرًا.",
        },
        {
          q: "هل يعرض GulfJobCopilot وظائف البحرين؟",
          a: "نعم، تُطابَق وظائف البحرين الحية مع سيرتك الذاتية. التصفح مجاني، والاشتراك المميز (Pro) يفتح التقديم.",
        },
      ],
    },
  },
  {
    slug: "oman",
    kind: "country",
    name: { en: "Oman", ar: "عُمان" },
    terms: ["oman%", "% oman%", "%muscat%", "%salalah%", "%sohar%", "%duqm%"],
    en: {
      metaTitle: "Jobs in Oman: Latest Openings & Application Tips",
      metaDescription:
        "Find live job openings in Oman across energy, logistics, tourism, banking and government-linked projects, with tips for applying in Muscat.",
      h1: "Jobs in Oman",
      intro: [
        "Oman's economy centres on oil and gas, led by companies such as Petroleum Development Oman, and Oman Vision 2040 is steering growth toward logistics, tourism, manufacturing and renewable energy. Industrial and port developments at Sohar, Duqm and Salalah create demand for engineers, logistics specialists and technicians, while Muscat is the hub for banking, government-linked entities and services.",
        "Omanisation policies are an important part of the hiring landscape, with many roles targeted at Omani nationals and some sectors setting quotas, while skilled expatriates remain essential in technical and specialist positions. The pace is generally calmer than in Dubai or Riyadh, and relationships and reputation carry weight.",
      ],
      sectors: [
        { name: "Oil, gas & energy", note: "Upstream, utilities, renewables and engineering services." },
        { name: "Logistics & ports", note: "Sohar, Duqm and Salalah port and free-zone operations." },
        { name: "Banking & finance", note: "Banks, insurance and corporate finance." },
        { name: "Tourism & hospitality", note: "Hotels, resorts, tour operators and events." },
        { name: "Construction & manufacturing", note: "Contracting, industrial plants and facilities." },
        { name: "Education & healthcare", note: "Schools, universities and medical services." },
      ],
      tips: [
        "Mention any experience with Omani or wider Gulf employers; local context is valued.",
        "For technical roles, list certifications, safety training and project scale in concrete terms.",
        "Show willingness to relocate or work in industrial regions such as Sohar or Duqm when relevant.",
        "Verify employers and never pay for a job. Check work-permit rules on official Omani government sources.",
      ],
      faq: [
        {
          q: "Where are most jobs in Oman?",
          a: "Muscat has the most corporate, government and service roles. Sohar, Duqm and Salalah offer industrial, port and tourism jobs.",
        },
        {
          q: "What is Omanisation?",
          a: "It is a set of national policies encouraging employers to hire and develop Omani citizens, which shapes who is recruited into many roles. Specialist and technical roles continue to recruit skilled expatriates.",
        },
        {
          q: "How does GulfJobCopilot help in Oman?",
          a: "It brings Oman openings together, matches them to your resume and helps you prepare a tailored CV and cover letter. Browsing is free; Pro unlocks applying.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في عُمان: أحدث الفرص ونصائح التقديم",
      metaDescription:
        "اعثر على وظائف شاغرة في عُمان في الطاقة واللوجستيات والسياحة والبنوك والمشاريع المرتبطة بالحكومة، مع نصائح للتقديم في مسقط.",
      h1: "وظائف في عُمان",
      intro: [
        "يتمحور اقتصاد عُمان حول النفط والغاز بقيادة شركات مثل تنمية نفط عُمان، وتوجّه رؤية عُمان 2040 النمو نحو اللوجستيات والسياحة والتصنيع والطاقة المتجددة. وتخلق المشاريع الصناعية والموانئ في صحار والدقم وصلالة طلبًا على المهندسين ومختصي اللوجستيات والفنيين، بينما تُعدّ مسقط مركز البنوك والجهات المرتبطة بالحكومة والخدمات.",
        "تُعدّ سياسات التعمين جزءًا مهمًا من مشهد التوظيف، إذ تستهدف كثير من الوظائف المواطنين العُمانيين وتضع بعض القطاعات نسبًا محددة، بينما يبقى المقيمون المهرة أساسيين في الوظائف التقنية والتخصصية. والإيقاع أهدأ عمومًا من دبي والرياض، وللعلاقات والسمعة المهنية وزن واضح.",
      ],
      sectors: [
        { name: "النفط والغاز والطاقة", note: "الاستكشاف والمرافق والطاقة المتجددة وخدمات الهندسة." },
        { name: "اللوجستيات والموانئ", note: "عمليات موانئ ومناطق صحار والدقم وصلالة الحرة." },
        { name: "البنوك والمالية", note: "البنوك والتأمين والتمويل المؤسسي." },
        { name: "السياحة والضيافة", note: "الفنادق والمنتجعات ومشغلو الرحلات والفعاليات." },
        { name: "الإنشاءات والتصنيع", note: "المقاولات والمصانع والمرافق." },
        { name: "التعليم والرعاية الصحية", note: "المدارس والجامعات والخدمات الطبية." },
      ],
      tips: [
        "اذكر أي خبرة مع جهات عُمانية أو خليجية؛ فالسياق المحلي مقدَّر.",
        "في الوظائف التقنية، اذكر الشهادات والتدريب على السلامة وحجم المشاريع بأرقام ملموسة.",
        "أظهر استعدادك للانتقال أو العمل في مناطق صناعية مثل صحار أو الدقم عند الحاجة.",
        "تحقق من الجهات المُوظِّفة ولا تدفع مقابل وظيفة. وراجع أنظمة تصاريح العمل في المصادر الحكومية العُمانية الرسمية.",
      ],
      faq: [
        {
          q: "أين تتركز الوظائف في عُمان؟",
          a: "تضم مسقط معظم الوظائف المؤسسية والحكومية والخدمية، بينما توفّر صحار والدقم وصلالة وظائف صناعية وموانئ وسياحة.",
        },
        {
          q: "ما هو التعمين؟",
          a: "هو مجموعة سياسات وطنية تشجّع الجهات على توظيف المواطنين العُمانيين وتطويرهم، وهو يؤثر في من يُستقطب لكثير من الوظائف. وتبقى الوظائف التخصصية والتقنية تستقطب مقيمين مهرة.",
        },
        {
          q: "كيف يساعد GulfJobCopilot في عُمان؟",
          a: "يجمع وظائف عُمان في مكان واحد، ويطابقها مع سيرتك الذاتية، ويساعدك على إعداد سيرة ورسالة تقديم مخصصتين. التصفح مجاني، والاشتراك المميز (Pro) يفتح التقديم.",
        },
      ],
    },
  },
  {
    slug: "egypt",
    kind: "country",
    name: { en: "Egypt", ar: "مصر" },
    terms: ["%egypt%", "%cairo%", "%giza%", "%alexandria%"],
    en: {
      metaTitle: "Jobs in Egypt: Latest Openings & Application Tips",
      metaDescription:
        "Browse live job openings in Egypt in technology, outsourcing, banking, telecoms and more, and find tips for applying in Cairo and Alexandria.",
      h1: "Jobs in Egypt",
      intro: [
        "Egypt has the largest population in the Arab world and a deep talent pool, which makes it a major centre for technology, outsourcing and shared-services work as well as banking, telecoms, manufacturing and consumer goods. Cairo hosts most corporate and technology employers, including those in Smart Village, and the New Administrative Capital is drawing government bodies and new developments, while Alexandria is a port, industry and trade hub.",
        "Many Egyptian professionals also build careers in the Gulf, so the market runs in two directions: local roles at multinationals and fast-growing companies, and openings across Saudi Arabia, the UAE, Qatar and Kuwait that actively recruit Egyptian engineers, accountants, teachers, doctors and technologists.",
      ],
      sectors: [
        { name: "Technology & outsourcing", note: "Software development, customer support, shared services and BPO." },
        { name: "Banking & fintech", note: "Banks, payments and financial-technology companies." },
        { name: "Telecom", note: "Operators, network engineering and digital services." },
        { name: "Manufacturing & FMCG", note: "Consumer goods, pharmaceuticals and industrial production." },
        { name: "Construction & real estate", note: "Large urban developments and engineering contractors." },
        { name: "Marketing & e-commerce", note: "Agencies, retail and online marketplaces." },
      ],
      tips: [
        "Include your English level and any technical certifications; these decide shortlisting for outsourcing and multinational roles.",
        "If you target Gulf employers, say so and note availability and notice period.",
        "Use a clean, single-column CV so applicant-tracking systems can read it.",
        "Be careful with offers that ask for fees or ask you to move to messaging apps immediately — see our guide to spotting fake job offers.",
      ],
      faq: [
        {
          q: "Which cities in Egypt have the most jobs?",
          a: "Cairo and Giza have the largest share of corporate and technology roles, Alexandria leads for port and industrial work, and new urban areas around Cairo are adding offices.",
        },
        {
          q: "Can I use GulfJobCopilot to find Gulf jobs from Egypt?",
          a: "Yes. GulfJobCopilot covers openings in Egypt and across the Gulf, so you can compare local roles with opportunities in Saudi Arabia, the UAE, Qatar and Kuwait in one place.",
        },
        {
          q: "Is browsing jobs free?",
          a: "Yes. You can browse and build your resume for free; applying through GulfJobCopilot requires Pro.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في مصر: أحدث الفرص ونصائح التقديم",
      metaDescription:
        "تصفّح وظائف شاغرة في مصر في التقنية والاستعانة بمصادر خارجية والبنوك والاتصالات وغيرها، مع نصائح للتقديم في القاهرة والإسكندرية.",
      h1: "وظائف في مصر",
      intro: [
        "تمتلك مصر أكبر عدد سكان في العالم العربي ومخزونًا كبيرًا من الكفاءات، ما يجعلها مركزًا مهمًا للتقنية والاستعانة بمصادر خارجية والخدمات المشتركة، إضافة إلى البنوك والاتصالات والتصنيع والسلع الاستهلاكية. وتضم القاهرة معظم الشركات والجهات التقنية، ومنها القرية الذكية، وتستقطب العاصمة الإدارية الجديدة جهات حكومية ومشاريع جديدة، بينما تُعدّ الإسكندرية مركز ميناء وصناعة وتجارة.",
        "ويبني كثير من المهنيين المصريين مسيرتهم في الخليج، لذلك يعمل السوق باتجاهين: وظائف محلية في الشركات العالمية والشركات سريعة النمو، وفرص في السعودية والإمارات وقطر والكويت تستقطب بنشاط المهندسين والمحاسبين والمعلمين والأطباء والمختصين التقنيين المصريين.",
      ],
      sectors: [
        { name: "التقنية والاستعانة بمصادر خارجية", note: "تطوير البرمجيات ودعم العملاء والخدمات المشتركة." },
        { name: "البنوك والتقنية المالية", note: "البنوك والمدفوعات وشركات التقنية المالية." },
        { name: "الاتصالات", note: "المشغلون وهندسة الشبكات والخدمات الرقمية." },
        { name: "التصنيع والسلع الاستهلاكية", note: "السلع الاستهلاكية والأدوية والإنتاج الصناعي." },
        { name: "الإنشاءات والعقارات", note: "التطوير العمراني الكبير وشركات المقاولات الهندسية." },
        { name: "التسويق والتجارة الإلكترونية", note: "الوكالات وتجارة التجزئة والأسواق الإلكترونية." },
      ],
      tips: [
        "اذكر مستوى الإنجليزية وأي شهادات تقنية؛ فهي تحسم الترشيح في وظائف الاستعانة بمصادر خارجية والشركات العالمية.",
        "إذا كنت تستهدف جهات خليجية فاذكر ذلك مع توفرك وفترة الإشعار.",
        "استخدم سيرة ذاتية نظيفة بعمود واحد لتتمكن أنظمة تتبع المتقدمين من قراءتها.",
        "احذر العروض التي تطلب رسومًا أو تطلب الانتقال فورًا إلى تطبيقات المراسلة — راجع دليلنا لاكتشاف عروض العمل الوهمية.",
      ],
      faq: [
        {
          q: "أي المدن المصرية فيها أكثر الوظائف؟",
          a: "تحظى القاهرة والجيزة بالحصة الأكبر من الوظائف المؤسسية والتقنية، وتتصدر الإسكندرية في أعمال الموانئ والصناعة، وتضيف المناطق العمرانية الجديدة حول القاهرة مكاتب جديدة.",
        },
        {
          q: "هل أستطيع استخدام GulfJobCopilot لإيجاد وظائف خليجية من مصر؟",
          a: "نعم. يغطي GulfJobCopilot الوظائف في مصر وفي الخليج، فيمكنك مقارنة الوظائف المحلية بفرص السعودية والإمارات وقطر والكويت في مكان واحد.",
        },
        {
          q: "هل تصفح الوظائف مجاني؟",
          a: "نعم. يمكنك التصفح وإنشاء سيرتك الذاتية مجانًا، بينما يتطلب التقديم عبر GulfJobCopilot الاشتراك المميز (Pro).",
        },
      ],
    },
  },
  {
    slug: "jordan",
    kind: "country",
    name: { en: "Jordan", ar: "الأردن" },
    terms: ["%jordan%", "%amman%", "%aqaba%", "%irbid%", "%zarqa%"],
    en: {
      metaTitle: "Jobs in Jordan: Latest Openings & Application Tips",
      metaDescription:
        "Explore live job openings in Jordan across ICT, banking, pharmaceuticals, healthcare and logistics, with tips for applying in Amman and Aqaba.",
      h1: "Jobs in Jordan",
      intro: [
        "Jordan has a highly educated workforce and a well-established services economy. Amman is the centre for banking, telecoms, information technology, pharmaceutical manufacturing, consulting, NGOs and international organisations, while Aqaba's special economic zone and port support logistics, tourism and industrial roles. The ICT sector in particular exports services, from software development to digital marketing, to regional and international clients.",
        "Like Egypt and Lebanon, Jordan is a major source of professionals for the Gulf, and many Jordanians build careers in Saudi Arabia, the UAE, Qatar and Kuwait. Local roles tend to value strong English, technical credentials and demonstrable project experience.",
      ],
      sectors: [
        { name: "ICT & software", note: "Software development, IT services, digital marketing and start-ups." },
        { name: "Banking & finance", note: "Banks, insurance and financial services." },
        { name: "Pharmaceuticals & healthcare", note: "Manufacturing, hospitals, clinics and medical services." },
        { name: "NGOs & international organisations", note: "Development, humanitarian and programme management roles." },
        { name: "Logistics & tourism", note: "Aqaba port, travel, hotels and heritage tourism." },
        { name: "Education & training", note: "Universities, schools and corporate training." },
      ],
      tips: [
        "Lead with measurable results and the tools you use; Jordanian ICT and banking employers shortlist on concrete skills.",
        "If you apply for Gulf roles, state your availability and notice period clearly.",
        "Keep a bilingual CV (Arabic and English) for roles involving government, NGOs or customers.",
        "Be wary of any employer that asks you to pay or to share sensitive documents before an interview.",
      ],
      faq: [
        {
          q: "Where are the most jobs in Jordan?",
          a: "Amman has the great majority of corporate, ICT, banking and NGO roles. Aqaba offers logistics, tourism and industrial jobs.",
        },
        {
          q: "Do Jordanians commonly work in the Gulf?",
          a: "Yes. Jordan is a major source of professionals for Saudi Arabia, the UAE, Qatar and Kuwait, especially in engineering, healthcare, education, finance and IT.",
        },
        {
          q: "How can GulfJobCopilot help Jordanian job seekers?",
          a: "It brings together openings in Jordan and across the Gulf, matches them to your resume and helps tailor your CV and cover letters. Browsing is free; Pro unlocks applying.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في الأردن: أحدث الفرص ونصائح التقديم",
      metaDescription:
        "استكشف وظائف شاغرة في الأردن في تقنية المعلومات والبنوك والأدوية والرعاية الصحية واللوجستيات، مع نصائح للتقديم في عمّان والعقبة.",
      h1: "وظائف في الأردن",
      intro: [
        "يتميّز الأردن بقوة عاملة عالية التعليم واقتصاد خدمات راسخ. وتُعدّ عمّان مركز البنوك والاتصالات وتقنية المعلومات وصناعة الأدوية والاستشارات والمنظمات غير الحكومية والمنظمات الدولية، بينما تدعم منطقة العقبة الاقتصادية الخاصة وميناؤها وظائف اللوجستيات والسياحة والصناعة. ويصدّر قطاع تقنية المعلومات والاتصالات خدماته، من تطوير البرمجيات إلى التسويق الرقمي، لعملاء إقليميين ودوليين.",
        "ومثل مصر ولبنان، يُعدّ الأردن مصدرًا رئيسيًا للكفاءات في الخليج، ويبني كثير من الأردنيين مسيرتهم في السعودية والإمارات وقطر والكويت. وتقدّر الوظائف المحلية الإنجليزية القوية والمؤهلات التقنية والخبرة العملية الموثّقة في المشاريع.",
      ],
      sectors: [
        { name: "تقنية المعلومات والبرمجيات", note: "تطوير البرمجيات وخدمات تقنية المعلومات والتسويق الرقمي والشركات الناشئة." },
        { name: "البنوك والمالية", note: "البنوك والتأمين والخدمات المالية." },
        { name: "الأدوية والرعاية الصحية", note: "التصنيع والمستشفيات والعيادات والخدمات الطبية." },
        { name: "المنظمات غير الحكومية والدولية", note: "وظائف التنمية والإغاثة وإدارة البرامج." },
        { name: "اللوجستيات والسياحة", note: "ميناء العقبة والسفر والفنادق والسياحة التراثية." },
        { name: "التعليم والتدريب", note: "الجامعات والمدارس والتدريب المؤسسي." },
      ],
      tips: [
        "ابدأ بنتائج قابلة للقياس وبالأدوات التي تستخدمها؛ فشركات تقنية المعلومات والبنوك الأردنية ترشّح بحسب المهارات الملموسة.",
        "إن تقدمت لوظائف خليجية فاذكر توفرك وفترة الإشعار بوضوح.",
        "احتفظ بنسخة ثنائية اللغة (عربي وإنجليزي) للوظائف المرتبطة بالجهات الحكومية والمنظمات والعملاء.",
        "احذر أي جهة تطلب منك دفع مال أو مشاركة مستندات حساسة قبل المقابلة.",
      ],
      faq: [
        {
          q: "أين تتركز الوظائف في الأردن؟",
          a: "تضم عمّان الغالبية العظمى من الوظائف المؤسسية وتقنية المعلومات والبنوك والمنظمات غير الحكومية، بينما توفّر العقبة وظائف اللوجستيات والسياحة والصناعة.",
        },
        {
          q: "هل يعمل الأردنيون في الخليج عادة؟",
          a: "نعم. يُعدّ الأردن مصدرًا رئيسيًا للكفاءات في السعودية والإمارات وقطر والكويت، خاصة في الهندسة والرعاية الصحية والتعليم والمالية وتقنية المعلومات.",
        },
        {
          q: "كيف يساعد GulfJobCopilot الباحثين عن عمل في الأردن؟",
          a: "يجمع الوظائف في الأردن والخليج، ويطابقها مع سيرتك الذاتية، ويساعدك على تخصيص سيرتك ورسائل التقديم. التصفح مجاني، والاشتراك المميز (Pro) يفتح التقديم.",
        },
      ],
    },
  },
  {
    slug: "lebanon",
    kind: "country",
    name: { en: "Lebanon", ar: "لبنان" },
    terms: ["%lebanon%", "%beirut%", "%tripoli%", "%jounieh%", "%sidon%"],
    en: {
      metaTitle: "Jobs in Lebanon: Latest Openings & Remote Options",
      metaDescription:
        "Find live job openings in Lebanon and remote or Gulf-based roles that Lebanese professionals apply for, with CV and application tips for Beirut.",
      h1: "Jobs in Lebanon",
      intro: [
        "Lebanon has long been known for its skilled, multilingual professionals. Beirut hosts banking and finance, healthcare, education, consulting, media, hospitality, NGOs and international organisations, and a strong freelance and technology community that serves clients abroad. Because the local market has been under economic pressure in recent years, many professionals look beyond it to remote roles and to employers in the Gulf, where Lebanese expertise in engineering, finance, healthcare, marketing and hospitality is well known.",
        "A practical job search therefore often mixes three options: roles inside Lebanon, remote positions that pay in foreign currency, and relocation roles across Saudi Arabia, the UAE, Qatar and Kuwait. Showing language strength in Arabic, English and often French is a real advantage in all three.",
      ],
      sectors: [
        { name: "Banking & finance", note: "Banks, insurance, audit and accounting." },
        { name: "Healthcare & education", note: "Hospitals, universities, schools and training." },
        { name: "Technology & freelance", note: "Software, design, digital marketing and remote work." },
        { name: "Hospitality & food", note: "Hotels, restaurants and tourism." },
        { name: "NGOs & international organisations", note: "Humanitarian, development and programme roles." },
        { name: "Media & marketing", note: "Agencies, content and communications." },
      ],
      tips: [
        "List all your languages — Arabic, English and French together are a strong signal for Gulf and international employers.",
        "For Gulf or remote roles, mention your availability, preferred countries and any current work authorisation.",
        "Use a clean, ATS-friendly CV and quantify your achievements; international recruiters screen quickly.",
        "Verify every employer, particularly for remote or relocation offers, and never pay fees or send sensitive documents early.",
      ],
      faq: [
        {
          q: "Can I find jobs in the Gulf from Lebanon?",
          a: "Yes. Many Lebanese professionals are recruited by Gulf employers, often after video interviews. GulfJobCopilot lists Gulf openings alongside Lebanese ones so you can compare and apply.",
        },
        {
          q: "Are remote jobs available for Lebanese professionals?",
          a: "Yes, particularly in technology, design, marketing, customer support and consulting. Make sure the employer is genuine before sharing any personal documents.",
        },
        {
          q: "Is GulfJobCopilot free?",
          a: "You can browse jobs and build your resume for free. Applying through the platform needs a Pro subscription.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في لبنان: أحدث الفرص وخيارات العمل عن بُعد",
      metaDescription:
        "اعثر على وظائف شاغرة في لبنان ووظائف عن بُعد وفي الخليج يتقدّم لها اللبنانيون، مع نصائح للسيرة الذاتية والتقديم من بيروت.",
      h1: "وظائف في لبنان",
      intro: [
        "اشتُهر لبنان منذ زمن بمهنييه المهرة المتعددي اللغات. وتضم بيروت البنوك والمالية والرعاية الصحية والتعليم والاستشارات والإعلام والضيافة والمنظمات غير الحكومية والمنظمات الدولية، إضافة إلى مجتمع قوي للعمل الحر والتقنية يخدم عملاء في الخارج. ونظرًا إلى الضغوط الاقتصادية على السوق المحلية في السنوات الأخيرة، يتطلع كثير من المهنيين إلى الوظائف عن بُعد وإلى جهات التوظيف في الخليج، حيث تُعرف الخبرة اللبنانية في الهندسة والمالية والرعاية الصحية والتسويق والضيافة.",
        "لذلك يجمع البحث العملي عن وظيفة غالبًا بين ثلاثة خيارات: وظائف داخل لبنان، ووظائف عن بُعد بأجر بعملة أجنبية، ووظائف انتقال إلى السعودية والإمارات وقطر والكويت. وتُعدّ قوة العربية والإنجليزية والفرنسية غالبًا ميزة حقيقية في الخيارات الثلاثة.",
      ],
      sectors: [
        { name: "البنوك والمالية", note: "البنوك والتأمين والتدقيق والمحاسبة." },
        { name: "الرعاية الصحية والتعليم", note: "المستشفيات والجامعات والمدارس والتدريب." },
        { name: "التقنية والعمل الحر", note: "البرمجيات والتصميم والتسويق الرقمي والعمل عن بُعد." },
        { name: "الضيافة والأغذية", note: "الفنادق والمطاعم والسياحة." },
        { name: "المنظمات غير الحكومية والدولية", note: "وظائف الإغاثة والتنمية وإدارة البرامج." },
        { name: "الإعلام والتسويق", note: "الوكالات والمحتوى والاتصال." },
      ],
      tips: [
        "اذكر جميع لغاتك؛ فالعربية والإنجليزية والفرنسية معًا إشارة قوية لدى الجهات الخليجية والدولية.",
        "للوظائف الخليجية أو عن بُعد، اذكر توفرك والدول التي تفضلها وأي تصريح عمل حالي.",
        "استخدم سيرة ذاتية نظيفة ومتوافقة مع أنظمة تتبع المتقدمين وأرفق إنجازاتك بأرقام؛ فالمسؤولون الدوليون يفحصون بسرعة.",
        "تحقق من كل جهة عمل، خاصة في عروض العمل عن بُعد أو الانتقال، ولا تدفع رسومًا ولا ترسل مستندات حساسة مبكرًا.",
      ],
      faq: [
        {
          q: "هل أستطيع إيجاد وظائف في الخليج من لبنان؟",
          a: "نعم. تستقطب جهات خليجية كثيرة مهنيين لبنانيين، غالبًا بعد مقابلات بالفيديو. يعرض GulfJobCopilot الوظائف الخليجية إلى جانب اللبنانية لتتمكن من المقارنة والتقديم.",
        },
        {
          q: "هل تتوفر وظائف عن بُعد للمهنيين اللبنانيين؟",
          a: "نعم، خاصة في التقنية والتصميم والتسويق ودعم العملاء والاستشارات. تأكد من صدق الجهة قبل مشاركة أي مستندات شخصية.",
        },
        {
          q: "هل GulfJobCopilot مجاني؟",
          a: "يمكنك تصفح الوظائف وإنشاء سيرتك الذاتية مجانًا. أما التقديم عبر المنصة فيتطلب اشتراك Pro.",
        },
      ],
    },
  },

  // ─────────────────────────────── Cities ───────────────────────────────
  {
    slug: "dubai",
    kind: "city",
    parent: "uae",
    name: { en: "Dubai", ar: "دبي" },
    terms: ["%dubai%"],
    en: {
      metaTitle: "Jobs in Dubai: Latest Openings & How to Apply",
      metaDescription:
        "Search live job openings in Dubai across tech, finance, hospitality, real estate and sales, with practical tips for getting hired in Dubai.",
      h1: "Jobs in Dubai",
      intro: [
        "Dubai is the Gulf's busiest city for international hiring. Jebel Ali and the airport drive trade and logistics; DIFC concentrates banking and professional services; Dubai Internet City and Dubai Media City host technology and media; and a huge hospitality, retail and real-estate sector — with employers such as Emirates, flydubai, Emaar and DEWA — keeps demand constant for customer-facing and operational staff.",
        "Competition is high, so a short, results-focused CV, a tailored cover letter and a polished online profile matter. Recruiters commonly ask about your notice period and visa status at the first contact.",
      ],
      sectors: [
        { name: "Technology & e-commerce", note: "Product, engineering, data and digital marketing." },
        { name: "Finance & professional services", note: "DIFC firms, banks, audit and consulting." },
        { name: "Hospitality & aviation", note: "Hotels, airlines, airports and tourism." },
        { name: "Real estate & construction", note: "Developers, brokers, project and facilities management." },
        { name: "Sales & retail", note: "Luxury retail, FMCG, trading and business development." },
      ],
      tips: [
        "Target the free zone or district where your sector clusters — DIFC for finance, Internet City for tech, Jebel Ali for logistics.",
        "Respond to recruiters quickly and keep your CV and contact details current, since shortlists often move fast.",
        "Add a short professional summary tailored to the job and keep the CV to one or two pages.",
      ],
      faq: [
        {
          q: "What is the best way to find a job in Dubai?",
          a: "Combine tailored applications on job boards and company career pages with networking on professional platforms, and keep your CV and cover letter matched to each role.",
        },
        {
          q: "Do Dubai employers hire people who are abroad?",
          a: "Many do, especially for specialised or senior roles, though candidates who can start soon are often preferred.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في دبي: أحدث الفرص وكيفية التقديم",
      metaDescription:
        "ابحث عن وظائف شاغرة في دبي في التقنية والمالية والضيافة والعقارات والمبيعات، مع نصائح عملية للحصول على وظيفة في دبي.",
      h1: "وظائف في دبي",
      intro: [
        "دبي هي أنشط مدينة خليجية في التوظيف الدولي. فميناء جبل علي والمطار يدعمان التجارة واللوجستيات، ويجمع مركز دبي المالي العالمي البنوك والخدمات المهنية، وتستضيف مدينة دبي للإنترنت ومدينة دبي للإعلام التقنية والإعلام، ويبقي قطاع الضيافة والتجزئة والعقارات الضخم — مع جهات مثل طيران الإمارات وفلاي دبي وإعمار وهيئة كهرباء ومياه دبي — الطلب مستمرًا على الموظفين في خدمة العملاء والعمليات.",
        "المنافسة عالية، لذلك تهم سيرة ذاتية قصيرة تركّز على النتائج، ورسالة تقديم مخصصة، وملف مهني متقن على الإنترنت. ويسأل المسؤولون غالبًا عن فترة الإشعار وحالة التأشيرة منذ أول تواصل.",
      ],
      sectors: [
        { name: "التقنية والتجارة الإلكترونية", note: "المنتجات والهندسة والبيانات والتسويق الرقمي." },
        { name: "المالية والخدمات المهنية", note: "شركات المركز المالي والبنوك والتدقيق والاستشارات." },
        { name: "الضيافة والطيران", note: "الفنادق وشركات الطيران والمطارات والسياحة." },
        { name: "العقارات والإنشاءات", note: "المطورون والوسطاء وإدارة المشاريع والمرافق." },
        { name: "المبيعات والتجزئة", note: "التجزئة الفاخرة والسلع الاستهلاكية والتجارة وتطوير الأعمال." },
      ],
      tips: [
        "استهدف المنطقة الحرة أو الحي الذي يتركز فيه قطاعك — المركز المالي للمالية، ومدينة الإنترنت للتقنية، وجبل علي للوجستيات.",
        "قدّم مبكرًا في الأسبوع وردّ على المسؤولين بسرعة؛ فدورات التوظيف في دبي قصيرة.",
        "أضف ملخصًا مهنيًا قصيرًا مخصصًا للوظيفة واجعل السيرة في صفحة أو صفحتين.",
      ],
      faq: [
        {
          q: "ما أفضل طريقة لإيجاد وظيفة في دبي؟",
          a: "اجمع بين التقديمات المخصصة عبر مواقع التوظيف وصفحات الشركات والتواصل عبر المنصات المهنية، وطابق سيرتك ورسالة التقديم مع كل وظيفة.",
        },
        {
          q: "هل توظّف شركات دبي أشخاصًا من خارج الدولة؟",
          a: "كثير منها يفعل ذلك، خاصة في الوظائف المتخصصة والعليا، مع أن المرشحين القادرين على المباشرة سريعًا يُفضَّلون غالبًا.",
        },
      ],
    },
  },
  {
    slug: "abu-dhabi",
    kind: "city",
    parent: "uae",
    name: { en: "Abu Dhabi", ar: "أبوظبي" },
    terms: ["%abu dhabi%"],
    en: {
      metaTitle: "Jobs in Abu Dhabi: Latest Openings & How to Apply",
      metaDescription:
        "Find live job openings in Abu Dhabi in energy, government-linked entities, finance, healthcare and industry, with tips for applying in the capital.",
      h1: "Jobs in Abu Dhabi",
      intro: [
        "Abu Dhabi, the UAE's capital, is the centre of the country's energy and government-linked economy. ADNOC and its group companies, sovereign investors such as Mubadala, the Abu Dhabi Global Market financial free zone, Masdar City's clean-energy cluster and the industrial zones around KIZAD together employ engineers, finance professionals, project managers and technologists.",
        "Hiring tends to be more structured and relationship-driven than in Dubai, with a stronger presence of semi-government employers. Technical credentials and demonstrated project delivery stand out, and national-employment initiatives shape some roles.",
      ],
      sectors: [
        { name: "Energy & utilities", note: "Oil and gas, power, water and renewables." },
        { name: "Government-linked & investment", note: "Sovereign funds, authorities and large holding groups." },
        { name: "Finance & ADGM", note: "Banks, asset managers and fintech in the global market." },
        { name: "Healthcare & education", note: "Hospitals, universities and research." },
        { name: "Industry & manufacturing", note: "Advanced manufacturing, aerospace and heavy industry." },
      ],
      tips: [
        "Quantify project scope — budget, team size and delivery dates — since Abu Dhabi employers value delivery track records.",
        "List relevant professional registrations and licences, which are often required for engineering and healthcare roles.",
        "Follow up politely after applying and keep your CV and contact details current.",
      ],
      faq: [
        {
          q: "Is Abu Dhabi good for engineers?",
          a: "Yes. Energy, utilities, infrastructure and advanced industry make Abu Dhabi one of the Gulf's strongest markets for engineering and technical specialists.",
        },
        {
          q: "How is hiring in Abu Dhabi different from Dubai?",
          a: "Abu Dhabi has more government-linked and large-corporate employers and a more structured process, while Dubai has more start-ups, trading firms and hospitality employers.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في أبوظبي: أحدث الفرص وكيفية التقديم",
      metaDescription:
        "اعثر على وظائف شاغرة في أبوظبي في الطاقة والجهات المرتبطة بالحكومة والمالية والرعاية الصحية والصناعة، مع نصائح للتقديم في العاصمة.",
      h1: "وظائف في أبوظبي",
      intro: [
        "أبوظبي، عاصمة الإمارات، هي مركز اقتصاد الطاقة والجهات المرتبطة بالحكومة في الدولة. وتوظّف أدنوك وشركاتها والمستثمرون السياديون مثل مبادلة ومنطقة سوق أبوظبي العالمي المالية الحرة وتجمع الطاقة النظيفة في مدينة مصدر والمناطق الصناعية حول كيزاد، معًا، المهندسين والمختصين في المالية ومديري المشاريع والتقنيين.",
        "يميل التوظيف إلى أن يكون أكثر تنظيمًا واعتمادًا على العلاقات منه في دبي، مع حضور أقوى لجهات شبه حكومية. وتبرز المؤهلات التقنية والخبرة الموثقة في تنفيذ المشاريع، كما تؤثر مبادرات التوظيف الوطني في بعض الوظائف.",
      ],
      sectors: [
        { name: "الطاقة والمرافق", note: "النفط والغاز والكهرباء والمياه والطاقة المتجددة." },
        { name: "الجهات الحكومية والاستثمار", note: "الصناديق السيادية والهيئات والمجموعات القابضة الكبرى." },
        { name: "المالية وسوق أبوظبي العالمي", note: "البنوك ومديرو الأصول والتقنية المالية في السوق العالمية." },
        { name: "الرعاية الصحية والتعليم", note: "المستشفيات والجامعات والبحث." },
        { name: "الصناعة والتصنيع", note: "التصنيع المتقدم والطيران والصناعات الثقيلة." },
      ],
      tips: [
        "حدّد نطاق المشاريع بالأرقام — الميزانية وحجم الفريق ومواعيد التسليم — فشركات أبوظبي تقدّر سجل التنفيذ.",
        "اذكر التسجيلات والرخص المهنية ذات الصلة، وغالبًا ما تُطلب في الهندسة والرعاية الصحية.",
        "توقّع دورات توظيف أطول قليلًا وتابع بأدب.",
      ],
      faq: [
        {
          q: "هل أبوظبي جيدة للمهندسين؟",
          a: "نعم. تجعل الطاقة والمرافق والبنية التحتية والصناعات المتقدمة من أبوظبي أحد أقوى أسواق الخليج للمهندسين والمختصين التقنيين.",
        },
        {
          q: "كيف يختلف التوظيف في أبوظبي عن دبي؟",
          a: "في أبوظبي جهات حكومية وشركات كبرى أكثر وعملية أكثر تنظيمًا، بينما في دبي شركات ناشئة وشركات تجارة وجهات ضيافة أكثر.",
        },
      ],
    },
  },
  {
    slug: "riyadh",
    kind: "city",
    parent: "saudi-arabia",
    name: { en: "Riyadh", ar: "الرياض" },
    terms: ["%riyadh%"],
    en: {
      metaTitle: "Jobs in Riyadh: Latest Openings & How to Apply",
      metaDescription:
        "Search live job openings in Riyadh across government, tech, finance, construction and healthcare, with tips for applying in Saudi Arabia's capital.",
      h1: "Jobs in Riyadh",
      intro: [
        "Riyadh is the engine of Vision 2030. The capital hosts ministries, major banks such as Saudi National Bank, telecom and technology groups like STC, the King Abdullah Financial District (KAFD), and a growing number of regional headquarters of international companies. Large urban and cultural projects add demand for architects, engineers, project managers and facilities teams.",
        "Arabic is highly valued in Riyadh, and many roles prioritise Saudi nationals under national-employment programmes, while specialist and senior positions remain open to experienced expatriates. A tailored CV with clear sector experience helps you stand out.",
      ],
      sectors: [
        { name: "Government & public programmes", note: "Ministries, authorities and transformation offices." },
        { name: "Finance & banking", note: "KAFD banks, investment houses and insurers." },
        { name: "Technology & telecom", note: "Software, data, cloud and telecommunications." },
        { name: "Construction & real estate", note: "Giga-projects, developers and infrastructure." },
        { name: "Healthcare & education", note: "Hospitals, universities and training institutes." },
      ],
      tips: [
        "Include Arabic ability prominently and any prior Saudi or Gulf experience.",
        "Mention licences and certifications Saudi employers recognise, and keep attested degrees available.",
        "Tailor each application to the employer's current projects — Riyadh hiring often follows new programme launches.",
      ],
      faq: [
        {
          q: "Why are there so many jobs in Riyadh?",
          a: "Vision 2030 programmes, regional headquarters relocations and large urban projects concentrate corporate and government hiring in the capital.",
        },
        {
          q: "Do I need Arabic to work in Riyadh?",
          a: "Not always, but it is a clear advantage and required for many government-related and customer-facing positions.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في الرياض: أحدث الفرص وكيفية التقديم",
      metaDescription:
        "ابحث عن وظائف شاغرة في الرياض في الحكومة والتقنية والمالية والإنشاءات والرعاية الصحية، مع نصائح للتقديم في عاصمة السعودية.",
      h1: "وظائف في الرياض",
      intro: [
        "الرياض هي محرك رؤية 2030. فتضم العاصمة الوزارات والبنوك الكبرى مثل البنك الأهلي السعودي، ومجموعات الاتصالات والتقنية مثل stc، ومركز الملك عبدالله المالي، وعددًا متزايدًا من المقرات الإقليمية للشركات العالمية. وتضيف المشاريع العمرانية والثقافية الكبرى طلبًا على المعماريين والمهندسين ومديري المشاريع وفرق المرافق.",
        "تُقدَّر العربية كثيرًا في الرياض، وتعطي وظائف كثيرة الأولوية للسعوديين وفق برامج التوطين، بينما تبقى الوظائف المتخصصة والعليا مفتوحة لأصحاب الخبرة من المقيمين. وتساعدك سيرة ذاتية مخصصة وخبرة قطاعية واضحة على التميّز.",
      ],
      sectors: [
        { name: "الحكومة والبرامج العامة", note: "الوزارات والهيئات ومكاتب التحول." },
        { name: "المالية والبنوك", note: "بنوك مركز الملك عبدالله المالي وبيوت الاستثمار وشركات التأمين." },
        { name: "التقنية والاتصالات", note: "البرمجيات والبيانات والحوسبة السحابية والاتصالات." },
        { name: "الإنشاءات والعقارات", note: "المشاريع العملاقة والمطورون والبنية التحتية." },
        { name: "الرعاية الصحية والتعليم", note: "المستشفيات والجامعات ومعاهد التدريب." },
      ],
      tips: [
        "أبرز إتقانك للعربية وأي خبرة سابقة في السعودية أو الخليج.",
        "اذكر الرخص والشهادات التي تعترف بها الشركات السعودية واحتفظ بالشهادات الجامعية الموثقة.",
        "خصّص كل طلب بحسب مشاريع الجهة الحالية؛ فالتوظيف في الرياض يتبع غالبًا إطلاق البرامج الجديدة.",
      ],
      faq: [
        {
          q: "لماذا توجد وظائف كثيرة في الرياض؟",
          a: "تُركّز برامج رؤية 2030 ونقل المقرات الإقليمية والمشاريع العمرانية الكبرى التوظيف المؤسسي والحكومي في العاصمة.",
        },
        {
          q: "هل أحتاج إلى العربية للعمل في الرياض؟",
          a: "ليس دائمًا، لكنها ميزة واضحة ومطلوبة في كثير من الوظائف الحكومية والتي تتعامل مع العملاء.",
        },
      ],
    },
  },
  {
    slug: "jeddah",
    kind: "city",
    parent: "saudi-arabia",
    name: { en: "Jeddah", ar: "جدة" },
    terms: ["%jeddah%"],
    en: {
      metaTitle: "Jobs in Jeddah: Latest Openings & How to Apply",
      metaDescription:
        "Explore job openings in Jeddah across trade, logistics, retail, healthcare, tourism and construction, with tips for applying in Saudi Arabia's Red Sea gateway.",
      h1: "Jobs in Jeddah",
      intro: [
        "Jeddah is Saudi Arabia's Red Sea gateway and commercial port city. Jeddah Islamic Port, the airport and the pilgrimage economy drive logistics, hospitality and retail, while banking, healthcare, education and the Jeddah Central development add professional and construction roles. Many established family-owned trading groups are based here alongside international companies.",
        "The city is generally considered more relaxed and cosmopolitan than Riyadh, and roles in trade, supply chain, hospitality and customer service are plentiful. Arabic skills are a clear advantage, and listing industry experience in the region helps.",
      ],
      sectors: [
        { name: "Trade & logistics", note: "Port operations, freight forwarding and distribution." },
        { name: "Hospitality & tourism", note: "Hotels, pilgrimage services and events." },
        { name: "Retail & consumer", note: "Malls, FMCG and e-commerce." },
        { name: "Healthcare & education", note: "Hospitals, clinics and universities." },
        { name: "Construction & development", note: "Waterfront and urban development projects." },
      ],
      tips: [
        "Highlight supply-chain, customer-service and language skills for trade and hospitality roles.",
        "Mention any Hajj and Umrah service experience if it is relevant.",
        "Keep documents and licences ready — Jeddah employers often move quickly once they find a match.",
      ],
      faq: [
        {
          q: "What are the main industries in Jeddah?",
          a: "Trade and logistics, hospitality and pilgrimage services, retail, healthcare and education, plus construction linked to urban development.",
        },
        {
          q: "Is Jeddah or Riyadh better for jobs?",
          a: "Riyadh has more corporate and government roles; Jeddah is stronger for trade, logistics, retail and hospitality. The best choice depends on your sector.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في جدة: أحدث الفرص وكيفية التقديم",
      metaDescription:
        "استكشف وظائف جدة في التجارة واللوجستيات والتجزئة والرعاية الصحية والسياحة والإنشاءات، مع نصائح للتقديم في بوابة السعودية على البحر الأحمر.",
      h1: "وظائف في جدة",
      intro: [
        "جدة بوابة السعودية على البحر الأحمر ومدينتها التجارية المينائية. ويدفع ميناء جدة الإسلامي والمطار واقتصاد الحج والعمرة اللوجستيات والضيافة والتجزئة، بينما تضيف البنوك والرعاية الصحية والتعليم ومشروع جدة المركزية وظائف مهنية وإنشائية. وتقع في جدة مجموعات تجارية عائلية عريقة إلى جانب شركات عالمية.",
        "تُعدّ المدينة عمومًا أكثر انفتاحًا وهدوءًا من الرياض، والوظائف في التجارة وسلاسل الإمداد والضيافة وخدمة العملاء كثيرة. والعربية ميزة واضحة، كما يفيد ذكر الخبرة الصناعية في المنطقة.",
      ],
      sectors: [
        { name: "التجارة واللوجستيات", note: "عمليات الميناء والشحن والتوزيع." },
        { name: "الضيافة والسياحة", note: "الفنادق وخدمات الحجاج والفعاليات." },
        { name: "التجزئة والاستهلاك", note: "المجمعات والسلع الاستهلاكية والتجارة الإلكترونية." },
        { name: "الرعاية الصحية والتعليم", note: "المستشفيات والعيادات والجامعات." },
        { name: "الإنشاءات والتطوير", note: "مشاريع الواجهة البحرية والتطوير العمراني." },
      ],
      tips: [
        "أبرز مهارات سلاسل الإمداد وخدمة العملاء واللغات في وظائف التجارة والضيافة.",
        "اذكر أي خبرة في خدمات الحج والعمرة إن كانت ذات صلة.",
        "جهّز مستنداتك ورخصك؛ فشركات جدة تتحرك غالبًا بسرعة عند وجود مرشح مناسب.",
      ],
      faq: [
        {
          q: "ما أبرز القطاعات في جدة؟",
          a: "التجارة واللوجستيات، والضيافة وخدمات الحجاج، والتجزئة، والرعاية الصحية والتعليم، إضافة إلى الإنشاءات المرتبطة بالتطوير العمراني.",
        },
        {
          q: "هل جدة أفضل أم الرياض للوظائف؟",
          a: "للرياض وظائف مؤسسية وحكومية أكثر، وجدة أقوى في التجارة واللوجستيات والتجزئة والضيافة. ويعتمد الاختيار الأفضل على قطاعك.",
        },
      ],
    },
  },
  {
    slug: "doha",
    kind: "city",
    parent: "qatar",
    name: { en: "Doha", ar: "الدوحة" },
    terms: ["%doha%", "%lusail%"],
    en: {
      metaTitle: "Jobs in Doha: Latest Openings & How to Apply",
      metaDescription:
        "Search live job openings in Doha in energy, healthcare, education, aviation and finance, with tips for applying in Qatar's capital.",
      h1: "Jobs in Doha",
      intro: [
        "Doha is where nearly all of Qatar's professional jobs are based. QatarEnergy and its partners, Qatar Airways and Hamad International Airport, Hamad Medical Corporation, Qatar Foundation's Education City, the Qatar Financial Centre and developments in Lusail and Msheireb Downtown drive steady demand across engineering, healthcare, education, finance and hospitality.",
        "Because the market is compact, strong profiles move quickly. Employers value clear technical credentials, regional experience and the ability to start soon, and Qatarisation shapes some government and corporate hiring.",
      ],
      sectors: [
        { name: "Energy & engineering", note: "LNG, oil and gas, utilities and projects." },
        { name: "Healthcare", note: "Hospitals, nursing and allied-health roles." },
        { name: "Education & research", note: "Education City, universities and schools." },
        { name: "Aviation & logistics", note: "Airline, airport and freight operations." },
        { name: "Finance & services", note: "Banks, insurance and Qatar Financial Centre firms." },
      ],
      tips: [
        "Show scale: project size, patient or customer volumes, or team size.",
        "Prepare attested degrees and professional registrations early.",
        "Respond quickly to recruiter messages — Doha's smaller market rewards availability.",
      ],
      faq: [
        {
          q: "What jobs are most in demand in Doha?",
          a: "Engineering and energy, healthcare, education, aviation and finance roles are the most consistent, along with construction and project management.",
        },
        {
          q: "Is it hard to get a job in Doha without local experience?",
          a: "Not necessarily; many technical and specialist roles recruit internationally. Clear qualifications and quick availability help.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في الدوحة: أحدث الفرص وكيفية التقديم",
      metaDescription:
        "ابحث عن وظائف شاغرة في الدوحة في الطاقة والرعاية الصحية والتعليم والطيران والمالية، مع نصائح للتقديم في عاصمة قطر.",
      h1: "وظائف في الدوحة",
      intro: [
        "تتركز في الدوحة معظم الوظائف المهنية في قطر. فقطر للطاقة وشركاؤها والخطوط القطرية ومطار حمد الدولي ومؤسسة حمد الطبية والمدينة التعليمية التابعة لمؤسسة قطر ومركز قطر للمال ومشاريع لوسيل ومشيرب وسط الدوحة تدفع طلبًا مستمرًا في الهندسة والرعاية الصحية والتعليم والمالية والضيافة.",
        "ولأن السوق صغير، تتحرك الملفات القوية بسرعة. وتقدّر الشركات المؤهلات التقنية الواضحة والخبرة الإقليمية والقدرة على المباشرة سريعًا، كما يؤثر التقطير في بعض التوظيف الحكومي والمؤسسي.",
      ],
      sectors: [
        { name: "الطاقة والهندسة", note: "الغاز المسال والنفط والغاز والمرافق والمشاريع." },
        { name: "الرعاية الصحية", note: "المستشفيات والتمريض والمهن الصحية المساندة." },
        { name: "التعليم والبحث", note: "المدينة التعليمية والجامعات والمدارس." },
        { name: "الطيران واللوجستيات", note: "عمليات الطيران والمطارات والشحن." },
        { name: "المالية والخدمات", note: "البنوك والتأمين وشركات مركز قطر للمال." },
      ],
      tips: [
        "أظهر الحجم: حجم المشروع أو أعداد المرضى أو العملاء أو حجم الفريق.",
        "جهّز الشهادات الموثقة والتسجيلات المهنية مبكرًا.",
        "ردّ سريعًا على رسائل المسؤولين؛ فالسوق الأصغر في الدوحة يكافئ التوفر.",
      ],
      faq: [
        {
          q: "ما الوظائف الأكثر طلبًا في الدوحة؟",
          a: "وظائف الهندسة والطاقة والرعاية الصحية والتعليم والطيران والمالية هي الأكثر استمرارًا، إضافة إلى الإنشاءات وإدارة المشاريع.",
        },
        {
          q: "هل يصعب الحصول على وظيفة في الدوحة دون خبرة محلية؟",
          a: "ليس بالضرورة؛ فكثير من الوظائف التقنية والتخصصية تستقطب من الخارج. وتساعد المؤهلات الواضحة والتوفر السريع.",
        },
      ],
    },
  },
  {
    slug: "kuwait-city",
    kind: "city",
    parent: "kuwait",
    name: { en: "Kuwait City", ar: "مدينة الكويت" },
    terms: ["%kuwait city%", "%salmiya%", "%hawalli%", "%farwaniya%", "%ahmadi%"],
    en: {
      metaTitle: "Jobs in Kuwait City: Latest Openings & How to Apply",
      metaDescription:
        "Find live job openings in Kuwait City and nearby areas in oil, banking, telecoms, retail and healthcare, with practical application tips.",
      h1: "Jobs in Kuwait City",
      intro: [
        "Kuwait City and the surrounding governorates — Hawalli (including Salmiya), Farwaniya and Ahmadi — hold almost all of the country's professional jobs. The capital is home to head offices of banks such as National Bank of Kuwait, telecom groups like Zain, major retailers and a very large public sector, while Ahmadi is the centre of the oil industry through KOC and related contractors.",
        "Private-sector roles in sales, accounting, IT, engineering, customer service and healthcare regularly recruit expatriates, while government posts are largely for Kuwaiti nationals. A bilingual CV and a clear statement of availability are useful.",
      ],
      sectors: [
        { name: "Banking & finance", note: "Head-office and branch banking roles." },
        { name: "Oil & energy services", note: "Engineering and contracting around Ahmadi." },
        { name: "Telecom & IT", note: "Network, software and support roles." },
        { name: "Retail & distribution", note: "Malls, franchises and e-commerce." },
        { name: "Healthcare & education", note: "Hospitals, clinics and schools." },
      ],
      tips: [
        "Show regional experience and include Arabic where it applies.",
        "List relevant certifications and be ready for background checks.",
        "Confirm location — Ahmadi, Salmiya and Kuwait City are distinct commutes and employer clusters.",
      ],
      faq: [
        {
          q: "Where do people work in Kuwait City?",
          a: "The business district hosts banks and corporate offices, Salmiya and Hawalli host retail and services, and Ahmadi hosts oil and industrial employers.",
        },
        {
          q: "Can expatriates find jobs in Kuwait City?",
          a: "Yes, mainly in the private sector across engineering, finance, IT, sales, healthcare and customer service.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في مدينة الكويت: أحدث الفرص وكيفية التقديم",
      metaDescription:
        "اعثر على وظائف شاغرة في مدينة الكويت والمناطق المجاورة في النفط والبنوك والاتصالات والتجزئة والرعاية الصحية، مع نصائح عملية للتقديم.",
      h1: "وظائف في مدينة الكويت",
      intro: [
        "تضم مدينة الكويت والمحافظات المحيطة بها — حولي (ومنها السالمية) والفروانية والأحمدي — تقريبًا كل الوظائف المهنية في الدولة. فالعاصمة مقر رئيسي لبنوك مثل بنك الكويت الوطني ومجموعات اتصالات مثل زين وكبار تجار التجزئة وقطاع حكومي كبير جدًا، بينما تُعدّ الأحمدي مركز صناعة النفط عبر شركة نفط الكويت والمقاولين المرتبطين بها.",
        "تستقطب وظائف القطاع الخاص في المبيعات والمحاسبة وتقنية المعلومات والهندسة وخدمة العملاء والرعاية الصحية مقيمين بانتظام، بينما تخصَّص المناصب الحكومية في الغالب للكويتيين. وتفيد سيرة ذاتية ثنائية اللغة وبيان واضح للتوفر.",
      ],
      sectors: [
        { name: "البنوك والمالية", note: "وظائف المقرات الرئيسية والفروع المصرفية." },
        { name: "النفط وخدمات الطاقة", note: "الهندسة والمقاولات حول الأحمدي." },
        { name: "الاتصالات وتقنية المعلومات", note: "الشبكات والبرمجيات والدعم." },
        { name: "التجزئة والتوزيع", note: "المجمعات والامتيازات والتجارة الإلكترونية." },
        { name: "الرعاية الصحية والتعليم", note: "المستشفيات والعيادات والمدارس." },
      ],
      tips: [
        "أظهر الخبرة الإقليمية وأضف العربية حيث ينطبق ذلك.",
        "اذكر الشهادات ذات الصلة وكن جاهزًا لفحص الخلفية.",
        "حدّد الموقع؛ فالأحمدي والسالمية ومدينة الكويت لكل منها مشواره وتجمعاته الوظيفية.",
      ],
      faq: [
        {
          q: "أين يعمل الناس في مدينة الكويت؟",
          a: "يضم الحي التجاري البنوك والمكاتب المؤسسية، وتضم السالمية وحولي التجزئة والخدمات، وتضم الأحمدي جهات النفط والصناعة.",
        },
        {
          q: "هل يستطيع المقيمون إيجاد وظائف في مدينة الكويت؟",
          a: "نعم، وأغلبها في القطاع الخاص في الهندسة والمالية وتقنية المعلومات والمبيعات والرعاية الصحية وخدمة العملاء.",
        },
      ],
    },
  },
  {
    slug: "manama",
    kind: "city",
    parent: "bahrain",
    name: { en: "Manama", ar: "المنامة" },
    terms: ["%manama%", "%seef%", "%juffair%", "%muharraq%"],
    en: {
      metaTitle: "Jobs in Manama: Latest Openings & How to Apply",
      metaDescription:
        "Search live job openings in Manama and Bahrain's business districts across finance, telecoms, industry and hospitality, with tips for applying.",
      h1: "Jobs in Manama",
      intro: [
        "Manama is the centre of Bahrain's financial services industry. The Bahrain Financial Harbour, the Seef district and the Diplomatic Area host retail and wholesale banks, Islamic-finance institutions, insurers and professional-services firms, while telecoms, hospitality and a thriving fintech ecosystem add further roles. Industrial employers such as Alba and Bapco are close by.",
        "With a compact market, networking and reputation matter. Bilingual professionals with recognised finance, audit or compliance qualifications are especially sought after.",
      ],
      sectors: [
        { name: "Banking & Islamic finance", note: "Retail, wholesale and Sharia-compliant finance." },
        { name: "Audit, risk & compliance", note: "Professional-services and regulated-sector roles." },
        { name: "Fintech", note: "Payments, digital banking and regtech." },
        { name: "Telecom & IT", note: "Operators and IT services." },
        { name: "Hospitality", note: "Hotels, restaurants and events." },
      ],
      tips: [
        "Lead with qualifications such as ACCA, CFA or CPA for finance roles.",
        "Mention exposure to regulators and compliance frameworks where relevant.",
        "A short, targeted application usually beats a generic one in a compact market.",
      ],
      faq: [
        {
          q: "What industries hire in Manama?",
          a: "Banking and Islamic finance, professional services, fintech, telecoms, hospitality and related support roles.",
        },
        {
          q: "Can I live in Bahrain and serve Saudi clients?",
          a: "Many professionals do, thanks to the King Fahd Causeway link. Check employer expectations and permits on official sources.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في المنامة: أحدث الفرص وكيفية التقديم",
      metaDescription:
        "ابحث عن وظائف شاغرة في المنامة والمناطق التجارية البحرينية في المالية والاتصالات والصناعة والضيافة، مع نصائح للتقديم.",
      h1: "وظائف في المنامة",
      intro: [
        "المنامة هي مركز قطاع الخدمات المالية في البحرين. فيضم مرفأ البحرين المالي ومنطقة السيف والمنطقة الدبلوماسية بنوكًا للأفراد والجملة ومؤسسات تمويل إسلامي وشركات تأمين ومكاتب خدمات مهنية، بينما تضيف الاتصالات والضيافة ومنظومة نشطة للتقنية المالية وظائف أخرى. وتقع جهات صناعية مثل ألبا وبابكو على مقربة.",
        "ومع سوق صغير، يهم التواصل والسمعة المهنية. ويُطلب بشدة المهنيون ثنائيو اللغة الذين يحملون مؤهلات معترفًا بها في المالية أو التدقيق أو الالتزام.",
      ],
      sectors: [
        { name: "البنوك والتمويل الإسلامي", note: "الخدمات للأفراد والجملة والتمويل المتوافق مع الشريعة." },
        { name: "التدقيق والمخاطر والالتزام", note: "الخدمات المهنية ووظائف القطاعات المنظمة." },
        { name: "التقنية المالية", note: "المدفوعات والخدمات المصرفية الرقمية وتقنيات الامتثال." },
        { name: "الاتصالات وتقنية المعلومات", note: "المشغلون وخدمات تقنية المعلومات." },
        { name: "الضيافة", note: "الفنادق والمطاعم والفعاليات." },
      ],
      tips: [
        "ابدأ بالمؤهلات مثل ACCA أو CFA أو CPA في وظائف المالية.",
        "اذكر التعامل مع الجهات الرقابية وأطر الالتزام حيثما كان ذلك مناسبًا.",
        "الطلب المختصر والموجّه غالبًا أفضل من العام في سوق صغير.",
      ],
      faq: [
        {
          q: "ما القطاعات التي توظّف في المنامة؟",
          a: "البنوك والتمويل الإسلامي والخدمات المهنية والتقنية المالية والاتصالات والضيافة والوظائف المساندة المرتبطة بها.",
        },
        {
          q: "هل أستطيع العيش في البحرين وخدمة عملاء سعوديين؟",
          a: "يفعل ذلك كثير من المهنيين بفضل جسر الملك فهد. تحقق من توقعات الجهة والتصاريح في المصادر الرسمية.",
        },
      ],
    },
  },
  {
    slug: "muscat",
    kind: "city",
    parent: "oman",
    name: { en: "Muscat", ar: "مسقط" },
    terms: ["%muscat%", "%seeb%", "%mutrah%", "%ruwi%", "%bawshar%"],
    en: {
      metaTitle: "Jobs in Muscat: Latest Openings & How to Apply",
      metaDescription:
        "Explore live job openings in Muscat across energy, banking, government-linked entities, tourism and healthcare, with tips for applying in Oman's capital.",
      h1: "Jobs in Muscat",
      intro: [
        "Muscat is Oman's capital and its main centre for corporate, government-linked and service jobs. The head offices of banks such as Bank Muscat, energy companies including Petroleum Development Oman, the telecom operator Omantel, ministries, hospitals, universities and a well-developed tourism industry are all based in and around the city.",
        "The pace is calmer than in other Gulf capitals and relationships matter. Omanisation policies influence many roles, so a clear case for your specialist skills helps if you are an expatriate applicant, while Omani graduates benefit from national-employment programmes.",
      ],
      sectors: [
        { name: "Energy & engineering", note: "Oil, gas, utilities and contractors." },
        { name: "Banking & insurance", note: "Head-office and branch roles." },
        { name: "Government-linked", note: "Ministries, authorities and public companies." },
        { name: "Tourism & hospitality", note: "Hotels, tours and events." },
        { name: "Healthcare & education", note: "Hospitals, universities and schools." },
      ],
      tips: [
        "Emphasise skills that are scarce locally, with clear examples.",
        "Show patience and professionalism — hiring in Muscat can be relationship-driven.",
        "Keep attested documents and references ready.",
      ],
      faq: [
        {
          q: "What is the job market like in Muscat?",
          a: "Steady and relationship-driven, with energy, banking, government-linked, tourism and healthcare employers leading. Omanisation shapes many roles.",
        },
        {
          q: "Do I need Arabic in Muscat?",
          a: "English is widely used in business, but Arabic helps in government-related and customer-facing roles.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في مسقط: أحدث الفرص وكيفية التقديم",
      metaDescription:
        "استكشف وظائف شاغرة في مسقط في الطاقة والبنوك والجهات المرتبطة بالحكومة والسياحة والرعاية الصحية، مع نصائح للتقديم في عاصمة عُمان.",
      h1: "وظائف في مسقط",
      intro: [
        "مسقط هي عاصمة عُمان ومركزها الرئيسي للوظائف المؤسسية والمرتبطة بالحكومة والخدمية. فمقار البنوك مثل بنك مسقط وشركات الطاقة ومنها تنمية نفط عُمان ومشغل الاتصالات عُمانتل والوزارات والمستشفيات والجامعات وقطاع سياحة متطور تقع كلها في المدينة وما حولها.",
        "الإيقاع أهدأ منه في عواصم الخليج الأخرى، وللعلاقات أهمية. وتؤثر سياسات التعمين في وظائف كثيرة، لذلك يفيد المتقدم المقيم عرض حجة واضحة لمهاراته التخصصية، بينما يستفيد الخريجون العُمانيون من برامج التوظيف الوطنية.",
      ],
      sectors: [
        { name: "الطاقة والهندسة", note: "النفط والغاز والمرافق والمقاولون." },
        { name: "البنوك والتأمين", note: "وظائف المقرات الرئيسية والفروع." },
        { name: "الجهات المرتبطة بالحكومة", note: "الوزارات والهيئات والشركات العامة." },
        { name: "السياحة والضيافة", note: "الفنادق والرحلات والفعاليات." },
        { name: "الرعاية الصحية والتعليم", note: "المستشفيات والجامعات والمدارس." },
      ],
      tips: [
        "ركّز على المهارات النادرة محليًا مع أمثلة واضحة.",
        "أظهر الصبر والمهنية؛ فالتوظيف في مسقط قد يعتمد على العلاقات.",
        "احتفظ بمستندات موثقة ومراجع جاهزة.",
      ],
      faq: [
        {
          q: "كيف يبدو سوق العمل في مسقط؟",
          a: "مستقر ويعتمد على العلاقات، وتتصدر فيه جهات الطاقة والبنوك والجهات المرتبطة بالحكومة والسياحة والرعاية الصحية. ويؤثر التعمين في كثير من الوظائف.",
        },
        {
          q: "هل أحتاج إلى العربية في مسقط؟",
          a: "تُستخدم الإنجليزية على نطاق واسع في الأعمال، لكن العربية تفيد في الوظائف الحكومية والتي تتعامل مع العملاء.",
        },
      ],
    },
  },
  {
    slug: "cairo",
    kind: "city",
    parent: "egypt",
    name: { en: "Cairo", ar: "القاهرة" },
    terms: ["%cairo%", "%giza%", "%new administrative capital%", "%6th of october%", "%sheikh zayed%", "%maadi%", "%nasr city%"],
    en: {
      metaTitle: "Jobs in Cairo: Latest Openings & How to Apply",
      metaDescription:
        "Find live job openings in Cairo and Giza in tech, outsourcing, banking, telecoms and consumer goods, with tips for applying to local and Gulf employers.",
      h1: "Jobs in Cairo",
      intro: [
        "Cairo and Giza form Egypt's main employment market. Smart Village hosts many technology and outsourcing firms, Maadi, Nasr City and the new districts east and west of the city hold multinationals, banks such as Commercial International Bank, telecom operators and consumer-goods companies, and the New Administrative Capital is adding government and corporate offices.",
        "Many Cairo professionals apply to Gulf employers as well as local ones, so a CV that works for both is valuable: concise, achievement-led, with clear English and any relevant certifications.",
      ],
      sectors: [
        { name: "Technology & BPO", note: "Software, support and shared-services centres." },
        { name: "Banking & fintech", note: "Banks and payment companies." },
        { name: "Telecom", note: "Operators and network services." },
        { name: "FMCG & pharma", note: "Consumer goods and pharmaceutical firms." },
        { name: "Marketing & e-commerce", note: "Agencies, retail and marketplaces." },
      ],
      tips: [
        "Show your English level clearly; it is often the deciding filter for multinational roles.",
        "Quantify results in sales, support or engineering work.",
        "If targeting Gulf roles, state your readiness to relocate and your notice period.",
      ],
      faq: [
        {
          q: "What are the best industries for jobs in Cairo?",
          a: "Technology and outsourcing, banking and fintech, telecoms, consumer goods and pharmaceuticals, and marketing and e-commerce.",
        },
        {
          q: "Can I use GulfJobCopilot to find jobs abroad from Cairo?",
          a: "Yes. It lists openings across the Gulf as well as Egypt, so you can compare and apply from one place.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في القاهرة: أحدث الفرص وكيفية التقديم",
      metaDescription:
        "اعثر على وظائف شاغرة في القاهرة والجيزة في التقنية والاستعانة بمصادر خارجية والبنوك والاتصالات والسلع الاستهلاكية، مع نصائح للتقديم للجهات المحلية والخليجية.",
      h1: "وظائف في القاهرة",
      intro: [
        "تشكّل القاهرة والجيزة سوق التوظيف الرئيسي في مصر. فتستضيف القرية الذكية كثيرًا من شركات التقنية والاستعانة بمصادر خارجية، وتضم المعادي ومدينة نصر والأحياء الجديدة شرق المدينة وغربها شركات عالمية وبنوكًا مثل البنك التجاري الدولي ومشغلي اتصالات وشركات سلع استهلاكية، وتضيف العاصمة الإدارية الجديدة مكاتب حكومية ومؤسسية.",
        "ويتقدم كثير من مهنيي القاهرة إلى جهات خليجية إلى جانب المحلية، لذلك تفيد سيرة ذاتية تصلح لكليهما: موجزة تقوم على الإنجازات، وبإنجليزية واضحة وأي شهادات ذات صلة.",
      ],
      sectors: [
        { name: "التقنية والاستعانة بمصادر خارجية", note: "البرمجيات والدعم ومراكز الخدمات المشتركة." },
        { name: "البنوك والتقنية المالية", note: "البنوك وشركات المدفوعات." },
        { name: "الاتصالات", note: "المشغلون وخدمات الشبكات." },
        { name: "السلع الاستهلاكية والأدوية", note: "شركات السلع الاستهلاكية والأدوية." },
        { name: "التسويق والتجارة الإلكترونية", note: "الوكالات والتجزئة والأسواق الإلكترونية." },
      ],
      tips: [
        "أظهر مستوى الإنجليزية بوضوح؛ فهو غالبًا الفلتر الحاسم في وظائف الشركات العالمية.",
        "اذكر النتائج بأرقام في أعمال المبيعات والدعم والهندسة.",
        "إن استهدفت وظائف خليجية فاذكر استعدادك للانتقال وفترة الإشعار.",
      ],
      faq: [
        {
          q: "ما أفضل القطاعات للوظائف في القاهرة؟",
          a: "التقنية والاستعانة بمصادر خارجية، والبنوك والتقنية المالية، والاتصالات، والسلع الاستهلاكية والأدوية، والتسويق والتجارة الإلكترونية.",
        },
        {
          q: "هل أستطيع استخدام GulfJobCopilot لإيجاد وظائف بالخارج من القاهرة؟",
          a: "نعم. يعرض الوظائف في الخليج إلى جانب مصر، فتقارن وتتقدم من مكان واحد.",
        },
      ],
    },
  },
  {
    slug: "amman",
    kind: "city",
    parent: "jordan",
    name: { en: "Amman", ar: "عمّان" },
    terms: ["%amman%"],
    en: {
      metaTitle: "Jobs in Amman: Latest Openings & How to Apply",
      metaDescription:
        "Search live job openings in Amman across ICT, banking, pharmaceuticals, NGOs and healthcare, with tips for applying in Jordan's capital.",
      h1: "Jobs in Amman",
      intro: [
        "Amman holds the great majority of Jordan's professional jobs. Banks such as Arab Bank, telecom operators like Zain and Orange, pharmaceutical manufacturers, consulting and audit firms, universities and a dense network of NGOs and international organisations make it a diverse market, and its ICT sector serves clients across the region and beyond.",
        "Many Amman professionals look to the Gulf for higher-paying opportunities, so a CV that is strong for both local and Gulf employers is valuable. Technical credentials, project outcomes and English fluency are the main filters.",
      ],
      sectors: [
        { name: "ICT & software", note: "Development, IT services and start-ups." },
        { name: "Banking & finance", note: "Banks, insurance and audit." },
        { name: "Pharma & healthcare", note: "Manufacturing, hospitals and clinics." },
        { name: "NGOs & international organisations", note: "Programme, grants and field roles." },
        { name: "Education & training", note: "Universities and corporate training." },
      ],
      tips: [
        "Show outcomes — products shipped, systems delivered, budgets managed.",
        "Keep a bilingual CV for NGO and government-facing roles.",
        "If applying to Gulf employers, add availability and notice period at the top.",
      ],
      faq: [
        {
          q: "Which sectors hire most in Amman?",
          a: "ICT, banking, pharmaceuticals and healthcare, education, and NGOs/international organisations.",
        },
        {
          q: "Can I find Gulf jobs from Amman?",
          a: "Yes. GulfJobCopilot lists openings across the Gulf so you can compare them with local roles.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في عمّان: أحدث الفرص وكيفية التقديم",
      metaDescription:
        "ابحث عن وظائف شاغرة في عمّان في تقنية المعلومات والبنوك والأدوية والمنظمات غير الحكومية والرعاية الصحية، مع نصائح للتقديم في عاصمة الأردن.",
      h1: "وظائف في عمّان",
      intro: [
        "تضم عمّان الغالبية العظمى من الوظائف المهنية في الأردن. فبنوك مثل البنك العربي، ومشغلو اتصالات مثل زين وأورانج، وشركات تصنيع الأدوية، ومكاتب الاستشارات والتدقيق، والجامعات، وشبكة كثيفة من المنظمات غير الحكومية والدولية، تجعل منها سوقًا متنوعًا، ويخدم قطاع تقنية المعلومات فيها عملاء في المنطقة وخارجها.",
        "يتطلع كثير من مهنيي عمّان إلى الخليج لفرص أعلى أجرًا، لذلك تفيد سيرة ذاتية قوية للجهات المحلية والخليجية معًا. وأهم الفلاتر هي المؤهلات التقنية ونتائج المشاريع وإتقان الإنجليزية.",
      ],
      sectors: [
        { name: "تقنية المعلومات والبرمجيات", note: "التطوير وخدمات تقنية المعلومات والشركات الناشئة." },
        { name: "البنوك والمالية", note: "البنوك والتأمين والتدقيق." },
        { name: "الأدوية والرعاية الصحية", note: "التصنيع والمستشفيات والعيادات." },
        { name: "المنظمات غير الحكومية والدولية", note: "وظائف البرامج والمنح والعمل الميداني." },
        { name: "التعليم والتدريب", note: "الجامعات والتدريب المؤسسي." },
      ],
      tips: [
        "أظهر النتائج — منتجات أُطلقت وأنظمة سُلّمت وميزانيات أُدارت.",
        "احتفظ بسيرة ثنائية اللغة لوظائف المنظمات والجهات الحكومية.",
        "إن تقدمت لجهات خليجية فأضف التوفر وفترة الإشعار في الأعلى.",
      ],
      faq: [
        {
          q: "ما القطاعات الأكثر توظيفًا في عمّان؟",
          a: "تقنية المعلومات والبنوك والأدوية والرعاية الصحية والتعليم والمنظمات غير الحكومية والدولية.",
        },
        {
          q: "هل أستطيع إيجاد وظائف خليجية من عمّان؟",
          a: "نعم. يعرض GulfJobCopilot الوظائف في الخليج لتتمكن من مقارنتها بالوظائف المحلية.",
        },
      ],
    },
  },
  {
    slug: "beirut",
    kind: "city",
    parent: "lebanon",
    name: { en: "Beirut", ar: "بيروت" },
    terms: ["%beirut%"],
    en: {
      metaTitle: "Jobs in Beirut: Latest Openings & Remote Options",
      metaDescription:
        "Explore live job openings in Beirut and remote or Gulf-based roles for Lebanese professionals, with CV tips for banking, healthcare, tech and NGOs.",
      h1: "Jobs in Beirut",
      intro: [
        "Beirut is Lebanon's centre for banking, healthcare, education, consulting, media, hospitality and a large community of NGOs and international organisations — including regional UN offices. It also has one of the region's most active freelance and technology communities, serving clients abroad.",
        "Because local conditions have pushed many professionals to look further afield, Beirut job seekers often combine local applications with remote roles and Gulf openings. Multilingual ability in Arabic, English and French is a recognised strength, and recruiters respond well to concise, achievement-focused CVs.",
      ],
      sectors: [
        { name: "Banking & finance", note: "Banks, audit and accounting." },
        { name: "Healthcare & education", note: "Hospitals, universities and schools." },
        { name: "Tech & freelance", note: "Software, design and digital marketing." },
        { name: "NGOs & international organisations", note: "Humanitarian and development roles." },
        { name: "Hospitality & media", note: "Hotels, restaurants, agencies and content." },
      ],
      tips: [
        "List Arabic, English and French together, with honest proficiency levels.",
        "For Gulf or remote roles, specify availability and any authorisations you hold.",
        "Be careful with remote offers — verify the company and never pay to be hired.",
      ],
      faq: [
        {
          q: "Can I get a Gulf job from Beirut?",
          a: "Yes. Many Gulf employers recruit Lebanese professionals, often after video interviews. GulfJobCopilot lists Gulf openings so you can apply alongside local roles.",
        },
        {
          q: "Which sectors hire in Beirut?",
          a: "Banking and finance, healthcare, education, tech and freelance work, NGOs and international organisations, hospitality and media.",
        },
      ],
    },
    ar: {
      metaTitle: "وظائف في بيروت: أحدث الفرص وخيارات العمل عن بُعد",
      metaDescription:
        "استكشف وظائف شاغرة في بيروت ووظائف عن بُعد وخليجية للمهنيين اللبنانيين، مع نصائح للسيرة الذاتية في البنوك والرعاية الصحية والتقنية والمنظمات.",
      h1: "وظائف في بيروت",
      intro: [
        "بيروت هي مركز لبنان للبنوك والرعاية الصحية والتعليم والاستشارات والإعلام والضيافة ومجتمع كبير من المنظمات غير الحكومية والمنظمات الدولية — ومنها مكاتب أممية إقليمية. وفيها أيضًا واحد من أنشط مجتمعات العمل الحر والتقنية في المنطقة يخدم عملاء في الخارج.",
        "ولأن الظروف المحلية دفعت كثيرًا من المهنيين إلى البحث أبعد، يجمع الباحثون عن عمل في بيروت غالبًا بين التقديمات المحلية والوظائف عن بُعد والفرص الخليجية. وتُعدّ القدرة على العربية والإنجليزية والفرنسية نقطة قوة معروفة، ويستجيب المسؤولون جيدًا للسير الموجزة التي تركّز على الإنجازات.",
      ],
      sectors: [
        { name: "البنوك والمالية", note: "البنوك والتدقيق والمحاسبة." },
        { name: "الرعاية الصحية والتعليم", note: "المستشفيات والجامعات والمدارس." },
        { name: "التقنية والعمل الحر", note: "البرمجيات والتصميم والتسويق الرقمي." },
        { name: "المنظمات غير الحكومية والدولية", note: "وظائف الإغاثة والتنمية." },
        { name: "الضيافة والإعلام", note: "الفنادق والمطاعم والوكالات والمحتوى." },
      ],
      tips: [
        "اذكر العربية والإنجليزية والفرنسية معًا بمستويات صادقة.",
        "للوظائف الخليجية أو عن بُعد، حدّد توفرك وأي تصاريح تحملها.",
        "احذر عروض العمل عن بُعد — تحقق من الشركة ولا تدفع للحصول على وظيفة.",
      ],
      faq: [
        {
          q: "هل أستطيع الحصول على وظيفة خليجية من بيروت؟",
          a: "نعم. تستقطب جهات خليجية كثيرة مهنيين لبنانيين غالبًا بعد مقابلات بالفيديو. يعرض GulfJobCopilot وظائف الخليج لتتقدم إلى جانب الوظائف المحلية.",
        },
        {
          q: "ما القطاعات التي توظّف في بيروت؟",
          a: "البنوك والمالية والرعاية الصحية والتعليم والتقنية والعمل الحر والمنظمات غير الحكومية والدولية والضيافة والإعلام.",
        },
      ],
    },
  },
];

export function getPlace(slug: string): Place | undefined {
  return PLACES.find((p) => p.slug === slug);
}

export const COUNTRIES = PLACES.filter((p) => p.kind === "country");
export const CITIES = PLACES.filter((p) => p.kind === "city");

export function citiesOf(countrySlug: string): Place[] {
  return CITIES.filter((c) => c.parent === countrySlug);
}
