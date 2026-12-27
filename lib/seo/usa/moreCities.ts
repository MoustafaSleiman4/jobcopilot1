import type { Copy } from "./places";

// Cities added after launch. Same rules as ./places.ts.

export const MORE_CITIES: [slug: string, state: string, stateName: string, name: string, ar: string, cities: string[], en: Copy, arCopy: Copy][] = [
  ["nashville", "tennessee", "Tennessee", "Nashville", "ناشفيل", ["Nashville", "Franklin", "Brentwood", "Murfreesboro", "Smyrna"],
    {
      intro: "Nashville is best known for music, but healthcare management is its largest business: several of the country's biggest hospital companies are run from the area. Add car plants to the south, a busy airport, tourism and a wave of corporate offices, and the job market is broader than the city's image suggests.",
      sectors: [["Healthcare companies", "Hospital operators, clinics and health-technology firms."], ["Music & tourism", "Venues, labels, hotels and restaurants."], ["Automotive", "Assembly and parts plants in Smyrna and nearby counties."], ["Corporate offices", "Technology, finance and operations teams that moved in recently."]],
      tip: "Many healthcare jobs here are in offices, not hospitals. Search for billing, compliance, analytics and operations as well as clinical roles.",
      q: "Do I need a car to work in Nashville?", a: "Usually yes. Many employers are in Franklin, Brentwood or Smyrna, and public transport between them is limited.",
    },
    {
      intro: "تشتهر ناشفيل بالموسيقى، لكن إدارة الرعاية الصحية أكبر أعمالها: فعدد من أكبر شركات المستشفيات في البلاد يُدار من المنطقة. ومع مصانع السيارات جنوبًا والمطار النشط والسياحة وموجة من مكاتب الشركات، فإن سوق العمل أوسع مما توحي به صورة المدينة.",
      sectors: [["شركات الرعاية الصحية", "مشغّلو المستشفيات والعيادات وشركات تقنية الصحة."], ["الموسيقى والسياحة", "المسارح وشركات الإنتاج والفنادق والمطاعم."], ["السيارات", "مصانع التجميع والقطع في سميرنا والمقاطعات المجاورة."], ["مكاتب الشركات", "فرق التقنية والمال والعمليات التي انتقلت حديثًا."]],
      tip: "كثير من وظائف الصحة هنا في المكاتب لا في المستشفيات، فابحث عن الفوترة والامتثال والتحليل والعمليات إلى جانب الوظائف السريرية.",
      q: "هل أحتاج إلى سيارة للعمل في ناشفيل؟", a: "نعم غالبًا. فكثير من أصحاب العمل في فرانكلين وبرينتوود وسميرنا، والنقل العام بينها محدود.",
    }],
  ["raleigh", "north-carolina", "North Carolina", "Raleigh & Durham", "رالي ودورهام", ["Raleigh", "Durham", "Cary", "Chapel Hill", "Morrisville", "Research Triangle Park"],
    {
      intro: "Raleigh, Durham and Chapel Hill form the Research Triangle, built around three major universities and one of the country's largest research parks. Biotech, clinical research, software and state government employ most professionals, and living costs are lower than in Boston or San Francisco for similar work.",
      sectors: [["Biotech & clinical research", "Drug makers, trial organisations and labs."], ["Software", "Established technology firms and university start-ups."], ["Universities & hospitals", "Three large universities and their medical centres."], ["Government", "North Carolina's state departments in Raleigh."]],
      tip: "Set your search to the whole Triangle. Raleigh, Durham, Cary and Morrisville are close enough that most people consider jobs in all four.",
      q: "Which jobs are easiest to find in the Research Triangle?", a: "Clinical research, laboratory, software and healthcare roles come up most often. Pharmaceutical manufacturing also hires technicians without a university degree.",
    },
    {
      intro: "تشكّل رالي ودورهام وتشابل هيل «مثلث الأبحاث» القائم حول ثلاث جامعات كبرى وإحدى أكبر مدن الأبحاث في البلاد. وتوظّف التقنية الحيوية والأبحاث السريرية والبرمجيات وحكومة الولاية معظم المهنيين، وتكاليف المعيشة أقل من بوسطن أو سان فرانسيسكو لأعمال مشابهة.",
      sectors: [["التقنية الحيوية والأبحاث السريرية", "شركات الأدوية ومنظمات التجارب والمختبرات."], ["البرمجيات", "شركات تقنية راسخة وشركات ناشئة من الجامعات."], ["الجامعات والمستشفيات", "ثلاث جامعات كبيرة ومراكزها الطبية."], ["الحكومة", "دوائر ولاية كارولاينا الشمالية في رالي."]],
      tip: "اجعل بحثك يشمل المثلث كله، فرالي ودورهام وكاري وموريسفيل متقاربة ومعظم الناس يفكرون في وظائفها جميعًا.",
      q: "ما الوظائف الأسهل إيجادًا في مثلث الأبحاث؟", a: "الأبحاث السريرية والمختبرات والبرمجيات والرعاية الصحية هي الأكثر تكرارًا. كما توظّف مصانع الأدوية فنيين دون شهادة جامعية.",
    }],
  ["charlotte", "north-carolina", "North Carolina", "Charlotte", "شارلوت", ["Charlotte", "Concord", "Huntersville", "Matthews"],
    {
      intro: "Charlotte is one of the largest banking centres in the United States, and bank operations, risk and technology teams set the pace of hiring. Energy companies, a major airline hub, motorsport and warehousing give people outside finance plenty to look at too.",
      sectors: [["Banking", "Head-office, risk, operations and technology roles."], ["Energy", "Utilities and engineering firms."], ["Aviation & logistics", "A large airline hub and distribution centres."], ["Motorsport", "Racing teams and suppliers north of the city."]],
      tip: "Bank employers screen for exact terms. If you have worked with a regulation, system or audit they list, name it the same way.",
      q: "Can I work in a Charlotte bank without a finance degree?", a: "Yes. Customer service, operations, technology and project roles often accept other backgrounds, and many banks train new staff.",
    },
    {
      intro: "شارلوت من أكبر المراكز المصرفية في الولايات المتحدة، وتحدد فرق العمليات والمخاطر والتقنية في البنوك إيقاع التوظيف فيها. كما تمنح شركات الطاقة ومركز طيران كبير ورياضة السيارات والمستودعات فرصًا كثيرة لمن هم خارج القطاع المالي.",
      sectors: [["المصارف", "وظائف المقر الرئيسي والمخاطر والعمليات والتقنية."], ["الطاقة", "شركات المرافق والهندسة."], ["الطيران واللوجستيات", "مركز طيران كبير ومراكز توزيع."], ["رياضة السيارات", "فرق السباق ومورّدوها شمال المدينة."]],
      tip: "تفرز البنوك الطلبات بمصطلحات محددة، فإن عملت بنظام أو تنظيم أو تدقيق مذكور في الإعلان فاذكره بالاسم نفسه.",
      q: "هل يمكنني العمل في بنك في شارلوت دون شهادة مالية؟", a: "نعم. فوظائف خدمة العملاء والعمليات والتقنية والمشاريع تقبل غالبًا خلفيات أخرى، وتدرّب بنوك كثيرة موظفيها الجدد.",
    }],
  ["san-diego", "california", "California", "San Diego", "سان دييغو", ["San Diego", "Carlsbad", "La Jolla", "Chula Vista", "Oceanside", "Poway"],
    {
      intro: "San Diego combines one of the world's largest naval bases with a dense biotech cluster around La Jolla. Defense contractors, wireless technology, hospitals and tourism fill in the rest, and the Mexican border makes Spanish useful in many jobs.",
      sectors: [["Defense & shipbuilding", "Navy contractors, drones and shipyards."], ["Biotech", "Research labs and drug developers in La Jolla and Torrey Pines."], ["Wireless & electronics", "Chip design and communications companies."], ["Tourism", "Hotels, attractions and conventions."]],
      tip: "Former service members have an advantage with local contractors. Translate military titles into civilian ones on the resume.",
      q: "Is a security clearance needed for jobs in San Diego?", a: "For many defense roles, yes, but not for biotech, healthcare, hospitality or most technology jobs.",
    },
    {
      intro: "تجمع سان دييغو بين واحدة من أكبر القواعد البحرية في العالم وتجمّع كثيف للتقنية الحيوية حول لا هويا. وتكمل المشهد شركات الدفاع والتقنيات اللاسلكية والمستشفيات والسياحة، ويجعل القرب من الحدود المكسيكية اللغة الإسبانية مفيدة في وظائف كثيرة.",
      sectors: [["الدفاع وبناء السفن", "الشركات المتعاقدة مع البحرية والطائرات المسيّرة وأحواض السفن."], ["التقنية الحيوية", "مختبرات الأبحاث ومطوّرو الأدوية في لا هويا وتوري باينز."], ["اللاسلكي والإلكترونيات", "شركات تصميم الرقائق والاتصالات."], ["السياحة", "الفنادق والمعالم والمؤتمرات."]],
      tip: "للعسكريين السابقين أفضلية لدى الشركات المتعاقدة المحلية، فحوّل المسميات العسكرية إلى مدنية في سيرتك.",
      q: "هل يلزم تصريح أمني لوظائف سان دييغو؟", a: "لكثير من وظائف الدفاع نعم، لكن ليس للتقنية الحيوية أو الصحة أو الضيافة أو معظم وظائف التقنية.",
    }],
  ["orlando", "florida", "Florida", "Orlando", "أورلاندو", ["Orlando", "Kissimmee", "Lake Mary", "Winter Park", "Altamonte Springs"],
    {
      intro: "Theme parks and hotels make Orlando one of the easiest places in the country to find hospitality work. Less visible are its simulation and training industry, which serves the military and healthcare, and a medical district at Lake Nona that keeps adding jobs.",
      sectors: [["Theme parks & hotels", "Entry-level to management, with hiring all year."], ["Simulation & training", "Software and engineering for the military and hospitals."], ["Healthcare", "Two large hospital systems and Lake Nona."], ["Conventions", "Events, exhibitions and technical crews."]],
      tip: "Parks and hotels value availability. State the evenings, weekends and holidays you can work.",
      q: "When do Orlando's theme parks hire?", a: "All year, with larger intakes before the spring and summer holidays and again before Christmas.",
    },
    {
      intro: "تجعل المدن الترفيهية والفنادق أورلاندو من أسهل الأماكن في البلاد لإيجاد عمل في الضيافة. وأقل ظهورًا منها صناعة المحاكاة والتدريب التي تخدم الجيش والرعاية الصحية، ومنطقة طبية في ليك نونا تضيف وظائف باستمرار.",
      sectors: [["المدن الترفيهية والفنادق", "من الوظائف الأولى حتى الإدارة، والتوظيف طوال العام."], ["المحاكاة والتدريب", "برمجيات وهندسة للجيش والمستشفيات."], ["الرعاية الصحية", "مجموعتا مستشفيات كبيرتان ومنطقة ليك نونا."], ["المؤتمرات", "الفعاليات والمعارض والفرق التقنية."]],
      tip: "تهتم المدن الترفيهية والفنادق بأوقات توفرك، فاذكر المساء وعطلات الأسبوع والأعياد التي يمكنك العمل فيها.",
      q: "متى توظّف مدن أورلاندو الترفيهية؟", a: "طوال العام، مع دفعات أكبر قبل عطلتي الربيع والصيف ومرة أخرى قبل عيد الميلاد.",
    }],
];
