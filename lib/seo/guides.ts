// Bilingual job-search guides (app/[locale]/guides/[slug]). Evergreen, practical
// advice only — no salary numbers, visa rules or legal claims, because those
// change; where they matter the guides point readers to official sources.

export type GuideSection = { h: string; p?: string[]; bullets?: string[] };

export type GuideCopy = {
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  takeaway: string;
};

export type Guide = {
  slug: string;
  published: string; // ISO date the guide first went live
  en: GuideCopy;
  ar: GuideCopy;
};

export const GUIDES: Guide[] = [
  {
    slug: "how-to-write-a-cv-for-gulf-jobs",
    published: "2026-12-19",
    en: {
      title: "How to Write a CV for Gulf Jobs (UAE, Saudi Arabia, Qatar & More)",
      description:
        "A practical guide to writing a CV that works for employers in the Gulf: what to include, what to leave out, how long it should be, and how to pass applicant-tracking systems.",
      intro:
        "Gulf recruiters read a lot of CVs quickly, and many applications come from outside the country. A clear, honest, well-structured CV is the single biggest thing you control. Here is what typically works across the UAE, Saudi Arabia, Qatar, Kuwait, Bahrain and Oman.",
      sections: [
        {
          h: "Keep it to one or two pages",
          p: ["Recruiters scan before they read. Lead with your most recent role, then work backwards. Use one clean column, standard headings and a readable font so both people and applicant-tracking systems (ATS) can parse it."],
        },
        {
          h: "What to put at the top",
          bullets: [
            "Full name, phone number with country code, and a professional email address.",
            "Current country and city, nationality, and visa or work-authorisation status — Gulf recruiters often ask for these first.",
            "Your notice period or earliest start date.",
            "A two-to-three-line professional summary tailored to the job.",
          ],
        },
        {
          h: "Write achievements, not duties",
          p: ["Replace “responsible for sales” with a result: “grew regional sales by 18% in 12 months across three markets”. Numbers, scale and outcomes — budget, team size, customers, revenue, time saved — make a CV believable."],
        },
        {
          h: "Show languages, licences and certifications",
          p: ["List Arabic and English levels honestly. Add professional licences and certifications (for example PMP, ACCA, CFA, engineering or healthcare registrations) and keep attested degree documents ready — many employers ask for them later in the process."],
        },
        {
          h: "Photo, age and personal details",
          p: ["A photo is not required for most professional roles, and you do not need to list marital status or religion. Add only what is relevant to the job; some regional CV templates include more, but a focused CV usually performs better with international employers."],
        },
        {
          h: "Tailor every application",
          p: ["Mirror the job description's key skills and terms where they are true for you. ATS software and recruiters both match on keywords, so a generic CV often gets filtered out before a person reads it."],
        },
      ],
      takeaway:
        "Keep it short, factual and tailored, lead with results, and state your availability and location clearly. GulfJobCopilot's resume builder and AI enhancer can help you restructure an existing CV for this format.",
    },
    ar: {
      title: "كيف تكتب سيرة ذاتية لوظائف الخليج (الإمارات والسعودية وقطر وغيرها)",
      description:
        "دليل عملي لكتابة سيرة ذاتية تناسب جهات التوظيف في الخليج: ماذا تضمّن وماذا تتجنب وما الطول المناسب وكيف تجتاز أنظمة تتبع المتقدمين.",
      intro:
        "يقرأ المسؤولون عن التوظيف في الخليج عددًا كبيرًا من السير الذاتية بسرعة، ويأتي كثير من الطلبات من خارج الدولة. والسيرة الواضحة الصادقة حسنة التنظيم هي أكبر ما تتحكم به. وهذا ما ينجح عادةً في الإمارات والسعودية وقطر والكويت والبحرين وعُمان.",
      sections: [
        {
          h: "اجعلها صفحة أو صفحتين",
          p: ["يتصفح المسؤولون قبل أن يقرؤوا. ابدأ بآخر وظيفة لك ثم تراجع زمنيًا. استخدم عمودًا واحدًا نظيفًا وعناوين معتادة وخطًا مقروءًا ليستطيع القارئ البشري وأنظمة تتبع المتقدمين (ATS) تحليلها."],
        },
        {
          h: "ما الذي تضعه في الأعلى",
          bullets: [
            "الاسم الكامل ورقم الهاتف مع رمز الدولة وبريد إلكتروني مهني.",
            "بلد الإقامة الحالي ومدينتك والجنسية وحالة التأشيرة أو تصريح العمل — فكثيرًا ما يسأل عنها المسؤولون في الخليج أولًا.",
            "فترة الإشعار أو أقرب موعد للمباشرة.",
            "ملخص مهني من سطرين إلى ثلاثة مخصص للوظيفة.",
          ],
        },
        {
          h: "اكتب الإنجازات لا المهام",
          p: ["استبدل «مسؤول عن المبيعات» بنتيجة: «رفعت المبيعات الإقليمية 18٪ خلال 12 شهرًا في ثلاثة أسواق». فالأرقام والحجم والنتائج — الميزانية وحجم الفريق والعملاء والإيرادات والوقت الموفَّر — هي ما يجعل السيرة موثوقة."],
        },
        {
          h: "اذكر اللغات والرخص والشهادات",
          p: ["اذكر مستوى العربية والإنجليزية بصدق. وأضف الرخص والشهادات المهنية (مثل PMP وACCA وCFA وتسجيلات الهندسة أو الرعاية الصحية) وجهّز الشهادات الجامعية الموثقة؛ فكثير من الجهات تطلبها لاحقًا."],
        },
        {
          h: "الصورة والعمر والبيانات الشخصية",
          p: ["لا تُشترط الصورة في معظم الوظائف المهنية، ولا حاجة لذكر الحالة الاجتماعية أو الديانة. أضف ما يخص الوظيفة فقط؛ فبعض النماذج الإقليمية تتضمن أكثر من ذلك، لكن السيرة المركّزة غالبًا أفضل أداءً لدى الجهات الدولية."],
        },
        {
          h: "خصّص كل طلب",
          p: ["عكس مهارات الوصف الوظيفي ومصطلحاته الأساسية حيثما كانت صحيحة في حالتك. فأنظمة ATS والمسؤولون كلاهما يطابقون الكلمات المفتاحية، لذلك غالبًا ما تُستبعد السيرة العامة قبل أن يقرأها إنسان."],
        },
      ],
      takeaway:
        "اجعلها قصيرة وواقعية ومخصصة، وابدأ بالنتائج، ووضّح توفرك وموقعك. ويمكن لمنشئ السيرة الذاتية ومحسّن الذكاء الاصطناعي في GulfJobCopilot مساعدتك على إعادة تنظيم سيرتك بهذه الصيغة.",
    },
  },
  {
    slug: "ats-friendly-resume-guide",
    published: "2026-12-19",
    en: {
      title: "ATS-Friendly Resume Guide: How to Get Past Applicant-Tracking Systems",
      description:
        "Learn how applicant-tracking systems read resumes, which formats and keywords work, and the common mistakes that get good candidates filtered out.",
      intro:
        "Many mid-size and large employers in the Gulf receive hundreds of applications per role and use applicant-tracking systems (ATS) to organise them. An ATS cannot judge you, but it can fail to read your CV. Here is how to avoid that.",
      sections: [
        {
          h: "Use a simple, single-column layout",
          p: ["Avoid tables for your main content, text boxes, multi-column designs, icons for contact details and information placed in headers or footers. Some systems skip them, so your phone number or job titles may never be read."],
        },
        {
          h: "Use standard section headings",
          p: ["Headings such as “Work Experience”, “Education”, “Skills” and “Certifications” are recognised by almost every system. Creative headings may confuse the parser."],
        },
        {
          h: "Match the job description's keywords",
          bullets: [
            "Read the posting and note the skills, tools and qualifications it repeats.",
            "Use the same wording in your summary, skills and experience — where it is genuinely true.",
            "Spell out acronyms once (for example “Search Engine Optimisation (SEO)”).",
          ],
        },
        {
          h: "Choose a safe file type",
          p: ["A text-based PDF or a .docx file is safest. Scanned images of a CV cannot be read at all. If the posting specifies a format, follow it."],
        },
        {
          h: "Be careful with dates and titles",
          p: ["Use consistent date formats (for example “Mar 2022 – Present”) and your real job titles. If an internal title is unusual, add the common equivalent in brackets."],
        },
        {
          h: "Do not keyword-stuff",
          p: ["Hidden white text and repeated keyword lists can get an application flagged and do not help once a person reads it. Make the CV readable first, relevant second."],
        },
      ],
      takeaway:
        "A clear structure and honest keywords beat clever design. GulfJobCopilot's AI enhancer rewrites your CV for ATS-friendly structure and highlights keywords from the job you are targeting.",
    },
    ar: {
      title: "دليل السيرة الذاتية المتوافقة مع ATS: كيف تجتاز أنظمة تتبع المتقدمين",
      description:
        "تعرّف على كيفية قراءة أنظمة تتبع المتقدمين للسير الذاتية، وأي الصيغ والكلمات المفتاحية تنجح، والأخطاء الشائعة التي تُقصي مرشحين جيدين.",
      intro:
        "تتلقى شركات كثيرة متوسطة وكبيرة في الخليج مئات الطلبات للوظيفة الواحدة وتستخدم أنظمة تتبع المتقدمين (ATS) لتنظيمها. والنظام لا يحكم عليك، لكنه قد يعجز عن قراءة سيرتك. وإليك كيف تتجنب ذلك.",
      sections: [
        {
          h: "استخدم تصميمًا بسيطًا بعمود واحد",
          p: ["تجنب الجداول للمحتوى الرئيسي ومربعات النص والتصاميم متعددة الأعمدة والأيقونات لبيانات التواصل والمعلومات الموضوعة في الترويسة أو التذييل. فبعض الأنظمة تتجاوزها، وقد لا يُقرأ رقم هاتفك أو مسمياتك الوظيفية."],
        },
        {
          h: "استخدم عناوين الأقسام المعتادة",
          p: ["عناوين مثل «الخبرة العملية» و«التعليم» و«المهارات» و«الشهادات» تتعرف عليها تقريبًا كل الأنظمة. أما العناوين الإبداعية فقد تربك المحلل."],
        },
        {
          h: "طابق الكلمات المفتاحية في الوصف الوظيفي",
          bullets: [
            "اقرأ الإعلان ودوّن المهارات والأدوات والمؤهلات التي يكررها.",
            "استخدم الصياغة نفسها في الملخص والمهارات والخبرة — حيثما كان ذلك صحيحًا فعلًا.",
            "اكتب الاختصارات كاملة مرة واحدة (مثل «تحسين محركات البحث (SEO)»).",
          ],
        },
        {
          h: "اختر نوع ملف آمنًا",
          p: ["ملف PDF نصي أو ملف docx هو الأسلم. أما الصور الممسوحة للسيرة فلا يمكن قراءتها إطلاقًا. وإن حدّد الإعلان صيغة فالتزم بها."],
        },
        {
          h: "انتبه للتواريخ والمسميات",
          p: ["استخدم صيغة تواريخ ثابتة (مثل «مارس 2022 – الحالي») ومسمياتك الوظيفية الحقيقية. وإن كان المسمى الداخلي غير معتاد فأضف المقابل الشائع بين قوسين."],
        },
        {
          h: "لا تحشُ الكلمات المفتاحية",
          p: ["النص الأبيض المخفي وقوائم الكلمات المكررة قد تجعل الطلب يُعلَّم ولا تفيد حين يقرؤه إنسان. اجعل السيرة مقروءة أولًا ثم ذات صلة."],
        },
      ],
      takeaway:
        "البنية الواضحة والكلمات المفتاحية الصادقة تتفوق على التصميم الذكي. ويعيد محسّن الذكاء الاصطناعي في GulfJobCopilot كتابة سيرتك ببنية متوافقة مع ATS ويبرز الكلمات المفتاحية من الوظيفة التي تستهدفها.",
    },
  },
  {
    slug: "cover-letter-for-gulf-jobs",
    published: "2026-12-19",
    en: {
      title: "How to Write a Cover Letter for Gulf Jobs",
      description:
        "A short, practical structure for cover letters that Gulf employers actually read, with tips on tone, length and what to say about relocation and availability.",
      intro:
        "A good cover letter answers one question quickly: why you, for this role, now? It does not repeat your CV. In a market where recruiters skim, a focused letter of about 200 to 300 words can set you apart.",
      sections: [
        {
          h: "A simple four-paragraph structure",
          bullets: [
            "Opening: the role you are applying for and one sentence on why you are a strong fit.",
            "Evidence: two or three achievements that match the job's main requirements, with numbers.",
            "Why this employer: one specific reason you want to work there, such as a project, product or market.",
            "Close: your availability, location and a polite call to action.",
          ],
        },
        {
          h: "Say what recruiters need to know",
          p: ["If you are outside the country, say when you can start and whether you are ready to relocate. If you are already in the Gulf, mention your visa status and notice period. These answers remove doubt early."],
        },
        {
          h: "Address a person when you can",
          p: ["“Dear Ms. Al-Farsi” is better than “To whom it may concern” if the posting or the company website names the hiring manager. If not, “Dear Hiring Team” is fine."],
        },
        {
          h: "Keep the tone professional and warm",
          p: ["Be confident but not boastful. Avoid clichés and long personal stories. Use clear sentences, and check spelling of company and people's names carefully."],
        },
        {
          h: "Tailor it every time",
          p: ["Reuse the structure, not the text. Change the evidence paragraph for each role so it addresses that job description directly."],
        },
      ],
      takeaway:
        "Short, specific and tailored wins. GulfJobCopilot's cover-letter generator drafts a letter matched to the job, the company and your resume that you can edit before sending.",
    },
    ar: {
      title: "كيف تكتب رسالة تقديم لوظائف الخليج",
      description:
        "هيكل عملي قصير لرسائل التقديم التي يقرؤها أصحاب العمل في الخليج فعلًا، مع نصائح حول النبرة والطول وما تقوله عن الانتقال والتوفر.",
      intro:
        "تجيب رسالة التقديم الجيدة بسرعة عن سؤال واحد: لماذا أنت لهذه الوظيفة الآن؟ وهي لا تكرر سيرتك الذاتية. وفي سوق يتصفح فيه المسؤولون سريعًا، يمكن لرسالة مركّزة من نحو 200 إلى 300 كلمة أن تميّزك.",
      sections: [
        {
          h: "هيكل بسيط من أربع فقرات",
          bullets: [
            "الافتتاح: الوظيفة التي تتقدم لها وجملة واحدة عن سبب ملاءمتك القوية.",
            "الدليل: إنجازان أو ثلاثة تطابق أهم متطلبات الوظيفة مع أرقام.",
            "لماذا هذه الجهة: سبب محدد واحد يجعلك ترغب في العمل لديها، مثل مشروع أو منتج أو سوق.",
            "الخاتمة: توفرك وموقعك ودعوة مهذبة للتواصل.",
          ],
        },
        {
          h: "قل ما يحتاج المسؤولون إلى معرفته",
          p: ["إن كنت خارج الدولة فاذكر متى تستطيع المباشرة وهل أنت مستعد للانتقال. وإن كنت في الخليج فاذكر حالة التأشيرة وفترة الإشعار. فهذه الإجابات تزيل الشك مبكرًا."],
        },
        {
          h: "خاطب شخصًا إن أمكن",
          p: ["«السيدة الفارسي المحترمة» أفضل من «إلى من يهمه الأمر» إذا ذكر الإعلان أو موقع الشركة اسم مسؤول التوظيف. وإلا فـ«فريق التوظيف المحترم» مناسب."],
        },
        {
          h: "اجعل النبرة مهنية ودافئة",
          p: ["كن واثقًا دون مبالغة. وتجنب العبارات المبتذلة والقصص الشخصية الطويلة. استخدم جملًا واضحة وراجع كتابة أسماء الشركات والأشخاص بعناية."],
        },
        {
          h: "خصّصها في كل مرة",
          p: ["أعد استخدام الهيكل لا النص. غيّر فقرة الدليل لكل وظيفة لتخاطب وصفها الوظيفي مباشرة."],
        },
      ],
      takeaway:
        "الرسالة القصيرة المحددة المخصصة هي الرابحة. ويكتب مولّد رسائل التقديم في GulfJobCopilot مسودة تناسب الوظيفة والشركة وسيرتك الذاتية لتعدّلها قبل الإرسال.",
    },
  },
  {
    slug: "how-to-spot-fake-job-offers",
    published: "2026-12-19",
    en: {
      title: "How to Spot Fake Job Offers and Recruitment Scams in the Gulf",
      description:
        "Learn the warning signs of fake job offers, what genuine employers never ask for, and how to verify a company before you share documents or money.",
      intro:
        "Job-offer scams target people who are eager to work abroad. They often look professional, so knowing the pattern matters more than trusting a logo. These warning signs apply across the Gulf and beyond.",
      sections: [
        {
          h: "Red flags",
          bullets: [
            "You are asked to pay a fee — for a visa, medical, “registration”, training or to “secure” the job. A genuine employer pays recruitment and visa costs.",
            "The offer arrives before any interview, or after a chat-only “interview” on a messaging app.",
            "The email comes from a free address (such as Gmail or Hotmail) while claiming to be a large company, or the domain is slightly misspelled.",
            "The salary and benefits are far above what the role normally pays, or the message is full of urgency.",
            "You are asked for sensitive documents, bank details or passport copies at the very first step.",
          ],
        },
        {
          h: "How to verify a company",
          bullets: [
            "Search for the company's official website and find the same job on its careers page.",
            "Call the company's published number — not the one in the message — to confirm the recruiter and the role.",
            "Check the recruiter's profile on a professional network and look for consistent history.",
            "For visas and work permits, use the official government portals of the country, never a third party that promises “guaranteed” visas.",
          ],
        },
        {
          h: "What genuine employers do",
          p: ["They interview you (often by video), explain the role clearly, provide a written offer or contract on company letterhead, and sponsor the work permit themselves. They do not ask you to pay to be hired."],
        },
        {
          h: "If you think you have been scammed",
          p: ["Stop all contact, keep the messages and receipts, and report it to the platform where you saw the job and to the relevant authority in your country or the country of the supposed employer. If you sent money, tell your bank immediately."],
        },
      ],
      takeaway:
        "When in doubt, verify through official channels and never pay to be hired. GulfJobCopilot gathers openings from job boards and company career pages, so you can check the employer's own posting before you apply.",
    },
    ar: {
      title: "كيف تكتشف عروض العمل الوهمية والاحتيال في التوظيف بالخليج",
      description:
        "تعرّف على علامات التحذير في عروض العمل الوهمية وما لا يطلبه أصحاب العمل الحقيقيون وكيف تتحقق من الشركة قبل مشاركة المستندات أو المال.",
      intro:
        "يستهدف الاحتيال في عروض العمل من يتطلعون إلى العمل في الخارج. وغالبًا ما يبدو احترافيًا، لذلك فمعرفة النمط أهم من الوثوق بالشعار. وتنطبق علامات التحذير هذه في الخليج وغيره.",
      sections: [
        {
          h: "علامات التحذير",
          bullets: [
            "يُطلب منك دفع رسوم — لتأشيرة أو فحص طبي أو «تسجيل» أو تدريب أو «لتأمين» الوظيفة. فصاحب العمل الحقيقي يتحمل تكاليف الاستقدام والتأشيرة.",
            "يصلك العرض قبل أي مقابلة، أو بعد «مقابلة» نصية فقط عبر تطبيق مراسلة.",
            "يأتي البريد من عنوان مجاني (مثل Gmail أو Hotmail) بينما تدّعي الجهة أنها شركة كبرى، أو يكون النطاق مكتوبًا بخطأ طفيف.",
            "الراتب والمزايا أعلى بكثير مما تدفعه الوظيفة عادة، أو الرسالة مليئة بالاستعجال.",
            "يُطلب منك مستندات حساسة أو بيانات بنكية أو صور جواز السفر في أول خطوة.",
          ],
        },
        {
          h: "كيف تتحقق من الشركة",
          bullets: [
            "ابحث عن الموقع الرسمي للشركة وابحث عن الوظيفة نفسها في صفحة الوظائف لديها.",
            "اتصل برقم الشركة المنشور — لا الرقم الوارد في الرسالة — لتأكيد المسؤول والوظيفة.",
            "راجع ملف المسؤول في شبكة مهنية وابحث عن تاريخ متسق.",
            "للتأشيرات وتصاريح العمل استخدم البوابات الحكومية الرسمية للدولة، ولا تلجأ إلى طرف ثالث يعد بتأشيرات «مضمونة».",
          ],
        },
        {
          h: "ماذا يفعل أصحاب العمل الحقيقيون",
          p: ["يجرون معك مقابلة (غالبًا بالفيديو) ويشرحون الوظيفة بوضوح ويقدمون عرضًا أو عقدًا مكتوبًا على ورق الشركة ويتكفلون بتصريح العمل بأنفسهم. ولا يطلبون منك دفع مال لتُوظَّف."],
        },
        {
          h: "إن ظننت أنك تعرضت للاحتيال",
          p: ["أوقف كل تواصل واحتفظ بالرسائل والإيصالات وأبلغ المنصة التي رأيت فيها الوظيفة والجهة المختصة في بلدك أو في بلد الجهة المدّعاة. وإن كنت أرسلت مالًا فأبلغ مصرفك فورًا."],
        },
      ],
      takeaway:
        "عند الشك، تحقق عبر القنوات الرسمية ولا تدفع أبدًا لتُوظَّف. ويجمع GulfJobCopilot الوظائف من مواقع التوظيف وصفحات الشركات، لتتمكن من مراجعة إعلان الجهة نفسها قبل التقديم.",
    },
  },
  {
    slug: "job-interview-tips-for-gulf-employers",
    published: "2026-12-19",
    en: {
      title: "Job Interview Tips for Gulf Employers: Before, During and After",
      description:
        "Practical interview preparation for jobs in the UAE, Saudi Arabia, Qatar and the wider Gulf: research, dress, video interviews, common questions and follow-up.",
      intro:
        "Interviews in the Gulf are usually professional and relationship-focused, and many first rounds happen by video. Preparation is the difference between a polite conversation and an offer.",
      sections: [
        {
          h: "Before the interview",
          bullets: [
            "Research the company: its products, markets, recent news and the team you would join.",
            "Re-read the job description and prepare two or three achievements that prove each main requirement.",
            "Confirm time zone, platform and interviewer names, and test your camera, microphone and connection in advance.",
          ],
        },
        {
          h: "First impressions",
          p: ["Be on time — a few minutes early for in-person meetings, and ready on the link for video. Dress smartly and conservatively; business attire is the safe default in most Gulf workplaces. Greet politely and let the interviewer lead the pace."],
        },
        {
          h: "Questions to prepare for",
          bullets: [
            "“Tell me about yourself” — a 60-second story linking your background to this role.",
            "“Why do you want to work here, and why in this country?”",
            "“What is your notice period and when can you start?”",
            "“Tell me about a time you solved a difficult problem or worked with a difficult colleague.”",
            "“What are your salary expectations?” — give a researched range and note you are open to discussing the full package.",
          ],
        },
        {
          h: "Video interview tips",
          p: ["Choose a quiet place with the light in front of you, look at the camera when you speak, and keep a copy of your CV and notes within reach. Have a backup plan, such as a phone hotspot, in case your connection drops."],
        },
        {
          h: "After the interview",
          p: ["Send a short thank-you message within a day, restating your interest and one key strength. If you have not heard back by the date they gave you, follow up politely once."],
        },
      ],
      takeaway:
        "Prepare evidence, not scripts, and be clear about availability and expectations. GulfJobCopilot's resume tools help you get the CV side right, so you walk in with a strong, consistent story.",
    },
    ar: {
      title: "نصائح للمقابلة الوظيفية مع جهات التوظيف في الخليج: قبلها وأثناءها وبعدها",
      description:
        "تحضير عملي للمقابلات لوظائف الإمارات والسعودية وقطر والخليج عمومًا: البحث والمظهر والمقابلة بالفيديو والأسئلة الشائعة والمتابعة.",
      intro:
        "المقابلات في الخليج مهنية وتقوم على العلاقات غالبًا، وتُجرى كثير من الجولات الأولى بالفيديو. والتحضير هو الفرق بين محادثة مهذبة وعرض وظيفي.",
      sections: [
        {
          h: "قبل المقابلة",
          bullets: [
            "ابحث عن الشركة: منتجاتها وأسواقها وأخبارها الأخيرة والفريق الذي ستنضم إليه.",
            "أعد قراءة الوصف الوظيفي وجهّز إنجازين أو ثلاثة تثبت كل متطلب رئيسي.",
            "أكّد المنطقة الزمنية والمنصة وأسماء المحاورين، وجرّب الكاميرا والميكروفون والاتصال مسبقًا.",
          ],
        },
        {
          h: "الانطباع الأول",
          p: ["كن في الموعد — قبل دقائق قليلة في المقابلات الحضورية، وجاهزًا على الرابط في المقابلات بالفيديو. وارتدِ ملابس أنيقة ومحافظة؛ فالزي الرسمي هو الخيار الآمن في معظم أماكن العمل الخليجية. حيِّ بأدب ودع المحاور يقود الإيقاع."],
        },
        {
          h: "أسئلة تجهّز لها",
          bullets: [
            "«حدثني عن نفسك» — قصة من 60 ثانية تربط خلفيتك بهذه الوظيفة.",
            "«لماذا تريد العمل هنا ولماذا في هذه الدولة؟»",
            "«ما فترة الإشعار ومتى تستطيع المباشرة؟»",
            "«حدثني عن موقف حللت فيه مشكلة صعبة أو عملت مع زميل صعب.»",
            "«ما توقعاتك للراتب؟» — اذكر نطاقًا مدروسًا وأشر إلى انفتاحك على مناقشة الحزمة كاملة.",
          ],
        },
        {
          h: "نصائح للمقابلة بالفيديو",
          p: ["اختر مكانًا هادئًا مع إضاءة أمامك، وانظر إلى الكاميرا عند الحديث، وأبقِ نسخة من سيرتك وملاحظاتك في متناولك. وجهّز خطة بديلة مثل نقطة اتصال من هاتفك إن انقطع الاتصال."],
        },
        {
          h: "بعد المقابلة",
          p: ["أرسل رسالة شكر قصيرة خلال يوم، تؤكد فيها اهتمامك وتذكر نقطة قوة رئيسية. وإن لم تسمع ردًا بحلول الموعد الذي أعطوك إياه فتابع مرة واحدة بأدب."],
        },
      ],
      takeaway:
        "جهّز الأدلة لا النصوص المحفوظة، وكن واضحًا في التوفر والتوقعات. وتساعدك أدوات السيرة الذاتية في GulfJobCopilot على إتقان جانب السيرة لتدخل المقابلة بقصة قوية ومتسقة.",
    },
  },
  {
    slug: "how-to-find-a-job-in-dubai",
    published: "2026-12-19",
    en: {
      title: "How to Find a Job in Dubai: A Practical Step-by-Step Guide",
      description:
        "Step-by-step advice for finding a job in Dubai, whether you live in the UAE or are applying from abroad: CV, where to look, networking, interviews and common pitfalls.",
      intro:
        "Dubai is one of the world's most international job markets, which means more opportunity and more competition. A clear plan beats applying to everything. Always confirm visa and work-permit rules on official UAE government sources, because they change.",
      sections: [
        {
          h: "1. Get your documents and CV ready",
          p: ["Prepare a one-to-two-page CV, a short cover letter template, scans of your passport, degrees and references, and a list of your certifications. If you are applying from abroad, attested degrees may be required later, so ask your target employer what they need."],
        },
        {
          h: "2. Decide where you fit",
          p: ["Dubai clusters by sector: DIFC for finance and professional services, Internet City and Media City for technology and media, Jebel Ali for logistics, and hospitality and real estate across the city. Knowing your cluster helps you target employers rather than guessing."],
        },
        {
          h: "3. Search in more than one place",
          bullets: [
            "Job boards and aggregators for broad coverage.",
            "Company career pages for the employers you most want.",
            "Professional networks for recruiters and referrals.",
            "Direct outreach to hiring managers with a short, specific message.",
          ],
        },
        {
          h: "4. Tailor and track your applications",
          p: ["Match your CV to each description, send a focused cover letter and keep a simple tracker with the date, role, contact and status. Following up politely after a week can move you ahead of silent applicants."],
        },
        {
          h: "5. Prepare for interviews and offers",
          p: ["Expect video first rounds. Prepare your notice period, expected package and start date. Read the offer carefully: salary, allowances, contract length, probation, leave and who pays for visa and relocation."],
        },
        {
          h: "Common pitfalls",
          bullets: [
            "Paying anyone for a job offer or a “guaranteed” visa — genuine employers do not charge candidates.",
            "Moving to Dubai without any interviews lined up.",
            "Using one generic CV for every application.",
          ],
        },
      ],
      takeaway:
        "Be targeted, organised and patient. GulfJobCopilot brings Dubai and Gulf openings together, matches them to your resume and keeps your applications in one tracker.",
    },
    ar: {
      title: "كيف تجد وظيفة في دبي: دليل عملي خطوة بخطوة",
      description:
        "نصائح خطوة بخطوة لإيجاد وظيفة في دبي، سواء كنت مقيمًا في الإمارات أو متقدمًا من الخارج: السيرة الذاتية وأين تبحث والتواصل والمقابلات والأخطاء الشائعة.",
      intro:
        "دبي من أكثر أسواق العمل انفتاحًا على العالم، ما يعني فرصًا أكثر ومنافسة أكبر. وخطة واضحة أفضل من التقديم على كل شيء. وتأكد دائمًا من أنظمة التأشيرة وتصاريح العمل في المصادر الحكومية الإماراتية الرسمية لأنها تتغير.",
      sections: [
        {
          h: "1. جهّز مستنداتك وسيرتك الذاتية",
          p: ["جهّز سيرة ذاتية من صفحة إلى صفحتين ونموذجًا مختصرًا لرسالة التقديم ونسخًا ممسوحة من جواز سفرك وشهاداتك ومراجعك وقائمة بشهاداتك المهنية. وإن كنت تتقدم من الخارج فقد تُطلب لاحقًا شهادات موثقة، فاسأل الجهة التي تستهدفها عمّا تحتاجه."],
        },
        {
          h: "2. حدّد أين تنتمي",
          p: ["تتجمع الوظائف في دبي بحسب القطاع: المركز المالي للمالية والخدمات المهنية، ومدينتا الإنترنت والإعلام للتقنية والإعلام، وجبل علي للوجستيات، والضيافة والعقارات في أنحاء المدينة. ومعرفة تجمّعك تساعدك على استهداف جهات محددة بدل التخمين."],
        },
        {
          h: "3. ابحث في أكثر من مكان",
          bullets: [
            "مواقع التوظيف والمجمّعات للتغطية الواسعة.",
            "صفحات الوظائف لدى الشركات التي تريدها أكثر.",
            "الشبكات المهنية للوصول إلى المسؤولين والتوصيات.",
            "التواصل المباشر مع مديري التوظيف برسالة قصيرة محددة.",
          ],
        },
        {
          h: "4. خصّص طلباتك وتابعها",
          p: ["طابق سيرتك مع كل وصف وأرسل رسالة تقديم مركزة واحتفظ بجدول بسيط بالتاريخ والوظيفة والجهة والحالة. والمتابعة بأدب بعد أسبوع قد تقدمك على المتقدمين الصامتين."],
        },
        {
          h: "5. استعد للمقابلات والعروض",
          p: ["توقع جولات أولى بالفيديو. جهّز فترة الإشعار والحزمة المتوقعة وموعد المباشرة. واقرأ العرض بعناية: الراتب والبدلات ومدة العقد وفترة التجربة والإجازات ومن يتحمل تكلفة التأشيرة والانتقال."],
        },
        {
          h: "أخطاء شائعة",
          bullets: [
            "دفع مال لأي أحد مقابل عرض وظيفي أو تأشيرة «مضمونة» — فأصحاب العمل الحقيقيون لا يتقاضون من المرشحين.",
            "الانتقال إلى دبي دون أي مقابلات مرتبة.",
            "استخدام سيرة عامة واحدة لكل الطلبات.",
          ],
        },
      ],
      takeaway:
        "كن موجّهًا ومنظمًا وصبورًا. ويجمع GulfJobCopilot وظائف دبي والخليج، ويطابقها مع سيرتك الذاتية، ويحتفظ بطلباتك في متتبع واحد.",
    },
  },
  {
    slug: "resume-tips-for-fresh-graduates-in-the-gulf",
    published: "2026-12-21",
    en: {
      title: "Resume Tips for Fresh Graduates Applying for Gulf Jobs",
      description:
        "How to write a strong first CV for jobs in the UAE, Saudi Arabia, Qatar and the wider Gulf: what to include without work experience, how to show skills and how to pass ATS screening.",
      intro:
        "Applying for your first job in the Gulf with little or no experience is competitive, but a clear, honest CV can still stand out. The goal is to show employers what you can already do, not to apologise for what you have not done yet.",
      sections: [
        {
          h: "Lead with a short, specific summary",
          p: ["Two or three lines are enough: your degree, the field you want to work in and one or two strengths. Name the type of role you are targeting so the reader knows at once that your CV is relevant."],
        },
        {
          h: "Put education and projects first",
          p: ["With limited experience, your degree, final-year project, relevant courses and certifications carry the page. Describe projects the way you would describe a job: what you did, which tools you used and what the result was."],
        },
        {
          h: "Count internships, volunteering and part-time work",
          bullets: [
            "Internships and training programmes, even short ones.",
            "Volunteering, student societies and competitions where you took responsibility.",
            "Part-time or freelance work, described by what you achieved rather than only by title.",
          ],
        },
        {
          h: "Show skills employers can check",
          p: ["List tools, software and languages you can genuinely use, and be accurate about your level. Arabic and English together are valuable in many Gulf workplaces, so state your language levels clearly."],
        },
        {
          h: "Make it readable by software",
          p: ["Many employers filter applications with applicant-tracking systems. Use one column, standard headings such as Education and Skills, and a plain file. Avoid tables, text boxes and putting contact details in the header."],
        },
        {
          h: "Proofread and keep it to one page",
          p: ["A one-page CV with no spelling mistakes beats a long one with filler. Ask a friend or mentor to read it before you send it."],
        },
      ],
      takeaway:
        "Be honest, specific and organised. GulfJobCopilot's resume builder gives you an ATS-friendly layout in English or Arabic, so you can focus on the content.",
    },
    ar: {
      title: "نصائح السيرة الذاتية لحديثي التخرج الراغبين في وظائف الخليج",
      description:
        "كيف تكتب سيرتك الذاتية الأولى لوظائف الإمارات والسعودية وقطر والخليج: ماذا تضع دون خبرة عملية وكيف تُظهر مهاراتك وكيف تجتاز فرز أنظمة التتبع.",
      intro:
        "التقدم لأول وظيفة في الخليج دون خبرة أو بخبرة قليلة أمر تنافسي، لكن سيرة ذاتية واضحة وصادقة قادرة على أن تميّزك. الهدف أن تُظهر لصاحب العمل ما تستطيع فعله الآن، لا أن تعتذر عمّا لم تفعله بعد.",
      sections: [
        {
          h: "ابدأ بملخص قصير ومحدد",
          p: ["يكفي سطران أو ثلاثة: تخصصك والمجال الذي تريد العمل فيه وميزة أو ميزتان. وسمِّ نوع الوظيفة التي تستهدفها ليعرف القارئ فورًا أن سيرتك مناسبة."],
        },
        {
          h: "قدّم التعليم والمشاريع أولًا",
          p: ["مع الخبرة المحدودة، تحمل شهادتك ومشروع التخرج والمواد والدورات ذات الصلة الصفحة. صِف المشاريع كما تصف الوظيفة: ماذا فعلت وما الأدوات التي استخدمتها وما النتيجة."],
        },
        {
          h: "احتسب التدريب والتطوع والعمل الجزئي",
          bullets: [
            "التدريب وبرامج التأهيل ولو كانت قصيرة.",
            "التطوع والأندية الطلابية والمسابقات التي تحملت فيها مسؤولية.",
            "العمل الجزئي أو الحر، مع وصف ما أنجزته لا مجرد المسمى.",
          ],
        },
        {
          h: "أظهر مهارات يمكن التحقق منها",
          p: ["اذكر الأدوات والبرامج واللغات التي تجيدها فعلًا، وكن دقيقًا في وصف مستواك. والجمع بين العربية والإنجليزية قيّم في كثير من بيئات العمل الخليجية، فاذكر مستوى لغاتك بوضوح."],
        },
        {
          h: "اجعلها قابلة للقراءة بالبرامج",
          p: ["تفرز كثير من الشركات الطلبات بأنظمة تتبع المتقدمين. استخدم عمودًا واحدًا وعناوين معتادة مثل التعليم والمهارات وملفًا بسيطًا. وتجنب الجداول والمربعات النصية ووضع بيانات التواصل في الترويسة."],
        },
        {
          h: "دقّق وأبقها في صفحة واحدة",
          p: ["سيرة من صفحة واحدة بلا أخطاء إملائية أفضل من سيرة طويلة محشوة. اطلب من صديق أو مرشد قراءتها قبل الإرسال."],
        },
      ],
      takeaway:
        "كن صادقًا ومحددًا ومنظمًا. ويوفّر لك منشئ السيرة في GulfJobCopilot تنسيقًا متوافقًا مع أنظمة التتبع بالعربية أو الإنجليزية لتركّز على المحتوى.",
    },
  },
  {
    slug: "how-to-prepare-for-a-video-job-interview",
    published: "2026-12-21",
    en: {
      title: "How to Prepare for a Video Job Interview",
      description:
        "A practical checklist for video interviews with Gulf employers: technology, setting, how to answer, time-zone checks and what to do afterwards.",
      intro:
        "First-round interviews with Gulf employers are often held by video, especially when you are applying from another country. A little preparation removes most of the avoidable problems.",
      sections: [
        {
          h: "Test your technology the day before",
          bullets: [
            "Open the meeting link and check your camera, microphone and internet connection.",
            "Close other apps and plug in your laptop.",
            "Have a phone hotspot ready as a backup.",
          ],
        },
        {
          h: "Confirm the time zone",
          p: ["Gulf countries do not all share the same time, and your own time zone may differ. Confirm the interview time in both zones in writing and set two reminders."],
        },
        {
          h: "Choose a simple, quiet setting",
          p: ["Sit facing a window or lamp so your face is lit, keep the background tidy and tell people at home that you are in an interview. Look at the camera when you speak."],
        },
        {
          h: "Prepare your answers",
          bullets: [
            "A short introduction: who you are, what you do and why this role.",
            "Two or three examples of results you achieved, with numbers where you can.",
            "Questions about the team, the role and how success is measured.",
            "Your notice period, availability and salary expectations, in case they ask.",
          ],
        },
        {
          h: "Dress and behave as you would in person",
          p: ["Dress professionally from head to toe, in case you need to stand up. Be on time, greet everyone, and do not read from a script; keep brief notes beside your screen instead."],
        },
        {
          h: "Follow up",
          p: ["Send a short thank-you message within a day. Mention something specific from the conversation and restate your interest in the role."],
        },
      ],
      takeaway:
        "Preparation is the difference between a stressful call and a confident one. Use GulfJobCopilot to keep every application, interview date and follow-up in one place.",
    },
    ar: {
      title: "كيف تستعد لمقابلة عمل عبر الفيديو",
      description:
        "قائمة عملية لمقابلات الفيديو مع أصحاب العمل في الخليج: التقنية والمكان وطريقة الإجابة والتحقق من فارق التوقيت وما تفعله بعد المقابلة.",
      intro:
        "كثيرًا ما تُجرى المقابلات الأولى مع الشركات الخليجية عبر الفيديو، خاصة إن كنت تتقدم من بلد آخر. قليل من الاستعداد يزيل معظم المشكلات التي يمكن تجنبها.",
      sections: [
        {
          h: "اختبر التقنية قبل يوم",
          bullets: [
            "افتح رابط الاجتماع وتأكد من الكاميرا والميكروفون والإنترنت.",
            "أغلق التطبيقات الأخرى وصل الحاسوب بالكهرباء.",
            "جهّز نقطة اتصال من هاتفك كخطة بديلة.",
          ],
        },
        {
          h: "تأكد من فارق التوقيت",
          p: ["لا تتفق دول الخليج كلها في التوقيت، وقد يختلف توقيتك أيضًا. أكّد موعد المقابلة بتوقيتي البلدين كتابةً وضع تذكيرين."],
        },
        {
          h: "اختر مكانًا هادئًا وبسيطًا",
          p: ["اجلس في مواجهة نافذة أو مصباح ليكون وجهك مضاءً، وأبقِ الخلفية مرتبة، وأخبر من في البيت أنك في مقابلة. وانظر إلى الكاميرا أثناء الحديث."],
        },
        {
          h: "جهّز إجاباتك",
          bullets: [
            "تعريف قصير: من أنت وماذا تعمل ولماذا هذه الوظيفة.",
            "مثالان أو ثلاثة على نتائج حققتها، بالأرقام إن أمكن.",
            "أسئلة عن الفريق والدور وكيف يُقاس النجاح.",
            "فترة الإشعار والتوفر وتوقعاتك من الراتب في حال سُئلت.",
          ],
        },
        {
          h: "البس وتصرف كما في المقابلة الحضورية",
          p: ["ارتدِ ملابس مهنية كاملة تحسبًا لأن تقف. وكن في الموعد وحيِّ الجميع ولا تقرأ من نص؛ واكتفِ بملاحظات مختصرة بجانب الشاشة."],
        },
        {
          h: "تابع بعد المقابلة",
          p: ["أرسل رسالة شكر قصيرة خلال يوم. اذكر شيئًا محددًا من الحوار وأعد تأكيد اهتمامك بالوظيفة."],
        },
      ],
      takeaway:
        "الاستعداد هو الفرق بين مكالمة متوترة وأخرى واثقة. واستخدم GulfJobCopilot لتجمع كل طلباتك ومواعيد مقابلاتك ومتابعاتك في مكان واحد.",
    },
  },
  {
    slug: "how-to-follow-up-after-a-job-application",
    published: "2026-12-21",
    en: {
      title: "How to Follow Up After a Job Application (With Examples)",
      description:
        "When and how to follow up on a job application or interview in the Gulf: timing, what to write, who to contact and what to do if you hear nothing.",
      intro:
        "Silence after applying is common and does not always mean no. A polite, well-timed follow-up shows interest and professionalism, and it can move your application back to the top of the pile.",
      sections: [
        {
          h: "When to follow up",
          bullets: [
            "After applying: wait about a week, or longer if the posting gives a closing date.",
            "After an interview: send a thank-you within a day, and ask about next steps if you have heard nothing after the date they gave you.",
            "After a final interview: wait for the timeline they mentioned, then check in once.",
          ],
        },
        {
          h: "Who to contact",
          p: ["Use the recruiter or hiring manager named in the posting or the interview invitation. If there is no name, use the careers or HR address given by the company and keep the message short."],
        },
        {
          h: "What to write",
          p: ["Keep it to a few lines: your name and the role, a reminder of when you applied or interviewed, one sentence on why you are still interested, and a polite question about the status. Attach nothing unless asked."],
        },
        {
          h: "A simple template",
          p: ["Dear [Name], I applied for the [Role] position on [date] and remain very interested in joining [Company]. I would be glad to share any further information. Could you let me know where the process stands? Thank you for your time. Kind regards, [Your name]."],
        },
        {
          h: "If you still hear nothing",
          p: ["One follow-up and one reminder is enough. After that, move on and keep applying elsewhere. Tracking each application with a date and status makes it easy to know when to follow up and when to stop."],
        },
      ],
      takeaway:
        "Follow up once, politely and briefly. GulfJobCopilot's application tracker keeps dates, contacts and statuses together so no follow-up is forgotten.",
    },
    ar: {
      title: "كيف تتابع طلب التوظيف بعد التقديم (مع نموذج)",
      description:
        "متى وكيف تتابع طلب الوظيفة أو المقابلة في الخليج: التوقيت وما تكتبه ومن تراسل وماذا تفعل إن لم يصلك رد.",
      intro:
        "الصمت بعد التقديم أمر شائع ولا يعني دائمًا الرفض. والمتابعة المهذبة في وقتها تُظهر اهتمامك واحترافيتك، وقد تعيد طلبك إلى مقدمة الأوراق.",
      sections: [
        {
          h: "متى تتابع",
          bullets: [
            "بعد التقديم: انتظر نحو أسبوع، أو أكثر إن كان الإعلان يذكر تاريخ إغلاق.",
            "بعد المقابلة: أرسل شكرًا خلال يوم، واسأل عن الخطوة التالية إن لم يصلك رد بعد الموعد الذي ذكروه.",
            "بعد المقابلة النهائية: انتظر المدة التي ذكروها ثم تواصل مرة واحدة.",
          ],
        },
        {
          h: "من تراسل",
          p: ["راسل مسؤول التوظيف أو المدير المذكور في الإعلان أو في دعوة المقابلة. وإن لم يوجد اسم فاستخدم عنوان الوظائف أو الموارد البشرية الذي ذكرته الشركة وأبقِ الرسالة قصيرة."],
        },
        {
          h: "ماذا تكتب",
          p: ["اجعلها بضعة أسطر: اسمك والوظيفة، وتذكير بموعد التقديم أو المقابلة، وجملة عن سبب استمرار اهتمامك، وسؤال مهذب عن حالة الطلب. ولا ترفق شيئًا إلا إن طُلب منك."],
        },
        {
          h: "نموذج بسيط",
          p: ["السيد/السيدة [الاسم]، تقدمت لوظيفة [المسمى] بتاريخ [التاريخ] وما زلت مهتمًا بالانضمام إلى [الشركة]. يسعدني تزويدكم بأي معلومات إضافية. هل يمكنكم إفادتي بمرحلة الطلب؟ شكرًا لوقتكم. مع التحية، [اسمك]."],
        },
        {
          h: "إن لم يصلك رد",
          p: ["متابعة واحدة وتذكير واحد يكفيان. بعد ذلك انتقل وواصل التقديم في أماكن أخرى. وتتبع كل طلب بتاريخ وحالة يسهّل معرفة وقت المتابعة ووقت التوقف."],
        },
      ],
      takeaway:
        "تابع مرة واحدة بأدب واختصار. ويجمع متتبع الطلبات في GulfJobCopilot التواريخ والجهات والحالات معًا فلا تضيع أي متابعة.",
    },
  },
  {
    slug: "how-to-apply-for-gulf-jobs-from-abroad",
    published: "2026-12-21",
    en: {
      title: "How to Apply for Gulf Jobs From Abroad",
      description:
        "A practical guide to applying for jobs in the UAE, Saudi Arabia, Qatar and the Gulf from another country: preparing documents, finding real openings, interviews and staying safe from scams.",
      intro:
        "Many people secure Gulf jobs before they move. It takes more patience than applying locally, but a prepared, targeted approach works. Always confirm visa and work-permit rules with official government sources, because they differ by country and change over time.",
      sections: [
        {
          h: "Prepare documents early",
          p: ["Keep a current CV, scanned passport, degrees, certificates and references ready. Some employers later ask for attested documents, so ask what is needed before spending money on attestation."],
        },
        {
          h: "Target real openings",
          p: ["Use job boards, company career pages and professional networks, and apply to roles that match your experience. Mention your current location and availability so recruiters know when you could start."],
        },
        {
          h: "Make remote hiring easy",
          bullets: [
            "State your notice period and earliest start date.",
            "Be available for video interviews at Gulf time.",
            "Keep a one-page summary of your achievements ready to share.",
          ],
        },
        {
          h: "Understand who pays for what",
          p: ["Ask clearly about the contract, salary, allowances, probation, and who pays for the visa, medical tests and flights. Get everything in writing before you resign from your current job."],
        },
        {
          h: "Protect yourself from scams",
          bullets: [
            "A genuine employer never asks you to pay for a job, a visa or an interview.",
            "Check that the company and recruiter exist on official sites and professional networks.",
            "Never share bank or card details with someone you have not verified.",
          ],
        },
      ],
      takeaway:
        "Prepare, target and verify. GulfJobCopilot helps you build an ATS-ready CV, find openings across the Gulf and keep track of every application from wherever you are.",
    },
    ar: {
      title: "كيف تتقدم لوظائف الخليج من خارج البلد",
      description:
        "دليل عملي للتقدم لوظائف الإمارات والسعودية وقطر والخليج من بلد آخر: تجهيز المستندات وإيجاد وظائف حقيقية والمقابلات والحماية من الاحتيال.",
      intro:
        "يحصل كثيرون على وظائف خليجية قبل أن ينتقلوا. وهذا يتطلب صبرًا أكثر من التقدم المحلي، لكن نهجًا مستعدًا وموجّهًا ينجح. وتأكد دائمًا من أنظمة التأشيرة وتصاريح العمل في المصادر الحكومية الرسمية لأنها تختلف من دولة إلى أخرى وتتغير مع الوقت.",
      sections: [
        {
          h: "جهّز المستندات مبكرًا",
          p: ["احتفظ بسيرة ذاتية حديثة ونسخ ممسوحة من جواز السفر والشهادات والمراجع. وقد تطلب بعض الجهات لاحقًا مستندات موثقة، فاسأل عمّا يلزم قبل أن تنفق على التوثيق."],
        },
        {
          h: "استهدف وظائف حقيقية",
          p: ["استخدم مواقع التوظيف وصفحات الوظائف لدى الشركات والشبكات المهنية، وتقدّم للوظائف التي تناسب خبرتك. واذكر موقعك الحالي وتوفرك ليعرف المسؤولون متى يمكنك المباشرة."],
        },
        {
          h: "سهّل التوظيف عن بُعد",
          bullets: [
            "اذكر فترة الإشعار وأقرب موعد مباشرة.",
            "كن متاحًا لمقابلات الفيديو بتوقيت الخليج.",
            "جهّز ملخصًا من صفحة لإنجازاتك لتشاركه.",
          ],
        },
        {
          h: "افهم من يتحمل ماذا",
          p: ["اسأل بوضوح عن العقد والراتب والبدلات وفترة التجربة ومن يتحمل تكلفة التأشيرة والفحوص الطبية والطيران. واحصل على كل شيء كتابةً قبل أن تستقيل من عملك الحالي."],
        },
        {
          h: "احمِ نفسك من الاحتيال",
          bullets: [
            "صاحب العمل الحقيقي لا يطلب منك دفع مال مقابل وظيفة أو تأشيرة أو مقابلة.",
            "تحقق من وجود الشركة والمسؤول في المواقع الرسمية والشبكات المهنية.",
            "لا تشارك بيانات حسابك المصرفي أو بطاقتك مع شخص لم تتحقق منه.",
          ],
        },
      ],
      takeaway:
        "جهّز واستهدف وتحقق. ويساعدك GulfJobCopilot على بناء سيرة متوافقة مع أنظمة التتبع وإيجاد وظائف في أنحاء الخليج ومتابعة كل طلب من أي مكان.",
    },
  },
  {
    slug: "how-to-find-a-job-in-saudi-arabia",
    published: "2026-12-24",
    en: {
      title: "How to Find a Job in Saudi Arabia: A Practical Guide",
      description:
        "Where to look for jobs in Riyadh, Jeddah and the Eastern Province, how to prepare your CV for Saudi employers, what to check in an offer and how to avoid scams.",
      intro:
        "Saudi Arabia is the largest job market in the Gulf, and it is really several markets: Riyadh, Jeddah and the Eastern Province hire for different things. Knowing which one fits your experience saves weeks of applying in the wrong place.",
      sections: [
        {
          h: "Choose the right city first",
          bullets: [
            "Riyadh: head offices, government-related work, banking, consulting and technology.",
            "Jeddah: trade, logistics, retail, tourism and hospitality.",
            "Dammam, Al Khobar and Jubail: energy, petrochemicals, manufacturing and industrial services.",
          ],
        },
        {
          h: "Understand nationalisation",
          p: ["Saudi Arabia runs nationalisation programmes, often called Saudization or Nitaqat, and some roles are reserved for or give priority to Saudi nationals. If you are an expatriate, read the nationality line in each advert before applying and focus on roles where your specialist experience is the reason to hire you. The rules change, so check official Saudi government sources."],
        },
        {
          h: "Prepare your CV for Saudi recruiters",
          bullets: [
            "Put your current city, nationality and notice period near the top.",
            "State your Arabic and English levels honestly.",
            "Name the projects you worked on, with their size and your exact role.",
            "List professional registrations and certificates, and keep your degree documents ready.",
          ],
        },
        {
          h: "Search in more than one place",
          p: ["Combine job boards, company career pages and professional networks. Large contractors, hospital groups, banks and hotel operators usually publish openings on their own sites. Search in both Arabic and English, because some employers advertise in only one of them."],
        },
        {
          h: "Check the offer before you accept",
          bullets: [
            "Job title, basic salary and each allowance written separately.",
            "Housing, transport, medical cover and flights: what is included and for whom.",
            "Probation, notice period and working days.",
            "Who pays for the visa and the medical tests.",
          ],
        },
        {
          h: "Stay safe",
          p: ["A genuine employer does not ask you to pay for a job, an interview or a visa. Confirm that the company exists, that the recruiter's email matches the company's domain, and never send bank or card details."],
        },
      ],
      takeaway:
        "Pick the city that matches your field, tailor your CV to Saudi recruiters and get every part of the offer in writing. On GulfJobCopilot you can browse current openings in Saudi Arabia by field and prepare your CV for them.",
    },
    ar: {
      title: "كيف تجد وظيفة في السعودية: دليل عملي",
      description:
        "أين تبحث عن وظائف في الرياض وجدة والمنطقة الشرقية، وكيف تجهّز سيرتك الذاتية لجهات التوظيف السعودية، وما الذي تراجعه في العرض الوظيفي، وكيف تتجنب الاحتيال.",
      intro:
        "السعودية هي أكبر سوق عمل في الخليج، وهي في الواقع عدة أسواق: فالرياض وجدة والمنطقة الشرقية توظّف في مجالات مختلفة. ومعرفة السوق الأنسب لخبرتك توفّر عليك أسابيع من التقديم في المكان الخطأ.",
      sections: [
        {
          h: "اختر المدينة المناسبة أولًا",
          bullets: [
            "الرياض: المقرات الرئيسية والأعمال المرتبطة بالقطاع الحكومي والبنوك والاستشارات والتقنية.",
            "جدة: التجارة واللوجستيات والتجزئة والسياحة والضيافة.",
            "الدمام والخبر والجبيل: الطاقة والبتروكيماويات والتصنيع والخدمات الصناعية.",
          ],
        },
        {
          h: "افهم برامج التوطين",
          p: ["تطبّق السعودية برامج توطين تُعرف بالسعودة أو نطاقات، وبعض الوظائف مخصصة للمواطنين السعوديين أو تعطيهم الأولوية. إن كنت وافدًا فاقرأ شرط الجنسية في كل إعلان قبل التقديم، وركّز على الوظائف التي تكون خبرتك المتخصصة سبب اختيارك لها. وتتغير الأنظمة، لذا راجع المصادر الحكومية السعودية الرسمية."],
        },
        {
          h: "جهّز سيرتك الذاتية لمسؤولي التوظيف في السعودية",
          bullets: [
            "ضع مدينتك الحالية وجنسيتك وفترة الإشعار قرب أعلى السيرة.",
            "اذكر مستواك في العربية والإنجليزية بصدق.",
            "سمِّ المشاريع التي عملت عليها مع حجمها ودورك المحدد فيها.",
            "اذكر التسجيلات والشهادات المهنية، وجهّز وثائق شهادتك الجامعية.",
          ],
        },
        {
          h: "ابحث في أكثر من مكان",
          p: ["اجمع بين مواقع التوظيف وصفحات الوظائف لدى الشركات والشبكات المهنية. فكبرى شركات المقاولات والمجموعات الطبية والبنوك ومشغّلو الفنادق ينشرون وظائفهم عادةً في مواقعهم. وابحث بالعربية والإنجليزية معًا، لأن بعض الجهات تعلن بإحداهما فقط."],
        },
        {
          h: "راجع العرض قبل أن تقبل",
          bullets: [
            "المسمى الوظيفي والراتب الأساسي وكل بدل مكتوبًا على حدة.",
            "السكن والمواصلات والتأمين الطبي وتذاكر السفر: ما المشمول ولمن.",
            "فترة التجربة وفترة الإشعار وأيام العمل.",
            "من يتحمل تكلفة التأشيرة والفحوص الطبية.",
          ],
        },
        {
          h: "احمِ نفسك",
          p: ["صاحب العمل الحقيقي لا يطلب منك دفع مال مقابل وظيفة أو مقابلة أو تأشيرة. تأكد من وجود الشركة ومن أن بريد مسؤول التوظيف يطابق نطاقها، ولا ترسل بيانات حسابك المصرفي أو بطاقتك."],
        },
      ],
      takeaway:
        "اختر المدينة التي تناسب مجالك، وخصّص سيرتك لجهات التوظيف السعودية، واحصل على كل بنود العرض كتابةً. ويمكنك عبر GulfJobCopilot تصفّح الوظائف الحالية في السعودية حسب المجال وتجهيز سيرتك لها.",
    },
  },
  {
    slug: "how-to-find-remote-jobs-in-the-gulf",
    published: "2026-12-24",
    en: {
      title: "How to Find Remote Jobs in the Gulf and Middle East",
      description:
        "How to find genuine remote and work-from-home jobs in the UAE, Saudi Arabia, Lebanon, Egypt and the region: which roles go remote, what to check and how to spot fake offers.",
      intro:
        "“Remote” can mean anywhere in the world, anywhere in one country, or two days a week at home. Most disappointment comes from finding out late which one it was. This guide helps you filter early and apply to the roles that really fit.",
      sections: [
        {
          h: "Know which jobs go remote",
          p: ["Remote work is most common where the result is digital: software, design, content and translation, digital marketing, customer support, data and online teaching. Site, clinical, hospitality and retail roles are rarely remote, whatever the advert says."],
        },
        {
          h: "Read the location line carefully",
          bullets: [
            "“Remote, UAE” usually means you must already live in the UAE.",
            "“Hybrid” means regular office days, so you need to be near the office.",
            "“Remote, worldwide” may still require overlap with a certain time zone.",
            "If it isn't clear, ask before the first interview.",
          ],
        },
        {
          h: "Show that you can work remotely",
          bullets: [
            "Mention earlier remote or freelance work and the time zones you covered.",
            "List the collaboration tools you use every day.",
            "Give examples of work you finished with little supervision.",
            "Say which languages you can work in; Arabic and English together open more regional roles.",
          ],
        },
        {
          h: "Agree on the practical points",
          bullets: [
            "Employee contract or freelance agreement?",
            "Currency, payment method and payment date.",
            "Working hours, holidays and the time zone that counts.",
            "Who provides the laptop, software and internet allowance?",
          ],
        },
        {
          h: "Check tax and legal questions yourself",
          p: ["Working from one country for a company in another can affect tax, social security and residency. The answer depends on both countries, so ask the official authorities or a qualified adviser before you sign."],
        },
        {
          h: "Spot fake remote offers",
          bullets: [
            "Very high pay for simple tasks such as liking posts, testing products or basic data entry.",
            "An offer with no interview, or an interview only by chat message.",
            "A request to pay for training, equipment or registration.",
            "A request to receive and forward money or parcels.",
          ],
        },
      ],
      takeaway:
        "Confirm what remote means, prove you can work independently, and walk away from any offer that asks you for money. GulfJobCopilot has a remote jobs page that gathers current remote openings across the region.",
    },
    ar: {
      title: "كيف تجد وظائف عن بُعد في الخليج والشرق الأوسط",
      description:
        "كيف تجد وظائف حقيقية عن بُعد ومن المنزل في الإمارات والسعودية ولبنان ومصر والمنطقة: الوظائف التي تناسب العمل عن بُعد وما الذي تتحقق منه وكيف تكتشف العروض الوهمية.",
      intro:
        "قد تعني عبارة «عن بُعد» العمل من أي مكان في العالم، أو من أي مكان داخل دولة واحدة، أو يومين أسبوعيًا من المنزل. وتأتي معظم الخيبات من اكتشاف المعنى المقصود متأخرًا. يساعدك هذا الدليل على الفرز مبكرًا والتقديم على الوظائف التي تناسبك فعلًا.",
      sections: [
        {
          h: "اعرف الوظائف التي تصلح عن بُعد",
          p: ["يكثر العمل عن بُعد حيث تكون النتيجة رقمية: البرمجيات والتصميم والمحتوى والترجمة والتسويق الرقمي ودعم العملاء والبيانات والتدريس عبر الإنترنت. أما وظائف المواقع والوظائف السريرية والضيافة والتجزئة فنادرًا ما تكون عن بُعد مهما قال الإعلان."],
        },
        {
          h: "اقرأ خانة الموقع بعناية",
          bullets: [
            "«عن بُعد، الإمارات» تعني عادةً أن تكون مقيمًا في الإمارات.",
            "«هجين» تعني أيام دوام منتظمة في المكتب، أي أن تكون قريبًا منه.",
            "«عن بُعد، من أي مكان» قد تتطلب مع ذلك التوافق مع منطقة زمنية معينة.",
            "إن لم يكن الأمر واضحًا فاسأل قبل المقابلة الأولى.",
          ],
        },
        {
          h: "أثبت قدرتك على العمل عن بُعد",
          bullets: [
            "اذكر أعمالك السابقة عن بُعد أو الحرة والمناطق الزمنية التي غطّيتها.",
            "اذكر أدوات التعاون التي تستخدمها يوميًا.",
            "قدّم أمثلة على أعمال أنجزتها بإشراف محدود.",
            "اذكر اللغات التي تستطيع العمل بها؛ فالعربية والإنجليزية معًا تفتحان فرصًا إقليمية أكثر.",
          ],
        },
        {
          h: "اتفق على النقاط العملية",
          bullets: [
            "هل هو عقد توظيف أم اتفاق عمل حر؟",
            "العملة وطريقة الدفع وموعده.",
            "ساعات العمل والعطل والمنطقة الزمنية المعتمدة.",
            "من يوفّر الحاسوب والبرامج وبدل الإنترنت؟",
          ],
        },
        {
          h: "تحقق بنفسك من الضرائب والجوانب القانونية",
          p: ["قد يؤثر العمل من دولة لصالح شركة في دولة أخرى على الضرائب والضمان الاجتماعي والإقامة. وتعتمد الإجابة على الدولتين معًا، لذا اسأل الجهات الرسمية أو مستشارًا مؤهلًا قبل التوقيع."],
        },
        {
          h: "اكتشف العروض الوهمية عن بُعد",
          bullets: [
            "أجر مرتفع جدًا مقابل مهام بسيطة مثل الإعجاب بالمنشورات أو تجربة المنتجات أو إدخال بيانات بسيط.",
            "عرض من دون مقابلة، أو مقابلة عبر رسائل المحادثة فقط.",
            "طلب دفع مال مقابل تدريب أو معدات أو تسجيل.",
            "طلب استلام أموال أو طرود وإعادة إرسالها.",
          ],
        },
      ],
      takeaway:
        "تأكد من معنى «عن بُعد»، وأثبت قدرتك على العمل باستقلالية، وابتعد عن أي عرض يطلب منك المال. وفي GulfJobCopilot صفحة للوظائف عن بُعد تجمع الفرص الحالية في المنطقة.",
    },
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
