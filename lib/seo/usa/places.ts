import type { Place, PlaceCopy } from "../places";
import { MORE_STATES } from "./moreStates";
import { MORE_CITIES } from "./moreCities";
import { usCityTerms, usStateTerms } from "@/lib/usLocations";

// "Jobs in <state / city>" pages for StatewiseJobs. Same rules as the Gulf
// ones in ../places.ts: every entry says something true of that place only, and
// no salary figures or legal rules, since those change. States use kind
// "country" (the top level of the jobs section) and cities hang off them.

export type Pair = [name: string, note: string];
export type Copy = { intro: string; sectors: Pair[]; tip: string; q: string; a: string };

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
        ? { q: `Is it free to search jobs in ${name}?`, a: "Yes. Anyone can search and read the jobs, and a free account lets you apply on the employer's own site and build your resume. One-click apply, cover letters and Auto Apply are part of Pro." }
        : { q: `هل البحث عن وظائف في ${name} مجاني؟`, a: "نعم. يمكن للجميع البحث وقراءة الوظائف، ويتيح لك الحساب المجاني التقديم على موقع صاحب العمل وإنشاء سيرتك الذاتية. أما التقديم بضغطة واحدة وخطابات التقديم والتقديم التلقائي فهي ضمن اشتراك Pro." },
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

  state("arizona", "Arizona", "أريزونا",
    {
      intro: "Most Arizona jobs are in greater Phoenix, where semiconductor plants, hospitals, banks' operations centres and home building all hire. Tucson adds defense, mining and university research, and tourism picks up across the state in the cooler months.",
      sectors: [["Semiconductors", "Chip plants and their suppliers around Phoenix and Chandler."], ["Healthcare", "Large hospital groups serving a growing and older population."], ["Finance & customer operations", "Back offices and support centres for national companies."], ["Construction", "Homes, factories and data centres."]],
      tip: "The Phoenix area spreads over many cities. Search Tempe, Chandler, Mesa and Scottsdale as well as Phoenix itself.",
      q: "Is hiring in Arizona seasonal?", a: "Partly. Hotels, golf and restaurants hire most from autumn to spring. Healthcare, manufacturing and office jobs recruit all year.",
    },
    {
      intro: "تتركز معظم وظائف أريزونا في منطقة فينيكس الكبرى، حيث توظّف مصانع أشباه الموصلات والمستشفيات ومراكز عمليات البنوك وشركات البناء. وتضيف توسان الدفاع والتعدين والأبحاث الجامعية، وتنشط السياحة في أنحاء الولاية في الأشهر الأبرد.",
      sectors: [["أشباه الموصلات", "مصانع الرقائق ومورّدوها حول فينيكس وتشاندلر."], ["الرعاية الصحية", "مجموعات مستشفيات كبيرة تخدم سكانًا في ازدياد وأكبر سنًا."], ["المال وعمليات العملاء", "مكاتب مساندة ومراكز دعم لشركات وطنية."], ["البناء", "المنازل والمصانع ومراكز البيانات."]],
      tip: "تمتد منطقة فينيكس على مدن كثيرة، فابحث في تيمبي وتشاندلر وميسا وسكوتسديل إضافة إلى فينيكس نفسها.",
      q: "هل التوظيف في أريزونا موسمي؟", a: "جزئيًا. توظّف الفنادق وملاعب الغولف والمطاعم أكثر من الخريف إلى الربيع، أما الصحة والتصنيع والمكاتب فتوظّف طوال العام.",
    }),
  state("ohio", "Ohio", "أوهايو",
    {
      intro: "Ohio has three large job markets instead of one: Columbus with state government, insurance, retail headquarters and logistics, Cleveland with hospitals and manufacturing, and Cincinnati with consumer goods and finance. Dayton adds aerospace around its Air Force base.",
      sectors: [["Manufacturing", "Cars, engines, steel, appliances and food."], ["Healthcare", "Cleveland and Cincinnati have nationally known hospitals."], ["Logistics", "Warehouses within a day's drive of much of the country."], ["Insurance & finance", "Head offices in Columbus and Cincinnati."]],
      tip: "Columbus, Cleveland and Cincinnati are roughly two hours apart. Say which one you want, or that you would move.",
      q: "Which Ohio city is growing fastest for jobs?", a: "Columbus has been the state's main growth area, helped by its university, government offices and new industrial projects nearby.",
    },
    {
      intro: "في أوهايو ثلاثة أسواق عمل كبيرة لا سوق واحد: كولومبوس بحكومة الولاية والتأمين ومقرات تجارة التجزئة واللوجستيات، وكليفلاند بالمستشفيات والتصنيع، وسينسيناتي بالسلع الاستهلاكية والمال. وتضيف دايتون قطاع الطيران حول قاعدتها الجوية.",
      sectors: [["التصنيع", "السيارات والمحركات والصلب والأجهزة المنزلية والأغذية."], ["الرعاية الصحية", "في كليفلاند وسينسيناتي مستشفيات معروفة على مستوى البلاد."], ["اللوجستيات", "مستودعات على مسافة يوم قيادة من جزء كبير من البلاد."], ["التأمين والمال", "مقرات رئيسية في كولومبوس وسينسيناتي."]],
      tip: "تبعد كولومبوس وكليفلاند وسينسيناتي نحو ساعتين عن بعضها، فاذكر المدينة التي تريدها أو استعدادك للانتقال.",
      q: "أي مدينة في أوهايو تنمو وظائفها أسرع؟", a: "كانت كولومبوس منطقة النمو الرئيسية في الولاية بفضل جامعتها ودوائرها الحكومية والمشاريع الصناعية الجديدة القريبة منها.",
    }),
  state("new-jersey", "New Jersey", "نيوجيرسي",
    {
      intro: "New Jersey sits between New York City and Philadelphia, and hiring reflects that: pharmaceutical companies in the centre of the state, warehouses along the Turnpike and the port of Newark and Elizabeth, finance offices in Jersey City, and casinos in Atlantic City.",
      sectors: [["Pharmaceuticals & life sciences", "Research, manufacturing and corporate offices."], ["Logistics", "One of the busiest container ports in the country and the warehouses that serve it."], ["Finance & technology", "Offices across the river from Manhattan."], ["Healthcare", "Hospital groups in every part of the state."]],
      tip: "If you can commute to New York or Philadelphia, search those cities too, and check how each state taxes your income.",
      q: "Can I live in New Jersey and work in New York?", a: "Yes, many people do. Compare train times and tax rules before you accept, because you may file returns in both states.",
    },
    {
      intro: "تقع نيوجيرسي بين مدينتي نيويورك وفيلادلفيا وينعكس ذلك على التوظيف فيها: شركات الأدوية في وسط الولاية، والمستودعات على امتداد الطريق السريع وميناء نيوارك وإليزابيث، ومكاتب المال في جيرسي سيتي، والكازينوهات في أتلانتيك سيتي.",
      sectors: [["الأدوية وعلوم الحياة", "الأبحاث والتصنيع والمكاتب الرئيسية."], ["اللوجستيات", "أحد أكثر موانئ الحاويات ازدحامًا في البلاد والمستودعات التي تخدمه."], ["المال والتقنية", "مكاتب على الضفة المقابلة لمانهاتن."], ["الرعاية الصحية", "مجموعات مستشفيات في كل أنحاء الولاية."]],
      tip: "إن كنت تستطيع التنقل إلى نيويورك أو فيلادلفيا فابحث فيهما أيضًا، وتحقق من كيفية فرض كل ولاية للضرائب على دخلك.",
      q: "هل يمكنني السكن في نيوجيرسي والعمل في نيويورك؟", a: "نعم، وكثيرون يفعلون ذلك. قارن أوقات القطارات وقواعد الضرائب قبل القبول، فقد تقدّم إقرارًا ضريبيًا في الولايتين.",
    }),
  state("utah", "Utah", "يوتا",
    {
      intro: "Utah's jobs line up along the Wasatch Front, from Ogden through Salt Lake City to Provo. The stretch south of Salt Lake City is known as Silicon Slopes for its software companies, while banking, medical devices, outdoor brands and ski resorts round out the market.",
      sectors: [["Software", "Business software companies in Lehi, Draper and Provo."], ["Financial services", "Banks and card operations in Salt Lake City."], ["Medical devices & healthcare", "Manufacturers, laboratories and a large hospital network."], ["Tourism", "Ski resorts in winter and national parks in summer."]],
      tip: "Languages are common in Utah's workforce, so say how you have used yours at work instead of only listing it.",
      q: "Where are Utah's technology jobs?", a: "Mostly between Salt Lake City and Provo, around Lehi and Draper, with a commuter train running along the route.",
    },
    {
      intro: "تصطف وظائف يوتا على امتداد واساتش فرونت من أوغدن مرورًا بسولت ليك سيتي حتى بروفو. ويُعرف الجزء الواقع جنوب سولت ليك سيتي باسم «سيليكون سلوبس» لكثرة شركات البرمجيات، وتكمل السوقَ البنوكُ والأجهزة الطبية وعلامات الأنشطة الخارجية ومنتجعات التزلج.",
      sectors: [["البرمجيات", "شركات برمجيات الأعمال في ليهاي ودريبر وبروفو."], ["الخدمات المالية", "البنوك وعمليات البطاقات في سولت ليك سيتي."], ["الأجهزة الطبية والصحة", "مصنّعون ومختبرات وشبكة مستشفيات كبيرة."], ["السياحة", "منتجعات التزلج شتاءً والمتنزهات الوطنية صيفًا."]],
      tip: "إجادة اللغات شائعة بين العاملين في يوتا، فاذكر كيف استخدمت لغتك في العمل بدل الاكتفاء بذكرها.",
      q: "أين تتركز وظائف التقنية في يوتا؟", a: "معظمها بين سولت ليك سيتي وبروفو حول ليهاي ودريبر، ويمر قطار ركاب على امتداد هذا المسار.",
    }),
  state("nevada", "Nevada", "نيفادا",
    {
      intro: "Nevada has two separate job markets. Las Vegas runs on hotels, casinos, conventions and entertainment, with a growing share of healthcare and warehousing. Reno and the industrial park east of it build batteries and run data centres and distribution hubs. There is no state income tax.",
      sectors: [["Hospitality & entertainment", "Hotels, casinos, restaurants, shows and conventions."], ["Advanced manufacturing", "Batteries and electric-vehicle parts near Reno."], ["Warehousing", "Distribution for California and the western states."], ["Mining", "Gold and lithium in the north of the state."]],
      tip: "Many casino and hotel jobs need a work card or a background check. Ask what is required before you resign from another job.",
      q: "Are there jobs in Las Vegas outside casinos?", a: "Yes. Hospitals, schools, construction, logistics and call centres all hire, and they are less tied to visitor numbers.",
    },
    {
      intro: "في نيفادا سوقا عمل منفصلان. تعتمد لاس فيغاس على الفنادق والكازينوهات والمؤتمرات والترفيه، مع حصة متنامية للصحة والمستودعات. أما رينو والمنطقة الصناعية شرقها فتصنع البطاريات وتشغّل مراكز بيانات ومراكز توزيع. ولا توجد ضريبة دخل على مستوى الولاية.",
      sectors: [["الضيافة والترفيه", "الفنادق والكازينوهات والمطاعم والعروض والمؤتمرات."], ["التصنيع المتقدم", "البطاريات وقطع السيارات الكهربائية قرب رينو."], ["المستودعات", "التوزيع إلى كاليفورنيا والولايات الغربية."], ["التعدين", "الذهب والليثيوم في شمال الولاية."]],
      tip: "تتطلب وظائف كثيرة في الكازينوهات والفنادق بطاقة عمل أو فحص خلفية، فاسأل عن المطلوب قبل أن تستقيل من عملك الحالي.",
      q: "هل توجد وظائف في لاس فيغاس خارج الكازينوهات؟", a: "نعم. توظّف المستشفيات والمدارس وشركات البناء واللوجستيات ومراكز الاتصال، وهي أقل ارتباطًا بأعداد الزوار.",
    }),
  state("maryland", "Maryland", "ميريلاند",
    {
      intro: "Maryland combines federal agencies and their contractors in the Washington suburbs with Baltimore's hospitals, university and port. Biotech companies cluster along the I-270 corridor near the National Institutes of Health, and cybersecurity work gathers around Fort Meade.",
      sectors: [["Federal agencies & contractors", "Health, security, space and statistics agencies and the firms that serve them."], ["Life sciences", "Biotech in Rockville, Gaithersburg and Frederick."], ["Healthcare & education", "Hospitals and universities in Baltimore."], ["Cybersecurity", "Employers around Fort Meade and Columbia."]],
      tip: "State your clearance status plainly if you hold one. Many Maryland postings filter for it first.",
      q: "Do I need a security clearance to work in Maryland?", a: "Only for some defense and intelligence roles. Hospitals, universities, biotech and most companies don't ask for one.",
    },
    {
      intro: "تجمع ميريلاند بين الوكالات الفيدرالية ومقاوليها في ضواحي واشنطن، ومستشفيات بالتيمور وجامعتها ومينائها. وتتركز شركات التقنية الحيوية على امتداد طريق I-270 قرب المعاهد الوطنية للصحة، وتتجمع أعمال الأمن السيبراني حول فورت ميد.",
      sectors: [["الوكالات الفيدرالية والمقاولون", "وكالات الصحة والأمن والفضاء والإحصاء والشركات التي تخدمها."], ["علوم الحياة", "التقنية الحيوية في روكفيل وغيثرسبرغ وفريدريك."], ["الصحة والتعليم", "المستشفيات والجامعات في بالتيمور."], ["الأمن السيبراني", "جهات عمل حول فورت ميد وكولومبيا."]],
      tip: "إن كنت تحمل تصريحًا أمنيًا فاذكر حالته بوضوح، فكثير من إعلانات ميريلاند تفرز المتقدمين على أساسه أولًا.",
      q: "هل أحتاج إلى تصريح أمني للعمل في ميريلاند؟", a: "لبعض وظائف الدفاع والاستخبارات فقط. أما المستشفيات والجامعات والتقنية الحيوية ومعظم الشركات فلا تطلبه.",
    }),
  state("michigan", "Michigan", "ميشيغان",
    {
      intro: "Cars still shape Michigan's job market, but the work has changed: Detroit and its suburbs now hire software, battery and electrical engineers next to assembly and tooling staff. Grand Rapids is known for furniture, food and healthcare, and Ann Arbor for university research and start-ups. The Detroit area is also home to one of the largest Arab American communities in the country.",
      sectors: [["Automotive", "Car makers, suppliers, test centres and design studios."], ["Healthcare", "Hospital groups in Detroit, Ann Arbor and Grand Rapids."], ["Manufacturing", "Furniture, food, chemicals and machinery."], ["Mortgage & finance", "Lenders and insurers in Detroit and its suburbs."]],
      tip: "Arabic is useful at work in Dearborn and nearby cities, in healthcare, schools, banks and shops. Put it near the top there.",
      q: "Do I need car industry experience to work in Detroit?", a: "No. Healthcare, finance, technology and logistics hire widely, and car companies recruit people from other industries for software and operations.",
    },
    {
      intro: "ما زالت السيارات ترسم سوق العمل في ميشيغان، لكن طبيعة العمل تغيّرت: فديترويت وضواحيها توظّف اليوم مهندسي برمجيات وبطاريات وكهرباء إلى جانب عمال التجميع والقوالب. وتُعرف غراند رابيدز بالأثاث والأغذية والصحة، وآن آربر بأبحاث الجامعة والشركات الناشئة. وتضم منطقة ديترويت إحدى أكبر الجاليات العربية الأمريكية في البلاد.",
      sectors: [["السيارات", "شركات السيارات والموردون ومراكز الاختبار واستوديوهات التصميم."], ["الرعاية الصحية", "مجموعات مستشفيات في ديترويت وآن آربر وغراند رابيدز."], ["التصنيع", "الأثاث والأغذية والكيماويات والآلات."], ["التمويل العقاري والمال", "جهات إقراض وتأمين في ديترويت وضواحيها."]],
      tip: "تفيد اللغة العربية في العمل في ديربورن والمدن المجاورة في الصحة والمدارس والبنوك والمتاجر، فضعها قرب أعلى السيرة هناك.",
      q: "هل أحتاج إلى خبرة في صناعة السيارات للعمل في ديترويت؟", a: "لا. توظّف الصحة والمال والتقنية واللوجستيات على نطاق واسع، وتستقطب شركات السيارات أشخاصًا من قطاعات أخرى للبرمجيات والعمليات.",
    }),
  state("tennessee", "Tennessee", "تينيسي",
    {
      intro: "Tennessee's cities each do something different. Nashville is a centre for healthcare management companies as well as music and tourism, Memphis for air freight and distribution, Knoxville for energy research, and Chattanooga for car manufacturing and insurance. The state has no tax on wages.",
      sectors: [["Healthcare management", "Hospital operators and health services firms in Nashville."], ["Logistics", "A major air cargo hub, rail and river freight in Memphis."], ["Automotive", "Car plants and suppliers in the middle and east of the state."], ["Music & tourism", "Venues, hotels and restaurants in Nashville and the Smoky Mountains."]],
      tip: "Night and weekend shifts are normal in Memphis logistics. If you can work them, say so in the first lines.",
      q: "What is Nashville hiring for besides music?", a: "Healthcare administration, technology, construction, hotels and corporate offices employ far more people than the music business.",
    },
    {
      intro: "لكل مدينة في تينيسي تخصص مختلف. ناشفيل مركز لشركات إدارة الرعاية الصحية إضافة إلى الموسيقى والسياحة، وممفيس للشحن الجوي والتوزيع، ونوكسفيل لأبحاث الطاقة، وتشاتانوغا لتصنيع السيارات والتأمين. ولا تفرض الولاية ضريبة على الأجور.",
      sectors: [["إدارة الرعاية الصحية", "مشغّلو مستشفيات وشركات خدمات صحية في ناشفيل."], ["اللوجستيات", "مركز رئيسي للشحن الجوي مع شحن بالقطارات والنهر في ممفيس."], ["السيارات", "مصانع سيارات وموردون في وسط الولاية وشرقها."], ["الموسيقى والسياحة", "قاعات وفنادق ومطاعم في ناشفيل وجبال سموكي."]],
      tip: "المناوبات الليلية وعطلات نهاية الأسبوع معتادة في لوجستيات ممفيس، فإن كنت تستطيع العمل فيها فاذكر ذلك في الأسطر الأولى.",
      q: "ما الذي توظّف فيه ناشفيل غير الموسيقى؟", a: "تشغّل إدارة الرعاية الصحية والتقنية والبناء والفنادق ومكاتب الشركات عددًا أكبر بكثير من قطاع الموسيقى.",
    }),
  state("oregon", "Oregon", "أوريغون",
    {
      intro: "Portland and its western suburbs hold most of Oregon's office and technology jobs, including chip manufacturing in Hillsboro and sportswear companies around Beaverton. Elsewhere the state relies on timber, farming, wine, fishing and healthcare, with outdoor tourism in Bend.",
      sectors: [["Semiconductors", "Chip design and manufacturing in Washington County, west of Portland."], ["Sportswear & outdoor brands", "Design, marketing and supply chain jobs."], ["Healthcare", "Hospital groups in Portland, Salem, Eugene and Bend."], ["Timber & agriculture", "Wood products, nurseries, wine and food processing."]],
      tip: "Many Portland employers care about cycling, transit and hybrid work. Mention how you would get there or your preferred days.",
      q: "Is Vancouver, Washington part of the Portland job market?", a: "Yes. It is just across the river and many people commute, but Washington and Oregon tax income differently.",
    },
    {
      intro: "تضم بورتلاند وضواحيها الغربية معظم وظائف المكاتب والتقنية في أوريغون، ومنها تصنيع الرقائق في هيلزبورو وشركات الملابس الرياضية حول بيفرتون. أما بقية الولاية فتعتمد على الأخشاب والزراعة والعنب والصيد والصحة، مع سياحة الأنشطة الخارجية في بِند.",
      sectors: [["أشباه الموصلات", "تصميم الرقائق وتصنيعها في مقاطعة واشنطن غرب بورتلاند."], ["الملابس الرياضية والأنشطة الخارجية", "وظائف في التصميم والتسويق وسلسلة الإمداد."], ["الرعاية الصحية", "مجموعات مستشفيات في بورتلاند وسالم ويوجين وبِند."], ["الأخشاب والزراعة", "المنتجات الخشبية والمشاتل والعنب وتصنيع الأغذية."]],
      tip: "يهتم كثير من أصحاب العمل في بورتلاند بالدراجات والنقل العام والعمل الهجين، فاذكر كيف ستصل أو الأيام التي تفضلها.",
      q: "هل مدينة فانكوفر في ولاية واشنطن جزء من سوق بورتلاند؟", a: "نعم. تقع على الضفة المقابلة للنهر ويتنقل كثيرون بينهما، لكن ضريبة الدخل تختلف بين واشنطن وأوريغون.",
    }),
  ...MORE_STATES.map((s) => state(...s)),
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
  city("san-jose", "california", "California", "San Jose & Silicon Valley", "سان خوسيه ووادي السيليكون", ["San Jose", "Mountain View", "Sunnyvale", "Santa Clara", "Palo Alto", "Menlo Park", "Cupertino", "Milpitas", "Fremont"],
    {
      intro: "Silicon Valley stretches from Menlo Park through Palo Alto and Mountain View to San Jose. It is where large technology companies build chips, devices, search, cloud and AI, and where hospitals, schools and building trades compete for staff in one of the most expensive housing markets in the country.",
      sectors: [["Software & AI", "Large platforms, research labs and start-ups."], ["Chips & hardware", "Processors, networking, devices and robotics."], ["Self-driving & electric vehicles", "Engineering and test operations."], ["Healthcare & education", "Hospital groups and universities."]],
      tip: "Show depth in one area. Valley recruiters search for exact skills, so a focused resume does better than a broad one.",
      q: "Do I need a computer science degree to work in Silicon Valley?", a: "Not always. Many employers accept experience and projects instead, and there are plenty of roles in operations, sales, design, facilities and healthcare.",
    },
    {
      intro: "يمتد وادي السيليكون من مينلو بارك مرورًا ببالو ألتو وماونتن فيو حتى سان خوسيه. وفيه تبني شركات التقنية الكبرى الرقائق والأجهزة والبحث والسحابة والذكاء الاصطناعي، وتتنافس المستشفيات والمدارس ومهن البناء على الموظفين في واحدة من أغلى أسواق السكن في البلاد.",
      sectors: [["البرمجيات والذكاء الاصطناعي", "منصات كبرى ومختبرات أبحاث وشركات ناشئة."], ["الرقائق والأجهزة", "المعالجات والشبكات والأجهزة والروبوتات."], ["المركبات الذاتية والكهربائية", "الهندسة وعمليات الاختبار."], ["الصحة والتعليم", "مجموعات مستشفيات وجامعات."]],
      tip: "أظهر تعمّقك في مجال واحد، فمسؤولو التوظيف هنا يبحثون عن مهارات محددة والسيرة المركّزة أفضل من العامة.",
      q: "هل أحتاج إلى شهادة في علوم الحاسوب للعمل في وادي السيليكون؟", a: "ليس دائمًا. يقبل كثير من أصحاب العمل الخبرة والمشاريع بدلًا منها، وتتوفر وظائف كثيرة في العمليات والمبيعات والتصميم والمرافق والصحة.",
    }),
  city("phoenix", "arizona", "Arizona", "Phoenix", "فينيكس", ["Phoenix", "Tempe", "Scottsdale", "Chandler", "Mesa", "Glendale", "Gilbert"],
    {
      intro: "Phoenix has grown into one of the largest cities in the country, and its job market now goes well beyond real estate and retirement. Chip plants in the north and in Chandler, self-driving car operations, hospital systems and national customer service centres all recruit here.",
      sectors: [["Semiconductors", "Technicians, engineers and construction crews for chip plants."], ["Healthcare", "Hospitals and clinics across the valley."], ["Banking & insurance operations", "Large offices in Tempe, Chandler and Phoenix."], ["Transport & logistics", "Warehouses, trucking and the airport."]],
      tip: "Distances are long and most jobs need a car. Check the commute from your address before you apply.",
      q: "Which Phoenix suburbs have the most office jobs?", a: "Tempe, Scottsdale and Chandler have the largest clusters outside central Phoenix.",
    },
    {
      intro: "أصبحت فينيكس من أكبر مدن البلاد، وتجاوز سوق عملها العقارات والتقاعد بكثير. وتوظّف هنا مصانع الرقائق في الشمال وفي تشاندلر وعمليات السيارات الذاتية ومجموعات المستشفيات ومراكز خدمة العملاء الوطنية.",
      sectors: [["أشباه الموصلات", "فنيون ومهندسون وفرق بناء لمصانع الرقائق."], ["الرعاية الصحية", "مستشفيات وعيادات في أنحاء الوادي."], ["عمليات البنوك والتأمين", "مكاتب كبيرة في تيمبي وتشاندلر وفينيكس."], ["النقل واللوجستيات", "المستودعات والنقل البري والمطار."]],
      tip: "المسافات طويلة ومعظم الوظائف تحتاج إلى سيارة، فتحقق من مسافة التنقل من عنوانك قبل التقديم.",
      q: "أي ضواحي فينيكس فيها أكثر وظائف المكاتب؟", a: "تضم تيمبي وسكوتسديل وتشاندلر أكبر التجمعات خارج وسط فينيكس.",
    }),
  city("philadelphia", "pennsylvania", "Pennsylvania", "Philadelphia", "فيلادلفيا", ["Philadelphia", "King of Prussia", "Conshohocken", "Malvern", "Wayne"],
    {
      intro: "Universities and hospitals are Philadelphia's largest employers, and research from them has produced a strong cell and gene therapy industry. The city also has law firms, a naval yard turned business campus, food manufacturing and refineries turned logistics sites, with pharmaceutical and investment companies in the western suburbs.",
      sectors: [["Healthcare & universities", "Teaching hospitals, medical schools and research."], ["Life sciences", "Cell and gene therapy laboratories and manufacturing."], ["Finance & investment", "Fund managers in Malvern and the western suburbs."], ["Trades & logistics", "Port, warehouses and building trades."]],
      tip: "Ask whether the job is inside the city. Philadelphia charges its own tax on wages earned there.",
      q: "Can I commute from Philadelphia to New York?", a: "Some people do, by train in one to two hours. It works best with hybrid jobs that need only a few office days.",
    },
    {
      intro: "الجامعات والمستشفيات هي أكبر أصحاب العمل في فيلادلفيا، وقد نشأ من أبحاثها قطاع قوي للعلاج الخلوي والجيني. وفي المدينة أيضًا مكاتب محاماة وحوض بحري تحوّل إلى مجمّع أعمال وتصنيع أغذية ومواقع لوجستية، مع شركات أدوية واستثمار في الضواحي الغربية.",
      sectors: [["الصحة والجامعات", "مستشفيات تعليمية وكليات طب وأبحاث."], ["علوم الحياة", "مختبرات العلاج الخلوي والجيني وتصنيعه."], ["المال والاستثمار", "مديرو صناديق في مالفرن والضواحي الغربية."], ["المهن واللوجستيات", "الميناء والمستودعات ومهن البناء."]],
      tip: "اسأل إن كانت الوظيفة داخل المدينة، ففيلادلفيا تفرض ضريبة خاصة بها على الأجور المكتسبة فيها.",
      q: "هل يمكن التنقل من فيلادلفيا إلى نيويورك؟", a: "يفعل ذلك بعض الناس بالقطار في ساعة إلى ساعتين، ويناسب الوظائف الهجينة التي تتطلب أيام حضور قليلة.",
    }),
  city("pittsburgh", "pennsylvania", "Pennsylvania", "Pittsburgh", "بيتسبرغ", ["Pittsburgh"],
    {
      intro: "Pittsburgh moved from steel to medicine, education and robotics. A very large hospital system is the biggest employer, university research feeds companies working on robots, self-driving trucks and AI, and banks and industrial groups still have their head offices downtown.",
      sectors: [["Healthcare", "Hospitals, insurance and medical research."], ["Robotics & AI", "University spin-offs and engineering offices."], ["Finance", "Bank headquarters and operations."], ["Industry & energy", "Materials, natural gas and engineering firms."]],
      tip: "The robotics community is small and connected. University events and meet-ups are a good way in.",
      q: "Is Pittsburgh affordable compared with other tech cities?", a: "Generally yes. Housing usually costs much less than in Boston, Seattle or the Bay Area, so compare offers after living costs.",
    },
    {
      intro: "انتقلت بيتسبرغ من الصلب إلى الطب والتعليم والروبوتات. وأكبر صاحب عمل فيها مجموعة مستشفيات ضخمة، وتغذي أبحاث الجامعات شركات تعمل على الروبوتات والشاحنات الذاتية والذكاء الاصطناعي، وما زالت بنوك ومجموعات صناعية تتخذ وسط المدينة مقرًا لها.",
      sectors: [["الرعاية الصحية", "المستشفيات والتأمين والأبحاث الطبية."], ["الروبوتات والذكاء الاصطناعي", "شركات منبثقة عن الجامعات ومكاتب هندسية."], ["المال", "مقرات بنوك وعملياتها."], ["الصناعة والطاقة", "المواد والغاز الطبيعي وشركات الهندسة."]],
      tip: "مجتمع الروبوتات صغير ومترابط، وفعاليات الجامعات واللقاءات المهنية مدخل جيد إليه.",
      q: "هل بيتسبرغ أقل تكلفة من مدن التقنية الأخرى؟", a: "عمومًا نعم. فالسكن فيها أرخص بكثير عادةً من بوسطن وسياتل ومنطقة خليج سان فرانسيسكو، فقارن العروض بعد حساب تكلفة المعيشة.",
    }),
  city("salt-lake-city", "utah", "Utah", "Salt Lake City", "سولت ليك سيتي", ["Salt Lake City", "Lehi", "Draper", "Sandy", "South Jordan", "Provo", "Orem"],
    {
      intro: "Salt Lake City is the business centre between Denver and the West Coast. Banks, a large airport hub, hospitals and medical device makers hire in and around the city, and the software companies of Silicon Slopes are a train ride south.",
      sectors: [["Technology", "Software sales, support and engineering in Lehi and Draper."], ["Finance", "Bank and card operations downtown and in the southern suburbs."], ["Healthcare", "Hospitals, laboratories and medical devices."], ["Air travel & tourism", "The airport, hotels and nearby ski resorts."]],
      tip: "Entry-level software sales and support jobs are plentiful here and are a common first step into technology.",
      q: "Do I need a car in Salt Lake City?", a: "It helps. Light rail and commuter trains cover the main corridor, but many offices are beyond walking distance of a station.",
    },
    {
      intro: "سولت ليك سيتي هي مركز الأعمال بين دنفر والساحل الغربي. توظّف فيها وحولها بنوك ومطار محوري كبير ومستشفيات وشركات أجهزة طبية، وتبعد شركات البرمجيات في «سيليكون سلوبس» رحلة قطار جنوبًا.",
      sectors: [["التقنية", "مبيعات البرمجيات والدعم والهندسة في ليهاي ودريبر."], ["المال", "عمليات البنوك والبطاقات في وسط المدينة والضواحي الجنوبية."], ["الرعاية الصحية", "المستشفيات والمختبرات والأجهزة الطبية."], ["السفر الجوي والسياحة", "المطار والفنادق ومنتجعات التزلج القريبة."]],
      tip: "تكثر هنا وظائف المبتدئين في مبيعات البرمجيات والدعم، وهي خطوة أولى شائعة لدخول قطاع التقنية.",
      q: "هل أحتاج إلى سيارة في سولت ليك سيتي؟", a: "يُفضّل ذلك. تغطي القطارات الخفيفة وقطارات الركاب المسار الرئيسي، لكن مكاتب كثيرة بعيدة عن المحطات سيرًا.",
    }),
  city("columbus", "ohio", "Ohio", "Columbus", "كولومبوس", ["Columbus", "New Albany", "Dublin", "Westerville", "Grove City"],
    {
      intro: "Columbus is Ohio's capital and its steadiest job market, because no single industry dominates. State government, a very large public university, insurance companies, retail head offices, warehouses and data centres in New Albany all recruit at the same time.",
      sectors: [["Government & education", "State agencies and the university."], ["Insurance & banking", "Head offices and large operations centres."], ["Retail & logistics", "Brand headquarters and distribution centres."], ["Data centres & manufacturing", "Construction and technical jobs northeast of the city."]],
      tip: "State and university jobs use their own application forms and take longer. Apply to them early and keep looking meanwhile.",
      q: "Is Columbus a good place to start a career?", a: "Yes. Many employers recruit graduates here, and living costs are lower than in the big coastal cities.",
    },
    {
      intro: "كولومبوس عاصمة أوهايو وأكثر أسواق العمل فيها ثباتًا، لأن لا قطاع واحدًا يهيمن عليها. فحكومة الولاية وجامعة حكومية ضخمة وشركات التأمين ومقرات التجزئة والمستودعات ومراكز البيانات في نيو ألباني توظّف جميعها في الوقت نفسه.",
      sectors: [["الحكومة والتعليم", "وكالات الولاية والجامعة."], ["التأمين والبنوك", "مقرات رئيسية ومراكز عمليات كبيرة."], ["التجزئة واللوجستيات", "مقرات علامات تجارية ومراكز توزيع."], ["مراكز البيانات والتصنيع", "وظائف بناء ووظائف فنية شمال شرق المدينة."]],
      tip: "لوظائف الولاية والجامعة نماذج تقديم خاصة وتستغرق وقتًا أطول، فقدّم لها مبكرًا وواصل البحث في الوقت نفسه.",
      q: "هل كولومبوس مكان جيد لبدء المسيرة المهنية؟", a: "نعم. يستقطب كثير من أصحاب العمل الخريجين هنا، وتكلفة المعيشة أقل من المدن الساحلية الكبرى.",
    }),
  ...MORE_CITIES.map((c) => city(...c)),
];
