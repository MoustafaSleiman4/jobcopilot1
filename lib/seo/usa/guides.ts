import type { Guide } from "../guides";

// Job-search guides for AmericaJobCopilot. Evergreen advice only: no salary
// figures, and legal topics point to the official source instead of quoting it.

const published = "2026-12-24";

export const USA_GUIDES: Guide[] = [
  {
    slug: "how-to-write-a-resume-for-us-jobs",
    published,
    en: {
      title: "How to Write a Resume for US Jobs (With Examples)",
      description: "What US employers expect on a resume: length, layout, what to leave out, how to write bullet points with results, and how to pass applicant tracking systems.",
      intro: "A US resume is short, factual and focused on results. If you learned to write CVs in another country, the biggest changes are what you remove: no photo, no birth date, no marital status, and far fewer duties.",
      sections: [
        { h: "Get the format right", bullets: ["One page for up to about ten years of experience, two pages after that.", "Reverse-chronological order: your latest job first.", "One column, standard headings and a common font, saved as PDF unless the form asks for Word.", "US Letter page size, and dates written as month and year."] },
        { h: "What to put at the top", bullets: ["Name, phone number, professional email, city and state. A street address isn't needed.", "A LinkedIn link, and a portfolio or GitHub if it helps your case.", "Two or three lines that say what you do, how long you've done it and what you're best at."] },
        { h: "What to leave out", p: ["Leave out your photo, age, religion, marital status, ID numbers and nationality. US employers try to avoid collecting personal details that could lead to discrimination claims, and a resume that includes them looks unfamiliar with the market. \"References available on request\" can go too."] },
        { h: "Turn duties into results", bullets: ["Before: \"Responsible for customer accounts.\"", "After: \"Managed 45 customer accounts and raised renewals from 82% to 91% in one year.\"", "Start each line with a verb: led, built, cut, trained, sold.", "No exact number? Use scale: team size, sites, patients per shift, orders per day."] },
        { h: "Pass the applicant tracking system", p: ["Most mid-size and large employers store applications in tracking software that recruiters search by keyword. Use the job title and skills exactly as the posting writes them, wherever they are true for you, and avoid text boxes, tables and graphics that the software may not read."] },
        { h: "Explain foreign experience and degrees", p: ["Add a few words of context for employers or schools an American reader may not know, such as \"largest telecom operator in Jordan\". Translate job titles into common US ones, and convert figures to US dollars."] },
      ],
      takeaway: "Cut personal details, keep it to a page or two, and prove each claim with a result. AmericaJobCopilot's resume builder can restructure an existing CV and check it against a specific job.",
    },
    ar: {
      title: "كيف تكتب سيرة ذاتية لوظائف أمريكا (مع أمثلة)",
      description: "ما يتوقعه أصحاب العمل في أمريكا في السيرة الذاتية: الطول والتنسيق وما يجب حذفه وكيف تكتب نقاطًا تعرض النتائج وكيف تتجاوز أنظمة تتبع المتقدمين.",
      intro: "السيرة الذاتية الأمريكية قصيرة وواقعية وتركّز على النتائج. وإن كنت قد تعلمت كتابة السيرة في بلد آخر فأكبر التغييرات هي ما تحذفه: لا صورة ولا تاريخ ميلاد ولا حالة اجتماعية، ومهام أقل بكثير.",
      sections: [
        { h: "اضبط الشكل", bullets: ["صفحة واحدة حتى نحو عشر سنوات من الخبرة، وصفحتان بعد ذلك.", "ترتيب زمني عكسي يبدأ بآخر وظيفة.", "عمود واحد وعناوين معتادة وخط شائع، بصيغة PDF ما لم يطلب النموذج Word.", "حجم صفحة Letter الأمريكي، وكتابة التواريخ بالشهر والسنة."] },
        { h: "ما الذي تضعه في الأعلى", bullets: ["الاسم ورقم الهاتف وبريد إلكتروني مهني والمدينة والولاية، ولا حاجة إلى عنوان الشارع.", "رابط LinkedIn، ورابط أعمالك أو GitHub إن كان يدعم طلبك.", "سطران أو ثلاثة توضّح ماذا تعمل ومنذ متى وما أفضل ما تجيده."] },
        { h: "ما الذي تحذفه", p: ["احذف الصورة والعمر والديانة والحالة الاجتماعية وأرقام الهوية والجنسية. فأصحاب العمل في أمريكا يتجنبون جمع بيانات شخصية قد تؤدي إلى دعاوى تمييز، والسيرة التي تتضمنها توحي بعدم معرفة السوق. ويمكن حذف عبارة «المراجع متاحة عند الطلب» أيضًا."] },
        { h: "حوّل المهام إلى نتائج", bullets: ["قبل: «مسؤول عن حسابات العملاء».", "بعد: «أدرت 45 حساب عميل ورفعت نسبة التجديد من 82٪ إلى 91٪ خلال سنة».", "ابدأ كل سطر بفعل: قدت، بنيت، خفّضت، درّبت، بعت.", "لا يوجد رقم دقيق؟ اذكر الحجم: عدد الفريق أو المواقع أو المرضى في المناوبة أو الطلبات يوميًا."] },
        { h: "تجاوز نظام تتبع المتقدمين", p: ["تحفظ معظم الشركات المتوسطة والكبيرة الطلبات في برنامج يبحث فيه مسؤولو التوظيف بالكلمات المفتاحية. استخدم المسمى والمهارات كما كُتبت في الإعلان حيثما كانت صحيحة في حالتك، وتجنب مربعات النص والجداول والرسوم التي قد لا يقرؤها البرنامج."] },
        { h: "وضّح الخبرة والشهادات الأجنبية", p: ["أضف كلمات قليلة تعرّف بجهات العمل أو الجامعات التي قد لا يعرفها القارئ الأمريكي، مثل «أكبر مشغّل اتصالات في الأردن». وترجم المسميات إلى مسميات أمريكية شائعة، وحوّل المبالغ إلى الدولار الأمريكي."] },
      ],
      takeaway: "احذف البيانات الشخصية، واكتفِ بصفحة أو صفحتين، وأثبت كل ادعاء بنتيجة. ويمكن لمنشئ السيرة في AmericaJobCopilot إعادة تنظيم سيرتك الحالية ومقارنتها بوظيفة محددة.",
    },
  },
  {
    slug: "how-to-find-a-job-in-the-usa",
    published,
    en: {
      title: "How to Find a Job in the USA: A Step-by-Step Guide",
      description: "A practical plan for finding a job in the United States: picking a location, searching beyond the big boards, using referrals, handling interviews and comparing offers.",
      intro: "The US job market is large and fast, and employers often close a posting within days once they have enough good applicants. A steady weekly routine beats a burst of a hundred applications.",
      sections: [
        { h: "Decide where before you decide what", p: ["Industries cluster in the US: energy in Houston, biotech in Boston, finance in New York and Charlotte, aircraft around Seattle. If you can move, choose two or three metro areas that suit your field. If you can't, set a commute limit and add remote roles."] },
        { h: "Search in four places", bullets: ["Company career pages, where new jobs often appear first.", "Job boards and search tools that combine many sources.", "Your state's American Job Center, a free public service with job listings and coaching.", "USAJOBS for federal government positions."] },
        { h: "Ask for referrals", p: ["Many US companies reward employees who recommend a hire, so asking isn't an imposition. Find someone who does similar work, send a short message with one specific question, and ask about a referral only after a real exchange."] },
        { h: "Know the usual interview steps", bullets: ["A 20 to 30 minute call with a recruiter about your background, pay range and start date.", "One or two interviews with the hiring manager.", "A practical test or a panel for many roles.", "Reference and background checks, normally after an offer."] },
        { h: "Compare the whole offer", bullets: ["Base pay, bonus and overtime rules.", "Health insurance: your monthly share and the deductible.", "Paid time off, retirement contributions and parental leave.", "State income tax and cost of living, which vary widely."] },
        { h: "Prove you can work in the US", p: ["Every employer must check your identity and right to work after hiring you, using Form I-9. If you need visa sponsorship, say so honestly when asked. For anything about visas or work permits, use uscis.gov or a licensed immigration attorney, not advice from a recruiter."] },
      ],
      takeaway: "Choose a few locations, apply early every week, and build referrals alongside applications. AmericaJobCopilot brings openings from company pages and job boards together and tracks each application for you.",
    },
    ar: {
      title: "كيف تجد وظيفة في أمريكا: دليل خطوة بخطوة",
      description: "خطة عملية لإيجاد وظيفة في الولايات المتحدة: اختيار المكان والبحث خارج المواقع الكبرى والاستفادة من التوصيات والتعامل مع المقابلات ومقارنة العروض.",
      intro: "سوق العمل الأمريكي كبير وسريع، وكثيرًا ما تغلق الشركات الإعلان خلال أيام بعد حصولها على عدد كافٍ من المتقدمين الجيدين. والروتين الأسبوعي الثابت أفضل من مئة طلب دفعة واحدة.",
      sections: [
        { h: "حدّد المكان قبل الوظيفة", p: ["تتجمع القطاعات في أمريكا في مناطق محددة: الطاقة في هيوستن والتقنية الحيوية في بوسطن والمال في نيويورك وشارلوت والطائرات حول سياتل. إن كنت تستطيع الانتقال فاختر منطقتين أو ثلاثًا تناسب مجالك، وإلا فحدّد مسافة تنقل قصوى وأضف الوظائف عن بُعد."] },
        { h: "ابحث في أربعة أماكن", bullets: ["صفحات التوظيف لدى الشركات، وفيها تظهر الوظائف الجديدة أولًا غالبًا.", "مواقع التوظيف وأدوات البحث التي تجمع مصادر كثيرة.", "مركز الوظائف الأمريكي (American Job Center) في ولايتك، وهو خدمة عامة مجانية تقدم وظائف وإرشادًا.", "موقع USAJOBS للوظائف الحكومية الفيدرالية."] },
        { h: "اطلب التوصيات", p: ["تكافئ شركات أمريكية كثيرة موظفيها على التوصية بمرشحين، لذا فالطلب ليس إزعاجًا. ابحث عن شخص يؤدي عملًا مشابهًا، وأرسل رسالة قصيرة بسؤال واحد محدد، ولا تطلب التوصية إلا بعد تواصل حقيقي."] },
        { h: "اعرف مراحل المقابلة المعتادة", bullets: ["مكالمة من 20 إلى 30 دقيقة مع مسؤول التوظيف عن خلفيتك ونطاق الراتب وموعد البدء.", "مقابلة أو اثنتان مع المدير المباشر.", "اختبار عملي أو لجنة في كثير من الوظائف.", "التحقق من المراجع والخلفية، عادةً بعد العرض."] },
        { h: "قارن العرض كاملًا", bullets: ["الراتب الأساسي والمكافأة وقواعد العمل الإضافي.", "التأمين الصحي: حصتك الشهرية والمبلغ المقتطع.", "الإجازات المدفوعة ومساهمات التقاعد وإجازة الوالدين.", "ضريبة الدخل في الولاية وتكلفة المعيشة، وهما يختلفان كثيرًا."] },
        { h: "أثبت حقك في العمل في أمريكا", p: ["يجب على كل صاحب عمل التحقق من هويتك وحقك في العمل بعد توظيفك باستخدام النموذج I-9. وإن كنت تحتاج إلى كفالة تأشيرة فقل ذلك بصدق عند السؤال. ولكل ما يخص التأشيرات وتصاريح العمل ارجع إلى uscis.gov أو محامي هجرة مرخّص، لا إلى نصيحة مسؤول توظيف."] },
      ],
      takeaway: "اختر أماكن قليلة، وقدّم مبكرًا كل أسبوع، وابنِ التوصيات إلى جانب الطلبات. ويجمع AmericaJobCopilot الوظائف من صفحات الشركات ومواقع التوظيف ويتابع كل طلب نيابةً عنك.",
    },
  },
  {
    slug: "how-to-spot-job-scams-in-the-usa",
    published,
    en: {
      title: "How to Spot Job Scams in the USA",
      description: "Warning signs of fake job offers in the United States, including fake checks, reshipping, text-message recruiters and identity theft, and what to do if you have been targeted.",
      intro: "Fake recruiters copy real company names, logos and even interview questions. What gives them away is nearly always the same: speed, secrecy, and money or personal data moving in the wrong direction.",
      sections: [
        { h: "The most common scams", bullets: ["Fake check: you deposit a check for \"equipment\", send part of it on, and the check later bounces.", "Reshipping: you receive parcels at home and forward them. They are often bought with stolen cards.", "Task work: you're paid small amounts to like or rate things, then asked to deposit money to unlock more.", "Fake onboarding: you're asked for your Social Security number and bank login before any real interview."] },
        { h: "Red flags", bullets: ["An offer after a chat-only interview, or with no interview.", "Email from a free account or a domain that is slightly wrong.", "Pay that is far above similar jobs for little experience.", "Pressure to reply today or to keep it quiet.", "Any request to pay for training, equipment, visas or background checks."] },
        { h: "Check before you reply", bullets: ["Find the job on the company's own careers page.", "Call the main number on the official website and ask for the recruiter.", "Search the company name with the word \"scam\"."] },
        { h: "Protect your information", p: ["Employers do need your Social Security number and bank details for payroll, but only after you've accepted a written offer, and through a secure system. Never put them on a resume or application form, and never share a login or a one-time code."] },
        { h: "If it has already happened", bullets: ["Stop contact, and tell your bank straight away if money or account details were involved.", "Report it at reportfraud.ftc.gov.", "If you shared your Social Security number, follow the steps at identitytheft.gov.", "Tell the job site where you saw the posting so it can be removed."] },
      ],
      takeaway: "Real employers pay you, not the other way round. Confirm the job on the company's own site before sharing anything personal, and report suspicious listings.",
    },
    ar: {
      title: "كيف تكتشف الاحتيال الوظيفي في أمريكا",
      description: "علامات العروض الوهمية في الولايات المتحدة، ومنها الشيكات المزيفة وإعادة شحن الطرود ومسؤولو التوظيف عبر الرسائل وسرقة الهوية، وما الذي تفعله إن استُهدفت.",
      intro: "ينسخ المحتالون أسماء شركات حقيقية وشعاراتها وحتى أسئلة مقابلاتها. لكن ما يكشفهم واحد تقريبًا دائمًا: الاستعجال والسرية وتحرك المال أو البيانات الشخصية في الاتجاه الخطأ.",
      sections: [
        { h: "أكثر الحيل شيوعًا", bullets: ["الشيك المزيف: تودع شيكًا لشراء «معدات» وترسل جزءًا منه، ثم يرتد الشيك لاحقًا.", "إعادة الشحن: تستلم طرودًا في منزلك وتعيد إرسالها، وغالبًا ما تكون مشتراة ببطاقات مسروقة.", "المهام: تتلقى مبالغ صغيرة مقابل الإعجاب أو التقييم، ثم يُطلب منك إيداع مال لفتح مهام أكثر.", "التوظيف الوهمي: يُطلب رقم الضمان الاجتماعي وبيانات دخول حسابك المصرفي قبل أي مقابلة حقيقية."] },
        { h: "علامات الخطر", bullets: ["عرض بعد مقابلة بالمحادثة فقط أو من دون مقابلة.", "بريد من حساب مجاني أو من نطاق فيه خطأ بسيط.", "أجر أعلى بكثير من الوظائف المشابهة مقابل خبرة قليلة.", "الضغط للرد اليوم أو لإبقاء الأمر سرًا.", "أي طلب لدفع مال مقابل تدريب أو معدات أو تأشيرة أو فحص خلفية."] },
        { h: "تحقق قبل أن ترد", bullets: ["ابحث عن الوظيفة في صفحة التوظيف الخاصة بالشركة.", "اتصل بالرقم الرئيسي في الموقع الرسمي واسأل عن مسؤول التوظيف.", "ابحث عن اسم الشركة مع كلمة «scam»."] },
        { h: "احمِ بياناتك", p: ["يحتاج صاحب العمل فعلًا إلى رقم الضمان الاجتماعي وبيانات حسابك المصرفي لصرف الراتب، لكن بعد قبولك عرضًا مكتوبًا فقط وعبر نظام آمن. لا تضعها أبدًا في السيرة أو نموذج التقديم، ولا تشارك كلمة مرور أو رمز تحقق."] },
        { h: "إن حدث ذلك بالفعل", bullets: ["أوقف التواصل، وأبلغ مصرفك فورًا إن شمل الأمر مالًا أو بيانات حساب.", "بلّغ عبر reportfraud.ftc.gov.", "إن شاركت رقم الضمان الاجتماعي فاتبع الخطوات في identitytheft.gov.", "أبلغ موقع التوظيف الذي رأيت فيه الإعلان ليزيله."] },
      ],
      takeaway: "صاحب العمل الحقيقي هو من يدفع لك وليس العكس. تأكد من الوظيفة في موقع الشركة قبل مشاركة أي بيانات شخصية، وبلّغ عن الإعلانات المشبوهة.",
    },
  },
  {
    slug: "how-to-write-a-cover-letter-for-us-jobs",
    published,
    en: {
      title: "How to Write a Cover Letter for US Jobs",
      description: "When a cover letter is worth writing in the United States, a simple four-paragraph structure, an example opening and the mistakes that get letters ignored.",
      intro: "Many US applications make the cover letter optional. Write one when it can explain something your resume can't: a career change, a move to a new state, a gap, or a real reason you want this company.",
      sections: [
        { h: "Use a simple structure", bullets: ["Opening: the job title and your strongest relevant result.", "Evidence: one or two examples that match the main requirement.", "Fit: why this company or team, in a sentence you couldn't send to anyone else.", "Close: your availability and a thank you."] },
        { h: "An opening that works", p: ["\"I'm applying for the Warehouse Supervisor role in Allentown. At my current site I lead a night shift of 28 people, and we cut picking errors by a third last year.\" It names the job, the place, the scale and a result in two sentences."] },
        { h: "Get the tone right", p: ["US business writing is friendly and direct. \"Dear Hiring Manager\" is fine if you can't find a name; \"Dear Sir or Madam\" sounds dated. Contractions are acceptable. Avoid flattery and long introductions about yourself."] },
        { h: "Keep it short", p: ["Aim for 200 to 300 words, on one page, in the same font as your resume. If the form has only a text box, paste plain text without formatting."] },
        { h: "Mistakes that get letters ignored", bullets: ["Repeating the resume line by line.", "The wrong company name left over from the last application.", "Apologising for experience you don't have.", "Asking about pay or leave in the first letter."] },
      ],
      takeaway: "One result, one honest reason and fewer than 300 words. AmericaJobCopilot can draft a letter from your resume and the job title; add the detail only you know before you send it.",
    },
    ar: {
      title: "كيف تكتب رسالة تقديم لوظائف أمريكا",
      description: "متى تستحق رسالة التقديم الكتابة في الولايات المتحدة، وبنية بسيطة من أربع فقرات، ومثال على الافتتاحية، والأخطاء التي تجعل الرسائل تُهمل.",
      intro: "تجعل طلبات أمريكية كثيرة رسالة التقديم اختيارية. اكتبها عندما توضّح ما لا تستطيع السيرة توضيحه: تغيير المسار أو الانتقال إلى ولاية جديدة أو فترة انقطاع أو سببًا حقيقيًا لرغبتك في هذه الشركة.",
      sections: [
        { h: "استخدم بنية بسيطة", bullets: ["الافتتاحية: المسمى الوظيفي وأقوى نتيجة ذات صلة.", "الدليل: مثال أو مثالان يطابقان المتطلب الرئيسي.", "الملاءمة: لماذا هذه الشركة أو الفريق، في جملة لا يمكنك إرسالها إلى غيرها.", "الختام: توفرك وكلمة شكر."] },
        { h: "افتتاحية ناجحة", p: ["«أتقدم لوظيفة مشرف مستودع في ألينتاون. في موقعي الحالي أقود مناوبة ليلية من 28 شخصًا، وقد خفّضنا أخطاء التجهيز بمقدار الثلث العام الماضي». تذكر هذه الافتتاحية الوظيفة والمكان والحجم والنتيجة في جملتين."] },
        { h: "اضبط النبرة", p: ["الكتابة المهنية الأمريكية ودودة ومباشرة. وعبارة «Dear Hiring Manager» مناسبة إن لم تجد اسمًا، أما «Dear Sir or Madam» فتبدو قديمة. تجنب المديح والمقدمات الطويلة عن نفسك."] },
        { h: "اجعلها قصيرة", p: ["استهدف 200 إلى 300 كلمة في صفحة واحدة وبخط السيرة نفسه. وإن كان النموذج يحتوي على مربع نص فقط فالصق نصًا عاديًا من دون تنسيق."] },
        { h: "أخطاء تجعل الرسالة تُهمل", bullets: ["تكرار السيرة سطرًا بسطر.", "بقاء اسم شركة أخرى من طلب سابق.", "الاعتذار عن خبرة لا تملكها.", "السؤال عن الراتب أو الإجازات في الرسالة الأولى."] },
      ],
      takeaway: "نتيجة واحدة وسبب صادق وأقل من 300 كلمة. يمكن لـ AmericaJobCopilot صياغة رسالة من سيرتك والمسمى الوظيفي، فأضف التفاصيل التي لا يعرفها سواك قبل إرسالها.",
    },
  },
  {
    slug: "how-to-find-remote-jobs-in-the-usa",
    published,
    en: {
      title: "Remote Jobs in the USA: How to Find Real Ones and Get Hired",
      description: "Where to look for genuine remote jobs in the United States, how to read \"remote\" in a job posting, how to stand out among many applicants, and which offers to walk away from.",
      intro: "Remote jobs draw applicants from every state, so good ones fill quickly and fake ones are common. Knowing what \"remote\" means in a posting, and applying only where you truly qualify, saves most of the wasted effort.",
      sections: [
        { h: "Check what \"remote\" means", bullets: ["Fully remote: no office days, but often limited to certain states.", "Remote with travel: you work at home and meet the team a few times a year.", "Hybrid: set days in an office, so you must live nearby.", "Temporarily remote: the company may call people back. Ask directly."] },
        { h: "Why your state matters", p: ["Employers register and pay tax in each state where they have staff, so many list the states they can hire in. Read that line before anything else. If you plan to move, tell the employer first, because it can change your tax and even whether they can keep you."] },
        { h: "Fields that hire remotely most", bullets: ["Software, data and IT support.", "Customer service, often with fixed shifts.", "Sales and account management.", "Accounting, billing and insurance claims.", "Marketing, writing and design.", "Telehealth, medical coding and care coordination, where a state licence may be needed."] },
        { h: "Show that you can work alone", p: ["Hiring managers worry about communication, not location. Name the tools you use, describe a project you ran without daily supervision, and mention the hours and time zones you have covered. A quiet workspace and reliable internet are worth one line for phone-based jobs."] },
        { h: "Prepare for the video interview", bullets: ["Test your camera, sound and link the day before.", "Put the light in front of you and keep the background plain.", "Keep the posting, your resume and three examples beside the screen.", "Ask how the team communicates, how success is measured and what equipment is provided."] },
        { h: "Recognise fake remote offers", bullets: ["Hired by chat only, without a real conversation.", "A cheque to buy equipment, with money to send back.", "Payment asked for training, software or a background check.", "An email address that doesn't match the company's website."], p: ["If you are unsure, find the job on the company's own careers page and apply there."] },
      ],
      takeaway: "Read the state list, tailor each application, and never pay to be hired. On AmericaJobCopilot you can filter openings by remote, hybrid or onsite and track every application in one place.",
    },
    ar: {
      title: "وظائف عن بُعد في أمريكا: كيف تجد الحقيقي منها وتُقبل فيه",
      description: "أين تبحث عن وظائف حقيقية عن بُعد في الولايات المتحدة، وماذا تعني كلمة «عن بُعد» في الإعلان، وكيف تبرز بين المتقدمين الكثيرين، وأي العروض ترفض.",
      intro: "تجذب الوظائف عن بُعد متقدمين من كل الولايات، لذلك تُشغل الجيدة منها بسرعة وتكثر الوهمية. ومعرفة معنى «عن بُعد» في الإعلان والتقديم حيث تنطبق عليك الشروط فعلًا يوفّران معظم الجهد الضائع.",
      sections: [
        { h: "تحقق من معنى «عن بُعد»", bullets: ["عن بُعد بالكامل: لا أيام في المكتب، لكنها تقتصر كثيرًا على ولايات معينة.", "عن بُعد مع سفر: تعمل من المنزل وتلتقي الفريق مرات قليلة في السنة.", "هجين: أيام محددة في المكتب، فيجب أن تسكن قريبًا.", "عن بُعد مؤقتًا: قد تطلب الشركة العودة إلى المكتب، فاسأل مباشرة."] },
        { h: "لماذا تهم ولايتك", p: ["يسجّل أصحاب العمل ويدفعون الضرائب في كل ولاية لديهم فيها موظفون، لذلك يذكر كثير منهم الولايات التي يمكنهم التوظيف فيها. اقرأ هذا السطر قبل أي شيء آخر. وإن كنت تنوي الانتقال فأخبر صاحب العمل أولًا، فقد يغيّر ذلك ضريبتك بل وإمكانية استمرارك معه."] },
        { h: "المجالات الأكثر توظيفًا عن بُعد", bullets: ["البرمجيات والبيانات والدعم التقني.", "خدمة العملاء، وغالبًا بمناوبات ثابتة.", "المبيعات وإدارة الحسابات.", "المحاسبة والفوترة ومطالبات التأمين.", "التسويق والكتابة والتصميم.", "الرعاية الصحية عن بُعد والترميز الطبي وتنسيق الرعاية، وقد تتطلب ترخيصًا من الولاية."] },
        { h: "أثبت أنك تستطيع العمل باستقلالية", p: ["ما يقلق مديري التوظيف هو التواصل لا المكان. اذكر الأدوات التي تستخدمها، وصف مشروعًا أدرته دون إشراف يومي، واذكر الساعات والمناطق الزمنية التي غطيتها. وفي الوظائف الهاتفية يستحق المكان الهادئ والإنترنت المستقر سطرًا واحدًا."] },
        { h: "استعد لمقابلة الفيديو", bullets: ["اختبر الكاميرا والصوت والرابط قبل يوم.", "ضع الإضاءة أمامك واجعل الخلفية بسيطة.", "ضع الإعلان وسيرتك وثلاثة أمثلة بجانب الشاشة.", "اسأل كيف يتواصل الفريق وكيف يُقاس النجاح وما المعدات التي توفّرها الشركة."] },
        { h: "تعرّف على العروض الوهمية", bullets: ["توظيف عبر المحادثة النصية فقط دون حديث حقيقي.", "شيك لشراء معدات مع طلب إعادة جزء من المبلغ.", "طلب دفع مقابل التدريب أو البرامج أو فحص الخلفية.", "بريد إلكتروني لا يطابق موقع الشركة."], p: ["إن ساورك الشك فابحث عن الوظيفة في صفحة التوظيف الرسمية للشركة وقدّم من هناك."] },
      ],
      takeaway: "اقرأ قائمة الولايات، وخصّص كل طلب، ولا تدفع أبدًا مقابل التوظيف. ويمكنك في AmericaJobCopilot تصفية الوظائف حسب عن بُعد أو هجين أو حضوري ومتابعة كل طلباتك في مكان واحد.",
    },
  },
];
