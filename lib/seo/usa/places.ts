import type { Place, PlaceCopy } from "../places";
import { usCityTerms, usStateTerms } from "@/lib/usLocations";

// "Jobs in <state / city>" pages for AmericaGulfCopilot. Same rules as the Gulf
// ones in ../places.ts: every entry says something true of that place only, and
// no salary figures or legal rules, since those change. States use kind
// "country" (the top level of the jobs section) and cities hang off them.

type Pair = [name: string, note: string];
type Copy = { intro: string; sectors: Pair[]; tip: string; q: string; a: string };

const TIPS = {
  en: [
    "Put your city, state and work authorization near the top if it helps you. Many US applications ask whether you need sponsorship.",
    "Leave out your photo, age and marital status. US employers don't expect them and many prefer not to receive them.",
    "Keep the resume to one page early in your career and two at most after that, and mirror the key skills in the posting.",
  ],
  ar: [
    "اذكر مدينتك وولايتك وتصريح العمل قرب أعلى السيرة إن كان ذلك في صالحك، فكثير من الطلبات في أمريكا تسأل إن كنت تحتاج إلى كفالة تأشيرة.",
    "لا تضع صورتك أو عمرك أو حالتك الاجتماعية، فأصحاب العمل في أمريكا لا يتوقعونها وكثير منهم يفضّل عدم استلامها.",
    "اجعل السيرة صفحة واحدة في بداية مسيرتك وصفحتين كحد أقصى بعد ذلك، واستخدم المهارات الأساسية الواردة في الإعلان.",
  ],
};

function build(name: string, locale: "en" | "ar", c: Copy): PlaceCopy {
  const en = locale === "en";
  return {
    metaTitle: en ? `Jobs in ${name}: Latest Openings & Who's Hiring` : `وظائف في ${name}: أحدث الفرص ومن يوظّف الآن`,
    metaDescription: en
      ? `Browse live job openings in ${name}, see which industries and employers are hiring, and build a resume that gets past applicant tracking systems.`
      : `تصفّح الوظائف الشاغرة في ${name}، وتعرّف على القطاعات والشركات التي توظّف، وأنشئ سيرة ذاتية تتجاوز أنظمة تتبع المتقدمين.`,
    h1: en ? `Jobs in ${name}` : `وظائف في ${name}`,
    intro: [c.intro],
    sectors: c.sectors.map(([n, note]) => ({ name: n, note })),
    tips: [c.tip, ...TIPS[locale]],
    faq: [
      { q: c.q, a: c.a },
      en
        ? { q: `How often are the ${name} listings updated?`, a: "Every day. Openings come from company career pages and job boards, and jobs that are no longer published drop off within about a week." }
        : { q: `كم مرة تُحدَّث وظائف ${name}؟`, a: "يوميًا. تأتي الوظائف من صفحات التوظيف لدى الشركات ومواقع التوظيف، وتختفي الوظائف التي لم تعد منشورة خلال أسبوع تقريبًا." },
      en
        ? { q: `Is it free to search jobs in ${name}?`, a: "Yes. Browsing and building your resume are free. Applying through AmericaGulfCopilot is part of Pro." }
        : { q: `هل البحث عن وظائف في ${name} مجاني؟`, a: "نعم. التصفح وإنشاء السيرة الذاتية مجانيان، أما التقديم عبر AmericaGulfCopilot فهو ضمن اشتراك Pro." },
    ],
  };
}

function state(slug: string, name: string, ar: string, en: Copy, arCopy: Copy): Place {
  return { slug, kind: "country", name: { en: name, ar }, terms: usStateTerms(name.replace(/ State$/, "")), en: build(name, "en", en), ar: build(ar, "ar", arCopy) };
}

function city(slug: string, parent: string | undefined, stateName: string, name: string, ar: string, inFeed: string[], en: Copy, arCopy: Copy): Place {
  return {
    slug, kind: "city", parent, name: { en: name, ar },
    // Washington, D.C. has no state page: some listings name only the district.
    terms: [...inFeed.flatMap((c) => usCityTerms(c, stateName)), ...(parent ? [] : usStateTerms(stateName))],
    en: build(name, "en", en), ar: build(ar, "ar", arCopy),
  };
}

export const USA_PLACES: Place[] = [
  state("california", "California", "كاليفورنيا",
    {
      intro: "California has the largest economy of any US state, and it is several job markets in one: software and biotech around the San Francisco Bay Area, film, aerospace and port logistics in Los Angeles, life sciences and defense in San Diego, and agriculture across the Central Valley. Where you search matters as much as what you search for.",
      sectors: [["Technology", "Software, AI, chips and cloud, centred on the Bay Area."], ["Entertainment & media", "Film, streaming, games and music in Los Angeles."], ["Life sciences", "Biotech and medical devices in South San Francisco and San Diego."], ["Agriculture & food", "Growing, packing and processing in the Central Valley."]],
      tip: "California is wide. Name the metro area you can work in, not just the state, so recruiters can judge your commute.",
      q: "Which part of California is best for tech jobs?", a: "The San Francisco Bay Area has the most employers, followed by Los Angeles and San Diego. Many companies also list hybrid or remote roles open to people elsewhere in the state.",
    },
    {
      intro: "تملك كاليفورنيا أكبر اقتصاد بين الولايات الأمريكية، وهي عدة أسواق عمل في ولاية واحدة: البرمجيات والتقنية الحيوية حول خليج سان فرانسيسكو، والسينما والطيران ولوجستيات الموانئ في لوس أنجلوس، وعلوم الحياة والدفاع في سان دييغو، والزراعة في الوادي الأوسط. ومكان البحث لا يقل أهمية عن مجاله.",
      sectors: [["التقنية", "البرمجيات والذكاء الاصطناعي والرقائق والحوسبة السحابية حول خليج سان فرانسيسكو."], ["الترفيه والإعلام", "السينما والبث والألعاب والموسيقى في لوس أنجلوس."], ["علوم الحياة", "التقنية الحيوية والأجهزة الطبية في جنوب سان فرانسيسكو وسان دييغو."], ["الزراعة والأغذية", "الزراعة والتعبئة والتصنيع في الوادي الأوسط."]],
      tip: "كاليفورنيا واسعة، فاذكر المنطقة التي تستطيع العمل فيها لا الولاية فقط ليقدّر مسؤولو التوظيف مسافة تنقلك.",
      q: "ما أفضل منطقة في كاليفورنيا لوظائف التقنية؟", a: "تضم منطقة خليج سان فرانسيسكو أكبر عدد من أصحاب العمل، تليها لوس أنجلوس وسان دييغو. وتعلن شركات كثيرة أيضًا عن وظائف هجينة أو عن بُعد لسكان بقية الولاية.",
    }),
  state("texas", "Texas", "تكساس",
    {
      intro: "Texas keeps attracting employers, and its big metros specialise: Houston in energy and medicine, Dallas–Fort Worth in finance, logistics and corporate headquarters, Austin in technology, and San Antonio in the military, cybersecurity and healthcare. There is no state income tax, which affects how you compare offers.",
      sectors: [["Energy", "Oil, gas, chemicals and a fast-growing wind and solar industry."], ["Technology", "Software and semiconductors in Austin and north Dallas."], ["Healthcare", "The Texas Medical Center in Houston is among the largest in the world."], ["Logistics", "Trucking, warehousing, airports and Gulf Coast ports."]],
      tip: "Texas metros are hours apart by car. Say which one you live in or would move to.",
      q: "Which Texas city has the most jobs?", a: "Dallas–Fort Worth and Houston are the two largest job markets. Austin is smaller but has more technology roles for its size.",
    },
    {
      intro: "تواصل تكساس جذب أصحاب العمل، ولكل مدينة كبرى فيها تخصص: هيوستن في الطاقة والطب، ودالاس فورت وورث في المال واللوجستيات والمقرات الرئيسية، وأوستن في التقنية، وسان أنطونيو في القطاع العسكري والأمن السيبراني والرعاية الصحية. ولا توجد ضريبة دخل على مستوى الولاية، وهو ما يؤثر في مقارنة العروض.",
      sectors: [["الطاقة", "النفط والغاز والكيماويات وقطاع سريع النمو لطاقة الرياح والشمس."], ["التقنية", "البرمجيات وأشباه الموصلات في أوستن وشمال دالاس."], ["الرعاية الصحية", "مركز تكساس الطبي في هيوستن من الأكبر في العالم."], ["اللوجستيات", "النقل البري والمستودعات والمطارات وموانئ ساحل الخليج."]],
      tip: "تفصل بين مدن تكساس ساعات من القيادة، فاذكر المدينة التي تقيم فيها أو تنوي الانتقال إليها.",
      q: "أي مدينة في تكساس فيها أكثر الوظائف؟", a: "دالاس فورت وورث وهيوستن هما أكبر سوقين للعمل. أما أوستن فأصغر حجمًا لكن نسبة وظائف التقنية فيها أعلى.",
    }),
  state("new-york", "New York", "ولاية نيويورك",
    {
      intro: "New York State is led by New York City, but it isn't only the city. Albany runs on state government and nanotechnology, Rochester on optics and healthcare, Buffalo on banking, manufacturing and medical research, and Long Island on healthcare and aerospace suppliers.",
      sectors: [["Finance & insurance", "Banks, asset managers and insurers, mostly in New York City."], ["Healthcare & education", "Hospital systems and universities across the state."], ["Media & advertising", "Publishing, television and agencies in Manhattan and Brooklyn."], ["Advanced manufacturing", "Semiconductors and optics upstate."]],
      tip: "If you are open to upstate roles as well as the city, say so. Fewer people apply for them.",
      q: "Are there good jobs in New York outside the city?", a: "Yes. Buffalo, Rochester, Syracuse and Albany have steady hiring in healthcare, education, government and manufacturing, usually with a lower cost of living.",
    },
    {
      intro: "تتصدر مدينة نيويورك ولاية نيويورك، لكن الولاية ليست المدينة وحدها. فألباني تعتمد على حكومة الولاية وتقنية النانو، وروتشستر على البصريات والرعاية الصحية، وبوفالو على البنوك والتصنيع والأبحاث الطبية، ولونغ آيلاند على الرعاية الصحية وموردي الطيران.",
      sectors: [["المال والتأمين", "بنوك ومديرو أصول وشركات تأمين معظمها في مدينة نيويورك."], ["الصحة والتعليم", "مجموعات مستشفيات وجامعات في أنحاء الولاية."], ["الإعلام والإعلان", "النشر والتلفزيون والوكالات في مانهاتن وبروكلين."], ["التصنيع المتقدم", "أشباه الموصلات والبصريات في شمال الولاية."]],
      tip: "إن كنت منفتحًا على العمل في شمال الولاية إلى جانب المدينة فاذكر ذلك، فالمتقدمون لتلك الوظائف أقل.",
      q: "هل توجد وظائف جيدة في نيويورك خارج المدينة؟", a: "نعم. تشهد بوفالو وروتشستر وسيراكيوز وألباني توظيفًا مستمرًا في الصحة والتعليم والحكومة والتصنيع، وعادةً بتكلفة معيشة أقل.",
    }),
  state("florida", "Florida", "فلوريدا",
    {
      intro: "Florida's job market follows its people: a growing population needs healthcare, construction, schools and services, while visitors support one of the country's biggest hospitality industries. Miami links US companies with Latin America, Tampa and Jacksonville host financial back offices, and the Space Coast builds and launches rockets.",
      sectors: [["Hospitality & tourism", "Theme parks, hotels, cruise lines and restaurants."], ["Healthcare", "Hospitals and senior care for a large retired population."], ["Construction & real estate", "Homes, roads and commercial building statewide."], ["Aerospace", "Launch, defense and aviation work around Cape Canaveral."]],
      tip: "Spanish is a real advantage in South Florida. List your level even if the posting doesn't ask.",
      q: "Is hiring in Florida seasonal?", a: "Partly. Hotels, restaurants and attractions add staff before winter, their busiest season. Healthcare, logistics and office roles are filled all year.",
    },
    {
      intro: "يتبع سوق العمل في فلوريدا سكانها: فالزيادة السكانية تحتاج إلى رعاية صحية وبناء ومدارس وخدمات، بينما يدعم الزوار واحدًا من أكبر قطاعات الضيافة في البلاد. وتربط ميامي الشركات الأمريكية بأمريكا اللاتينية، وتستضيف تامبا وجاكسونفيل مراكز مالية، ويصنع ساحل الفضاء الصواريخ ويطلقها.",
      sectors: [["الضيافة والسياحة", "المدن الترفيهية والفنادق وخطوط الرحلات البحرية والمطاعم."], ["الرعاية الصحية", "مستشفيات ورعاية لكبار السن لعدد كبير من المتقاعدين."], ["الإنشاءات والعقارات", "مساكن وطرق ومبانٍ تجارية في أنحاء الولاية."], ["الفضاء والطيران", "الإطلاق والدفاع والطيران حول كيب كانافيرال."]],
      tip: "اللغة الإسبانية ميزة حقيقية في جنوب فلوريدا، فاذكر مستواك حتى لو لم يطلبه الإعلان.",
      q: "هل التوظيف في فلوريدا موسمي؟", a: "جزئيًا. تضيف الفنادق والمطاعم والوجهات السياحية موظفين قبل الشتاء، وهو موسمها الأكثر ازدحامًا. أما الصحة واللوجستيات والوظائف المكتبية فتوظّف طوال العام.",
    }),
  state("illinois", "Illinois", "إلينوي",
    {
      intro: "Most Illinois hiring happens in and around Chicago, a centre for trading, consulting, food companies and freight. Outside it, Peoria and the Quad Cities depend on heavy equipment, Champaign on its university and research park, and Springfield on state government.",
      sectors: [["Finance & trading", "Exchanges, banks and insurers in Chicago and Bloomington."], ["Transport & logistics", "Railways, O'Hare airport and large warehouse parks."], ["Food & consumer goods", "Headquarters and plants of national brands."], ["Manufacturing", "Machinery, metals and chemicals across the state."]],
      tip: "Many \"Chicago\" jobs are in suburbs such as Schaumburg, Naperville or Oak Brook. Check the address before you apply.",
      q: "What industries hire most in Illinois?", a: "Healthcare, professional services, logistics, finance and manufacturing are the steadiest, with the widest choice around Chicago.",
    },
    {
      intro: "يتركز معظم التوظيف في إلينوي في شيكاغو وما حولها، وهي مركز للتداول والاستشارات وشركات الأغذية والشحن. وخارجها تعتمد بيوريا والمدن الأربع على المعدات الثقيلة، وشامبين على جامعتها ومجمع الأبحاث، وسبرينغفيلد على حكومة الولاية.",
      sectors: [["المال والتداول", "بورصات وبنوك وشركات تأمين في شيكاغو وبلومنغتون."], ["النقل واللوجستيات", "السكك الحديدية ومطار أوهير ومجمعات مستودعات كبيرة."], ["الأغذية والسلع الاستهلاكية", "مقرات ومصانع لعلامات وطنية."], ["التصنيع", "الآلات والمعادن والكيماويات في أنحاء الولاية."]],
      tip: "كثير من وظائف «شيكاغو» تقع في ضواحٍ مثل شومبورغ ونيبرفيل وأوك بروك، فتحقق من العنوان قبل التقديم.",
      q: "ما القطاعات الأكثر توظيفًا في إلينوي؟", a: "الرعاية الصحية والخدمات المهنية واللوجستيات والمال والتصنيع هي الأكثر استقرارًا، مع أوسع الخيارات حول شيكاغو.",
    }),
  state("washington", "Washington State", "ولاية واشنطن",
    {
      intro: "Washington State combines cloud and software around Seattle and Redmond with aircraft manufacturing in Everett and Renton, ports in Seattle and Tacoma, and farming east of the Cascades. Don't confuse it with Washington, D.C., on the other side of the country.",
      sectors: [["Software & cloud", "Some of the world's largest technology employers and many start-ups."], ["Aerospace", "Aircraft assembly and hundreds of suppliers."], ["Trade & ports", "Container shipping, warehousing and seafood."], ["Agriculture", "Apples, wheat and wine in central and eastern Washington."]],
      tip: "Write \"Washington State\" or \"WA\" on your resume so nobody mistakes it for Washington, D.C.",
      q: "Do I have to live in Seattle to work in Washington State?", a: "No. Bellevue, Redmond, Tacoma, Everett, Spokane and Vancouver (WA) all have significant employers, and many office roles are hybrid.",
    },
    {
      intro: "تجمع ولاية واشنطن بين الحوسبة السحابية والبرمجيات حول سياتل وريدموند، وصناعة الطائرات في إيفريت ورينتون، والموانئ في سياتل وتاكوما، والزراعة شرق جبال كاسكيد. ولا تخلط بينها وبين العاصمة واشنطن في الجهة الأخرى من البلاد.",
      sectors: [["البرمجيات والسحابة", "بعض أكبر شركات التقنية في العالم وشركات ناشئة كثيرة."], ["الطيران", "تجميع الطائرات ومئات الموردين."], ["التجارة والموانئ", "شحن الحاويات والمستودعات والمأكولات البحرية."], ["الزراعة", "التفاح والقمح والعنب في وسط الولاية وشرقها."]],
      tip: "اكتب «Washington State» أو «WA» في سيرتك حتى لا يظنها أحد العاصمة واشنطن.",
      q: "هل يجب أن أسكن في سياتل للعمل في ولاية واشنطن؟", a: "لا. ففي بلفيو وريدموند وتاكوما وإيفريت وسبوكان وفانكوفر (WA) أصحاب عمل كبار، وكثير من الوظائف المكتبية هجين.",
    }),
  state("massachusetts", "Massachusetts", "ماساتشوستس",
    {
      intro: "Massachusetts hires for knowledge: teaching hospitals, universities, biotech labs, robotics and investment firms are packed into Greater Boston, with more research and manufacturing in Worcester and along Route 128. Degrees and certifications tend to carry more weight here than in most states.",
      sectors: [["Biotech & pharma", "One of the world's densest clusters, around Cambridge."], ["Healthcare", "Large teaching hospitals and research institutes."], ["Education", "Dozens of colleges and universities."], ["Finance", "Asset management and insurance in Boston."]],
      tip: "For lab and hospital roles, list techniques, instruments and licences by name. Recruiters search for them.",
      q: "Do I need a science degree to work in Massachusetts biotech?", a: "Not for every job. Manufacturing, quality, facilities, HR, finance and clinical operations teams all hire people without a research background.",
    },
    {
      intro: "توظّف ماساتشوستس أصحاب المعرفة: فالمستشفيات التعليمية والجامعات ومختبرات التقنية الحيوية والروبوتات وشركات الاستثمار تتجمع في بوسطن الكبرى، مع مزيد من الأبحاث والتصنيع في ووستر وعلى طريق 128. وللشهادات الأكاديمية والمهنية وزن أكبر هنا من معظم الولايات.",
      sectors: [["التقنية الحيوية والأدوية", "من أكثف التجمعات في العالم حول كامبريدج."], ["الرعاية الصحية", "مستشفيات تعليمية كبيرة ومعاهد أبحاث."], ["التعليم", "عشرات الكليات والجامعات."], ["المال", "إدارة الأصول والتأمين في بوسطن."]],
      tip: "في وظائف المختبرات والمستشفيات اذكر التقنيات والأجهزة والتراخيص بأسمائها، فمسؤولو التوظيف يبحثون عنها.",
      q: "هل أحتاج إلى شهادة علمية للعمل في التقنية الحيوية في ماساتشوستس؟", a: "ليس لكل وظيفة. ففرق التصنيع والجودة والمرافق والموارد البشرية والمالية والعمليات السريرية توظّف أشخاصًا من دون خلفية بحثية.",
    }),
  state("georgia", "Georgia", "ولاية جورجيا",
    {
      intro: "Georgia is the business hub of the Southeast. Atlanta has corporate headquarters, payment technology and the world's busiest passenger airport, Savannah has one of the country's fastest-growing container ports, and film studios, car and battery plants have spread across the state.",
      sectors: [["Logistics & aviation", "The airport, Savannah's port and national distribution centres."], ["Payments & fintech", "A long-established cluster in Atlanta."], ["Film & television", "Studios and production crews around Atlanta."], ["Automotive & batteries", "Assembly plants and suppliers."]],
      tip: "Metro Atlanta traffic is heavy. Mention which side of the city you live on for on-site roles.",
      q: "What kinds of jobs is Georgia known for?", a: "Logistics, aviation, payment technology, film production, healthcare and manufacturing are the areas where the state stands out.",
    },
    {
      intro: "جورجيا هي مركز الأعمال في جنوب شرق الولايات المتحدة. ففي أتلانتا مقرات شركات كبرى وتقنيات المدفوعات وأكثر مطارات العالم ازدحامًا بالركاب، وفي سافانا واحد من أسرع موانئ الحاويات نموًا في البلاد، كما انتشرت استوديوهات التصوير ومصانع السيارات والبطاريات في الولاية.",
      sectors: [["اللوجستيات والطيران", "المطار وميناء سافانا ومراكز توزيع وطنية."], ["المدفوعات والتقنية المالية", "تجمع راسخ في أتلانتا."], ["السينما والتلفزيون", "استوديوهات وفرق إنتاج حول أتلانتا."], ["السيارات والبطاريات", "مصانع تجميع وموردون."]],
      tip: "ازدحام أتلانتا شديد، فاذكر الجهة التي تسكنها من المدينة في الوظائف الحضورية.",
      q: "بأي وظائف تشتهر جورجيا؟", a: "تتميز الولاية في اللوجستيات والطيران وتقنيات المدفوعات والإنتاج السينمائي والرعاية الصحية والتصنيع.",
    }),
  state("north-carolina", "North Carolina", "كارولاينا الشمالية",
    {
      intro: "North Carolina has two strong centres. Charlotte is one of the largest banking cities in the country, and the Research Triangle of Raleigh, Durham and Chapel Hill brings together universities, drug makers and software firms. Greensboro, Winston-Salem and Asheville add manufacturing, healthcare and tourism.",
      sectors: [["Banking", "Head offices and operations centres in Charlotte."], ["Life sciences", "Research and drug manufacturing in the Triangle."], ["Technology", "Software, cloud and hardware around Raleigh and Durham."], ["Manufacturing", "Aircraft parts, furniture, food and textiles."]],
      tip: "Decide between Charlotte and the Triangle early. They are over two hours apart and hire for different skills.",
      q: "Is Charlotte or Raleigh better for jobs?", a: "Charlotte suits banking, energy and corporate roles. Raleigh–Durham suits technology, research and pharmaceuticals.",
    },
    {
      intro: "لدى كارولاينا الشمالية مركزان قويان. فشارلوت من أكبر المدن المصرفية في البلاد، ومثلث الأبحاث الذي يضم رالي ودورهام وتشابل هيل يجمع الجامعات وشركات الأدوية والبرمجيات. وتضيف غرينزبورو ووينستون سالم وآشفيل التصنيع والرعاية الصحية والسياحة.",
      sectors: [["البنوك", "مقرات رئيسية ومراكز عمليات في شارلوت."], ["علوم الحياة", "الأبحاث وتصنيع الأدوية في مثلث الأبحاث."], ["التقنية", "البرمجيات والسحابة والأجهزة حول رالي ودورهام."], ["التصنيع", "أجزاء الطائرات والأثاث والأغذية والمنسوجات."]],
      tip: "احسم بين شارلوت ومثلث الأبحاث مبكرًا، فبينهما أكثر من ساعتين بالسيارة ويوظّفان مهارات مختلفة.",
      q: "أيهما أفضل للوظائف: شارلوت أم رالي؟", a: "تناسب شارلوت البنوك والطاقة ووظائف الشركات، بينما تناسب رالي ودورهام التقنية والأبحاث والأدوية.",
    }),
  state("pennsylvania", "Pennsylvania", "بنسلفانيا",
    {
      intro: "Pennsylvania has a big city at each end. Philadelphia is strong in hospitals, universities and gene therapy, while Pittsburgh has moved from steel to robotics, healthcare and software. Between them, the Lehigh Valley and Harrisburg have become major warehouse and distribution areas for the Northeast.",
      sectors: [["Healthcare & education", "The largest employers in both big cities."], ["Life sciences", "Cell and gene therapy around Philadelphia."], ["Robotics & AI", "Research and start-ups in Pittsburgh."], ["Warehousing", "Distribution centres in the Lehigh Valley and central Pennsylvania."]],
      tip: "Warehouse and transport employers here hire quickly. Have your licences, shift availability and start date ready.",
      q: "Are Philadelphia and Pittsburgh one job market?", a: "No. They are about five hours apart by car and have different employers, so search each one separately.",
    },
    {
      intro: "في بنسلفانيا مدينة كبرى عند كل طرف. ففيلادلفيا قوية في المستشفيات والجامعات والعلاج الجيني، بينما انتقلت بيتسبرغ من الصلب إلى الروبوتات والرعاية الصحية والبرمجيات. وبينهما أصبح وادي ليهاي وهاريسبرغ من أهم مناطق المستودعات والتوزيع في شمال شرق البلاد.",
      sectors: [["الصحة والتعليم", "أكبر أصحاب العمل في المدينتين."], ["علوم الحياة", "العلاج الخلوي والجيني حول فيلادلفيا."], ["الروبوتات والذكاء الاصطناعي", "أبحاث وشركات ناشئة في بيتسبرغ."], ["المستودعات", "مراكز توزيع في وادي ليهاي ووسط الولاية."]],
      tip: "توظّف شركات المستودعات والنقل هنا بسرعة، فجهّز رخصك وأوقات المناوبات المناسبة لك وتاريخ البدء.",
      q: "هل فيلادلفيا وبيتسبرغ سوق عمل واحد؟", a: "لا. تفصل بينهما خمس ساعات تقريبًا بالسيارة وأصحاب العمل مختلفون، فابحث في كل منهما على حدة.",
    }),
  state("colorado", "Colorado", "كولورادو",
    {
      intro: "Colorado's hiring runs along the Front Range, from Fort Collins through Boulder and Denver to Colorado Springs. Aerospace and defense, software, outdoor brands and healthcare lead, and mountain resorts add thousands of seasonal jobs every winter.",
      sectors: [["Aerospace & defense", "Satellites and military programmes in Denver, Boulder and Colorado Springs."], ["Technology", "Software and telecoms in Denver and Boulder."], ["Tourism", "Ski resorts, hotels and outdoor recreation."], ["Energy", "Oil, gas and renewables."]],
      tip: "Defense roles may require US citizenship or a clearance. Read that line before you spend time on the application.",
      q: "When do Colorado ski resorts hire?", a: "Mostly in late summer and autumn for the winter season. Some offer housing, so ask early.",
    },
    {
      intro: "يمتد التوظيف في كولورادو على طول فرونت رينج، من فورت كولينز مرورًا ببولدر ودنفر إلى كولورادو سبرينغز. ويتصدره الفضاء والدفاع والبرمجيات وعلامات الأنشطة الخارجية والرعاية الصحية، وتضيف المنتجعات الجبلية آلاف الوظائف الموسمية كل شتاء.",
      sectors: [["الفضاء والدفاع", "أقمار صناعية وبرامج عسكرية في دنفر وبولدر وكولورادو سبرينغز."], ["التقنية", "البرمجيات والاتصالات في دنفر وبولدر."], ["السياحة", "منتجعات التزلج والفنادق والأنشطة الخارجية."], ["الطاقة", "النفط والغاز والطاقة المتجددة."]],
      tip: "قد تتطلب وظائف الدفاع الجنسية الأمريكية أو تصريحًا أمنيًا، فاقرأ هذا الشرط قبل أن تصرف وقتك على الطلب.",
      q: "متى توظّف منتجعات التزلج في كولورادو؟", a: "غالبًا في أواخر الصيف والخريف لموسم الشتاء. ويوفّر بعضها السكن، فاسأل مبكرًا.",
    }),
  state("virginia", "Virginia", "فرجينيا",
    {
      intro: "Northern Virginia, next to Washington, D.C., is one of the country's main hubs for government contracting, cybersecurity and data centres. Richmond adds banking and law, and Hampton Roads has the world's largest naval base along with shipbuilding and a busy port.",
      sectors: [["Government contracting", "Consulting, defense and IT services in Northern Virginia."], ["Data centres & cloud", "One of the largest concentrations in the world, in Loudoun County."], ["Shipbuilding & maritime", "Newport News, Norfolk and the port."], ["Finance", "Card, bank and insurance operations in Richmond and McLean."]],
      tip: "If you hold an active security clearance, put the level at the top of your resume. It is the first filter for many jobs here.",
      q: "Can I work in government contracting without a clearance?", a: "Sometimes. Some contractors hire first and sponsor the clearance, which generally requires US citizenship. Civilian-agency work often doesn't need one.",
    },
    {
      intro: "شمال فرجينيا المجاور للعاصمة واشنطن من أهم مراكز البلاد للمقاولات الحكومية والأمن السيبراني ومراكز البيانات. وتضيف ريتشموند البنوك والقانون، بينما تضم هامبتون رودز أكبر قاعدة بحرية في العالم إلى جانب بناء السفن وميناء نشط.",
      sectors: [["المقاولات الحكومية", "الاستشارات والدفاع وخدمات التقنية في شمال فرجينيا."], ["مراكز البيانات والسحابة", "من أكبر التجمعات في العالم في مقاطعة لودون."], ["بناء السفن والملاحة", "نيوبورت نيوز ونورفولك والميناء."], ["المال", "عمليات البطاقات والبنوك والتأمين في ريتشموند وماكلين."]],
      tip: "إن كان لديك تصريح أمني ساري فضع مستواه في أعلى سيرتك، فهو أول معيار فرز لكثير من الوظائف هنا.",
      q: "هل يمكنني العمل في المقاولات الحكومية من دون تصريح أمني؟", a: "أحيانًا. فبعض الشركات توظّف أولًا ثم ترعى طلب التصريح الذي يتطلب عمومًا الجنسية الأمريكية، وكثير من أعمال الوكالات المدنية لا يحتاج إليه.",
    }),

  city("new-york-city", "new-york", "New York", "New York City", "مدينة نيويورك", ["New York", "New York City", "Brooklyn", "Manhattan", "Queens", "Bronx"],
    {
      intro: "New York City hires in almost every field, but finance, media, fashion, healthcare, law and technology stand out. Competition is strong, so a targeted application to a smaller firm often gets further than a hundred quick ones to famous names.",
      sectors: [["Finance", "Banks, hedge funds and fintech, from Wall Street to Midtown."], ["Media & advertising", "Publishers, broadcasters and agencies."], ["Healthcare", "Some of the largest hospital systems in the country."], ["Technology", "Major engineering offices and a deep start-up scene."]],
      tip: "New York City postings generally show a pay range. Use it to decide what to apply for before you invest time.",
      q: "Do I need to live in New York City to work there?", a: "No. Many people commute from New Jersey, Connecticut, Westchester and Long Island, and many offices are hybrid.",
    },
    {
      intro: "توظّف مدينة نيويورك في كل المجالات تقريبًا، لكن المال والإعلام والأزياء والصحة والقانون والتقنية تبرز فيها. والمنافسة قوية، لذا كثيرًا ما يحقق طلب موجّه إلى شركة أصغر أكثر مما تحققه مئة طلب سريع لأسماء مشهورة.",
      sectors: [["المال", "بنوك وصناديق تحوط وتقنية مالية من وول ستريت إلى ميدتاون."], ["الإعلام والإعلان", "دور نشر ومحطات بث ووكالات."], ["الرعاية الصحية", "بعض أكبر مجموعات المستشفيات في البلاد."], ["التقنية", "مكاتب هندسية كبرى ومشهد واسع للشركات الناشئة."]],
      tip: "تعرض إعلانات الوظائف في مدينة نيويورك عمومًا نطاق الراتب، فاستخدمه لتقرر ما تتقدم له قبل أن تستثمر وقتك.",
      q: "هل يجب أن أسكن في مدينة نيويورك لأعمل فيها؟", a: "لا. يتنقل كثيرون من نيوجيرسي وكونيتيكت ووستشستر ولونغ آيلاند، وكثير من المكاتب يعمل بنظام هجين.",
    }),
  city("san-francisco", "california", "California", "San Francisco", "سان فرانسيسكو", ["San Francisco", "South San Francisco"],
    {
      intro: "San Francisco is the centre of the AI and software industry, and start-ups here hire for sales, design, operations and support as well as engineering. Hospitals, tourism, law and climate technology round out the market.",
      sectors: [["AI & software", "Research labs, start-ups and large platforms."], ["Biotech", "Laboratories and drug makers in South San Francisco."], ["Professional services", "Law, venture capital and consulting."], ["Hospitality", "Hotels, restaurants and conferences."]],
      tip: "At start-ups, show something you built or improved. A short link beats a long list of duties.",
      q: "Are San Francisco jobs only for engineers?", a: "No. Technology companies hire large sales, marketing, finance, recruiting and customer teams, and healthcare and hospitality are big employers too.",
    },
    {
      intro: "سان فرانسيسكو هي مركز صناعة الذكاء الاصطناعي والبرمجيات، وتوظّف الشركات الناشئة فيها في المبيعات والتصميم والعمليات والدعم إضافة إلى الهندسة. وتكمل المستشفيات والسياحة والقانون وتقنيات المناخ السوق.",
      sectors: [["الذكاء الاصطناعي والبرمجيات", "مختبرات أبحاث وشركات ناشئة ومنصات كبرى."], ["التقنية الحيوية", "مختبرات وشركات أدوية في جنوب سان فرانسيسكو."], ["الخدمات المهنية", "القانون ورأس المال الجريء والاستشارات."], ["الضيافة", "الفنادق والمطاعم والمؤتمرات."]],
      tip: "في الشركات الناشئة اعرض شيئًا بنيته أو حسّنته، فرابط قصير أفضل من قائمة مهام طويلة.",
      q: "هل وظائف سان فرانسيسكو للمهندسين فقط؟", a: "لا. توظّف شركات التقنية فرقًا كبيرة في المبيعات والتسويق والمالية والاستقطاب وخدمة العملاء، كما أن الصحة والضيافة من أكبر أصحاب العمل.",
    }),
  city("los-angeles", "california", "California", "Los Angeles", "لوس أنجلوس", ["Los Angeles", "Santa Monica", "Burbank", "Culver City", "Long Beach", "El Segundo", "Hawthorne"],
    {
      intro: "Los Angeles is best known for entertainment, yet trade, aerospace, healthcare and fashion employ far more people. The ports of Los Angeles and Long Beach are the busiest in the country, and new space and defense companies have clustered around El Segundo and Hawthorne.",
      sectors: [["Entertainment", "Studios, streaming, games and post-production."], ["Trade & logistics", "The ports, freight forwarding and warehouses."], ["Aerospace", "Rockets, satellites and drones."], ["Healthcare", "Hospitals and clinics across the county."]],
      tip: "Creative roles in Los Angeles are judged on a reel or portfolio. Put the link in the first lines of your resume.",
      q: "Is a car necessary to work in Los Angeles?", a: "For many jobs, yes. Check the location and the transit options first, because the county is very spread out.",
    },
    {
      intro: "تشتهر لوس أنجلوس بالترفيه، لكن التجارة والفضاء والصحة والأزياء توظّف أعدادًا أكبر بكثير. وميناءا لوس أنجلوس ولونغ بيتش هما الأكثر ازدحامًا في البلاد، وقد تجمعت شركات فضاء ودفاع جديدة حول إل سيغوندو وهوثورن.",
      sectors: [["الترفيه", "الاستوديوهات والبث والألعاب وما بعد الإنتاج."], ["التجارة واللوجستيات", "الموانئ والشحن والمستودعات."], ["الفضاء والطيران", "الصواريخ والأقمار الصناعية والطائرات المسيّرة."], ["الرعاية الصحية", "مستشفيات وعيادات في أنحاء المقاطعة."]],
      tip: "تُقيَّم الوظائف الإبداعية في لوس أنجلوس بنماذج الأعمال، فضع الرابط في الأسطر الأولى من سيرتك.",
      q: "هل السيارة ضرورية للعمل في لوس أنجلوس؟", a: "لكثير من الوظائف نعم. تحقق من الموقع وخيارات النقل العام أولًا، فالمقاطعة شديدة الاتساع.",
    }),
  city("seattle", "washington", "Washington", "Seattle", "سياتل", ["Seattle", "Bellevue", "Redmond", "Kirkland"],
    {
      intro: "Seattle and its neighbours Bellevue and Redmond are home to major cloud, e-commerce and software companies. Global health research, aircraft suppliers, coffee and retail brands and a working port give the area more variety than its tech reputation suggests.",
      sectors: [["Cloud & e-commerce", "Global headquarters and engineering centres."], ["Global health", "Research institutes, foundations and hospitals."], ["Retail & consumer brands", "Several national chains started here."], ["Maritime", "Shipping, fishing and cruise operations."]],
      tip: "Large tech employers here use structured interviews. Prepare short stories with a situation, an action and a measurable result.",
      q: "Which cities count as the Seattle job market?", a: "Seattle, Bellevue, Redmond and Kirkland are usually treated as one market, linked by bridges and light rail.",
    },
    {
      intro: "تضم سياتل وجارتاها بلفيو وريدموند شركات كبرى في السحابة والتجارة الإلكترونية والبرمجيات. وتمنحها أبحاث الصحة العالمية وموردو الطائرات وعلامات القهوة والتجزئة وميناؤها النشط تنوعًا أكبر مما توحي به سمعتها التقنية.",
      sectors: [["السحابة والتجارة الإلكترونية", "مقرات عالمية ومراكز هندسية."], ["الصحة العالمية", "معاهد أبحاث ومؤسسات ومستشفيات."], ["التجزئة والعلامات الاستهلاكية", "انطلقت من هنا عدة سلاسل وطنية."], ["الملاحة", "الشحن والصيد والرحلات البحرية."]],
      tip: "تستخدم شركات التقنية الكبرى هنا مقابلات منظمة، فجهّز قصصًا قصيرة تتضمن الموقف والإجراء ونتيجة قابلة للقياس.",
      q: "ما المدن التي يشملها سوق عمل سياتل؟", a: "تُعامل سياتل وبلفيو وريدموند وكيركلاند عادةً كسوق واحد تربطه الجسور والقطار الخفيف.",
    }),
  city("austin", "texas", "Texas", "Austin", "أوستن", ["Austin", "Round Rock", "Cedar Park"],
    {
      intro: "Austin grew from a university and state-government town into one of the country's main technology cities, with chip design, electric vehicles and software alongside music and festivals. Employers range from global manufacturers to ten-person start-ups.",
      sectors: [["Semiconductors & hardware", "Chip design and fabrication in and around the city."], ["Software", "Regional headquarters and start-ups."], ["Government & education", "The state capital and a large public university."], ["Live events & hospitality", "Music venues, festivals and restaurants."]],
      tip: "Local meetups matter in Austin. Mention community or open-source work, and message the team after you apply.",
      q: "Is Austin only a tech city?", a: "No. State government, the university, healthcare, construction and hospitality employ more people than software does.",
    },
    {
      intro: "تحولت أوستن من مدينة جامعية وعاصمة ولاية إلى إحدى أهم مدن التقنية في البلاد، بتصميم الرقائق والسيارات الكهربائية والبرمجيات إلى جانب الموسيقى والمهرجانات. ويتنوع أصحاب العمل بين مصنّعين عالميين وشركات ناشئة من عشرة أشخاص.",
      sectors: [["أشباه الموصلات والأجهزة", "تصميم الرقائق وتصنيعها في المدينة وحولها."], ["البرمجيات", "مقرات إقليمية وشركات ناشئة."], ["الحكومة والتعليم", "عاصمة الولاية وجامعة حكومية كبيرة."], ["الفعاليات والضيافة", "قاعات الموسيقى والمهرجانات والمطاعم."]],
      tip: "للقاءات المحلية أهمية في أوستن، فاذكر مشاركاتك المجتمعية أو مفتوحة المصدر وراسل الفريق بعد التقديم.",
      q: "هل أوستن مدينة تقنية فقط؟", a: "لا. فحكومة الولاية والجامعة والصحة والإنشاءات والضيافة توظّف أعدادًا أكبر من البرمجيات.",
    }),
  city("houston", "texas", "Texas", "Houston", "هيوستن", ["Houston", "The Woodlands", "Sugar Land"],
    {
      intro: "Houston is the energy capital of the United States and home to the Texas Medical Center, NASA's Johnson Space Center and one of the busiest ports in the country. It is also among the most international US cities, so multilingual candidates are welcome in many roles.",
      sectors: [["Energy", "Oil and gas, chemicals, pipelines and low-carbon projects."], ["Healthcare", "Hospitals and research in the Texas Medical Center."], ["Port & trade", "Shipping, customs and industrial supply."], ["Aerospace", "Space programmes and contractors in Clear Lake."]],
      tip: "Gulf energy experience transfers well to Houston. Name the operators, project sizes and standards you worked with.",
      q: "Does Gulf oil and gas experience count in Houston?", a: "Yes. Many Houston companies run projects in the Middle East and recognise the same international standards. You still need the right to work in the US.",
    },
    {
      intro: "هيوستن هي عاصمة الطاقة في الولايات المتحدة، وفيها مركز تكساس الطبي ومركز جونسون للفضاء التابع لناسا وأحد أكثر موانئ البلاد نشاطًا. وهي أيضًا من أكثر المدن الأمريكية تنوعًا، لذا يُرحَّب بمتعددي اللغات في وظائف كثيرة.",
      sectors: [["الطاقة", "النفط والغاز والكيماويات وخطوط الأنابيب ومشاريع منخفضة الكربون."], ["الرعاية الصحية", "مستشفيات وأبحاث في مركز تكساس الطبي."], ["الميناء والتجارة", "الشحن والجمارك والتوريد الصناعي."], ["الفضاء", "برامج فضائية ومقاولون في كلير ليك."]],
      tip: "تنتقل خبرة الطاقة في الخليج جيدًا إلى هيوستن، فاذكر الشركات المشغّلة وحجم المشاريع والمعايير التي عملت بها.",
      q: "هل تُحتسب خبرة النفط والغاز في الخليج في هيوستن؟", a: "نعم. تدير شركات كثيرة في هيوستن مشاريع في الشرق الأوسط وتعرف المعايير الدولية نفسها. لكنك تحتاج إلى حق العمل في الولايات المتحدة.",
    }),
  city("dallas", "texas", "Texas", "Dallas", "دالاس", ["Dallas", "Fort Worth", "Plano", "Irving", "Frisco", "Richardson"],
    {
      intro: "Dallas–Fort Worth has become a favourite for corporate relocations, with head offices in Plano, Irving and Frisco as well as downtown. Finance, telecoms, airlines, logistics and defense give the area one of the most balanced job markets in the country.",
      sectors: [["Corporate headquarters", "Finance, HR, legal and technology teams for national companies."], ["Aviation & logistics", "Two major airports and large distribution parks."], ["Telecoms & technology", "The Richardson and Plano corridor."], ["Defense", "Aircraft and electronics in Fort Worth and Grand Prairie."]],
      tip: "Search by suburb too. Many large employers list Plano, Irving or Frisco rather than Dallas.",
      q: "Are Dallas and Fort Worth one job market?", a: "Broadly, yes, but the cities are about 30 miles apart and rush hour is slow. Check the exact office address.",
    },
    {
      intro: "أصبحت منطقة دالاس فورت وورث وجهة مفضلة لانتقال الشركات، بمقرات رئيسية في بلانو وإيرفينغ وفريسكو إضافة إلى وسط المدينة. ويمنحها المال والاتصالات والطيران واللوجستيات والدفاع أحد أكثر أسواق العمل توازنًا في البلاد.",
      sectors: [["المقرات الرئيسية", "فرق المالية والموارد البشرية والقانون والتقنية لشركات وطنية."], ["الطيران واللوجستيات", "مطاران رئيسيان ومجمعات توزيع كبيرة."], ["الاتصالات والتقنية", "ممر ريتشاردسون وبلانو."], ["الدفاع", "الطائرات والإلكترونيات في فورت وورث وغراند بريري."]],
      tip: "ابحث باسم الضاحية أيضًا، فكثير من الشركات الكبرى يذكر بلانو أو إيرفينغ أو فريسكو بدل دالاس.",
      q: "هل دالاس وفورت وورث سوق عمل واحد؟", a: "نعم إلى حد كبير، لكن بينهما نحو 30 ميلًا والازدحام بطيء في الذروة، فتحقق من عنوان المكتب بدقة.",
    }),
  city("chicago", "illinois", "Illinois", "Chicago", "شيكاغو", ["Chicago", "Evanston", "Schaumburg", "Naperville", "Oak Brook"],
    {
      intro: "Chicago has one of the most diverse economies of any US city: trading firms and exchanges, consulting, food brands, airlines, hospitals and universities, with no single industry in control. That makes it a good place to change field without changing city.",
      sectors: [["Trading & finance", "Exchanges, trading firms and banks in the Loop."], ["Consulting & professional services", "Regional and national offices."], ["Food & consumer brands", "Headquarters, product development and marketing."], ["Healthcare & education", "Teaching hospitals and universities."]],
      tip: "If you are changing industry, open with the transferable results. Chicago employers are used to career movers.",
      q: "What is Chicago's biggest industry?", a: "No single one dominates. Finance, professional services, healthcare, transport and food are all major employers.",
    },
    {
      intro: "لدى شيكاغو أحد أكثر الاقتصادات تنوعًا بين المدن الأمريكية: شركات تداول وبورصات واستشارات وعلامات غذائية وطيران ومستشفيات وجامعات، من دون هيمنة قطاع واحد. وهذا يجعلها مكانًا مناسبًا لتغيير المجال من دون تغيير المدينة.",
      sectors: [["التداول والمال", "بورصات وشركات تداول وبنوك في وسط المدينة."], ["الاستشارات والخدمات المهنية", "مكاتب إقليمية ووطنية."], ["الأغذية والعلامات الاستهلاكية", "مقرات وتطوير منتجات وتسويق."], ["الصحة والتعليم", "مستشفيات تعليمية وجامعات."]],
      tip: "إن كنت تغيّر مجالك فابدأ بالنتائج القابلة للنقل، فأصحاب العمل في شيكاغو معتادون على من يغيّرون مسارهم.",
      q: "ما أكبر قطاع في شيكاغو؟", a: "لا يهيمن قطاع واحد. فالمال والخدمات المهنية والصحة والنقل والأغذية كلها من كبار أصحاب العمل.",
    }),
  city("boston", "massachusetts", "Massachusetts", "Boston", "بوسطن", ["Boston", "Cambridge", "Somerville", "Waltham"],
    {
      intro: "Boston and Cambridge combine world-famous universities with teaching hospitals, biotech companies, robotics labs and investment houses. Many employers sit within a few subway stops of each other, which makes in-person networking unusually easy.",
      sectors: [["Biotech", "Kendall Square and the Seaport."], ["Hospitals & research", "Clinical, laboratory and administrative roles."], ["Robotics & software", "University spin-outs and established firms."], ["Asset management", "Long-established investment companies."]],
      tip: "Universities and hospitals post on their own sites and can take weeks to reply. Apply early and follow up politely.",
      q: "Is Boston a good city for new graduates?", a: "Yes, there are many entry-level roles in research, healthcare and technology, though you compete with graduates of dozens of local colleges.",
    },
    {
      intro: "تجمع بوسطن وكامبريدج بين جامعات شهيرة عالميًا ومستشفيات تعليمية وشركات تقنية حيوية ومختبرات روبوتات وبيوت استثمار. ويقع كثير من أصحاب العمل على بُعد محطات قليلة بالمترو، ما يجعل التعارف المهني وجهًا لوجه سهلًا.",
      sectors: [["التقنية الحيوية", "كيندال سكوير ومنطقة سيبورت."], ["المستشفيات والأبحاث", "وظائف سريرية ومخبرية وإدارية."], ["الروبوتات والبرمجيات", "شركات منبثقة عن الجامعات وأخرى راسخة."], ["إدارة الأصول", "شركات استثمار عريقة."]],
      tip: "تنشر الجامعات والمستشفيات وظائفها في مواقعها وقد يستغرق ردها أسابيع، فقدّم مبكرًا وتابع بلباقة.",
      q: "هل بوسطن مدينة جيدة لحديثي التخرج؟", a: "نعم، ففيها وظائف كثيرة للمبتدئين في الأبحاث والصحة والتقنية، لكنك ستنافس خريجي عشرات الكليات المحلية.",
    }),
  city("atlanta", "georgia", "Georgia", "Atlanta", "أتلانتا", ["Atlanta", "Alpharetta", "Sandy Springs", "Marietta"],
    {
      intro: "Atlanta is the Southeast's corporate centre, with national headquarters in beverages, delivery, home improvement and airlines, a large payments industry and a busy film scene. Its historically Black universities and strong professional networks shape hiring across the city.",
      sectors: [["Corporate headquarters", "Marketing, finance, supply chain and technology."], ["Fintech", "Payment processing and banking software."], ["Film & media", "Studios, sets and post-production."], ["Public health", "National health agencies and hospitals."]],
      tip: "Alumni and professional associations are active here. A referral can matter more than a perfect cover letter.",
      q: "Which Atlanta suburbs have the most office jobs?", a: "Alpharetta, Sandy Springs, Dunwoody and Marietta have large office districts, alongside Midtown, Buckhead and Downtown.",
    },
    {
      intro: "أتلانتا هي المركز المؤسسي لجنوب شرق البلاد، بمقرات وطنية في المشروبات والتوصيل ومستلزمات المنازل والطيران، وقطاع مدفوعات كبير ومشهد سينمائي نشط. وتؤثر جامعاتها التاريخية وشبكاتها المهنية القوية في التوظيف في المدينة.",
      sectors: [["المقرات الرئيسية", "التسويق والمالية وسلاسل الإمداد والتقنية."], ["التقنية المالية", "معالجة المدفوعات وبرمجيات البنوك."], ["السينما والإعلام", "الاستوديوهات ومواقع التصوير وما بعد الإنتاج."], ["الصحة العامة", "هيئات صحية وطنية ومستشفيات."]],
      tip: "جمعيات الخريجين والمهنيين نشطة هنا، وقد تكون التوصية أهم من رسالة تقديم مثالية.",
      q: "أي ضواحي أتلانتا فيها أكثر الوظائف المكتبية؟", a: "في ألفاريتا وساندي سبرينغز ودنوودي وماريتا مناطق مكتبية كبيرة، إلى جانب ميدتاون وباكهيد ووسط المدينة.",
    }),
  city("miami", "florida", "Florida", "Miami", "ميامي", ["Miami", "Miami Beach", "Fort Lauderdale", "Coral Gables", "Doral"],
    {
      intro: "Miami is where US business meets Latin America. Banks, law firms, shipping lines and technology companies run regional operations from here, and cruise lines, hotels and property developers hire all year. Being bilingual opens many doors.",
      sectors: [["International trade & banking", "Regional headquarters for Latin America and the Caribbean."], ["Cruise & hospitality", "The world's busiest cruise port, hotels and events."], ["Real estate & construction", "Residential towers and commercial projects."], ["Finance & start-ups", "A growing group of funds and technology firms."]],
      tip: "State your Spanish or Portuguese level clearly. For many roles it is a requirement, not an extra.",
      q: "Can I get a job in Miami without Spanish?", a: "Yes, particularly in finance, technology and aviation, but customer-facing roles often require it.",
    },
    {
      intro: "ميامي هي ملتقى الأعمال الأمريكية بأمريكا اللاتينية. فالبنوك ومكاتب المحاماة وخطوط الشحن وشركات التقنية تدير منها عملياتها الإقليمية، وتوظّف شركات الرحلات البحرية والفنادق والتطوير العقاري طوال العام. وإتقان لغتين يفتح أبوابًا كثيرة.",
      sectors: [["التجارة الدولية والبنوك", "مقرات إقليمية لأمريكا اللاتينية والكاريبي."], ["الرحلات البحرية والضيافة", "أكثر موانئ الرحلات البحرية ازدحامًا في العالم وفنادق وفعاليات."], ["العقارات والإنشاءات", "أبراج سكنية ومشاريع تجارية."], ["المال والشركات الناشئة", "مجموعة متنامية من الصناديق وشركات التقنية."]],
      tip: "وضّح مستواك في الإسبانية أو البرتغالية، فهي في وظائف كثيرة شرط وليست ميزة إضافية.",
      q: "هل أستطيع العمل في ميامي من دون الإسبانية؟", a: "نعم، خصوصًا في المال والتقنية والطيران، لكن الوظائف المتعاملة مع الجمهور كثيرًا ما تشترطها.",
    }),
  city("denver", "colorado", "Colorado", "Denver", "دنفر", ["Denver", "Boulder", "Aurora", "Englewood", "Broomfield"],
    {
      intro: "Denver is the business centre of the Mountain West, with aerospace contractors, telecoms, software, energy and a large airport. People move here for the lifestyle as well as the work, so employers like to know that you are committed to the area.",
      sectors: [["Aerospace", "Satellites, launch systems and defense contractors."], ["Software & telecoms", "Downtown, Boulder and the Tech Center."], ["Healthcare", "Hospital systems and the Anschutz medical campus."], ["Energy", "Oil, gas, mining and renewables head offices."]],
      tip: "If you live elsewhere, give a move date. Local employers get many applications from people who are only considering Denver.",
      q: "Are Denver and Boulder the same job market?", a: "They overlap. Boulder is about 30 miles away and leans towards research, software and natural products.",
    },
    {
      intro: "دنفر هي مركز الأعمال في غرب الجبال، بشركات فضاء واتصالات وبرمجيات وطاقة ومطار كبير. وينتقل الناس إليها من أجل نمط الحياة إضافة إلى العمل، لذا يود أصحاب العمل أن يعرفوا أنك جاد بشأن المنطقة.",
      sectors: [["الفضاء", "الأقمار الصناعية وأنظمة الإطلاق ومقاولو الدفاع."], ["البرمجيات والاتصالات", "وسط المدينة وبولدر ومركز التقنية."], ["الرعاية الصحية", "مجموعات مستشفيات ومجمع أنشوتز الطبي."], ["الطاقة", "مقرات النفط والغاز والتعدين والطاقة المتجددة."]],
      tip: "إن كنت تقيم في مكان آخر فاذكر تاريخ انتقالك، فأصحاب العمل يتلقون طلبات كثيرة ممن يفكرون في دنفر فقط.",
      q: "هل دنفر وبولدر سوق عمل واحد؟", a: "يتداخلان. تبعد بولدر نحو 30 ميلًا وتميل إلى الأبحاث والبرمجيات والمنتجات الطبيعية.",
    }),
  city("washington-dc", undefined, "District of Columbia", "Washington, D.C.", "العاصمة واشنطن", ["Washington", "Washington DC"],
    {
      intro: "Washington, D.C. revolves around the federal government, but most jobs are in the organisations around it: contractors, associations, non-profits, think tanks, law firms, universities and embassies. Policy knowledge, clear writing and languages are valued more here than almost anywhere else.",
      sectors: [["Government & policy", "Agencies, Congress and advocacy groups."], ["Consulting & contracting", "Technology and management services for agencies."], ["Non-profits & international organisations", "Development, health and human rights."], ["Law & communications", "Law firms, media and public affairs."]],
      tip: "Federal applications follow their own rules and go through USAJOBS. Read the resume instructions there; don't send your private-sector version.",
      q: "Do federal jobs require US citizenship?", a: "Most do. Contractors, non-profits, universities and private companies in the area often hire people with other work authorization.",
    },
    {
      intro: "تدور العاصمة واشنطن حول الحكومة الفيدرالية، لكن معظم الوظائف في الجهات المحيطة بها: المقاولون والجمعيات والمنظمات غير الربحية ومراكز الأبحاث ومكاتب المحاماة والجامعات والسفارات. وتُقدَّر هنا معرفة السياسات والكتابة الواضحة واللغات أكثر من أي مكان آخر تقريبًا.",
      sectors: [["الحكومة والسياسات", "الوكالات والكونغرس وجماعات المناصرة."], ["الاستشارات والمقاولات", "خدمات تقنية وإدارية للوكالات."], ["المنظمات غير الربحية والدولية", "التنمية والصحة وحقوق الإنسان."], ["القانون والاتصال", "مكاتب المحاماة والإعلام والشؤون العامة."]],
      tip: "للطلبات الفيدرالية قواعدها الخاصة وتُقدَّم عبر USAJOBS، فاقرأ تعليمات السيرة هناك ولا ترسل نسختك المعدّة للقطاع الخاص.",
      q: "هل تتطلب الوظائف الفيدرالية الجنسية الأمريكية؟", a: "معظمها نعم. أما المقاولون والمنظمات غير الربحية والجامعات والشركات الخاصة في المنطقة فكثيرًا ما توظّف أصحاب تصاريح عمل أخرى.",
    }),
];
