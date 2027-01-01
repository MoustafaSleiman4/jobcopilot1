import type { ReactNode } from "react";
import {
  Award, BarChart3, CheckCircle2, FileText, KanbanSquare, Languages, Mail, MessageCircleMore,
  MousePointerClick, Search, Send, ShieldCheck, SlidersHorizontal, Sparkles, Users, Zap,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import Badge from "@/components/ui/Badge";
import HideIfPro from "@/components/HideIfPro";
import type { SeoLocale } from "@/lib/seo/site";

// The homepage's feature sections on StatewiseJobs: the AI copilot first, then the
// rest. Every claim matches the code: lib/autoApplyRun.ts finds, scores and
// prepares, and nothing is sent until the person clicks Send. "Pro" follows the
// plan checks in app/[locale]/dashboard, like PRO_FEATURE_KEYS on the homepage.

const T = {
  en: {
    eyebrow: "AI Copilot",
    eyebrow2: "AI Auto Apply",
    title: "Turn on Auto Apply. Your AI Copilot gets to work.",
    intro: "Choose your job titles, places and a daily limit once. Every day, your AI Copilot finds matching jobs and gets each application ready, so all that's left is to check it and send.",
    steps: [
      { h: "Finds new matches every day", p: "It checks fresh openings from company career pages and job boards." },
      { h: "Scores each job against your resume", p: "The best matches come first, so you don't scroll through hundreds." },
      { h: "Prepares the whole application", p: "It writes a tailored cover letter and drafts answers to common application questions." },
      { h: "Waits for your OK", p: "You review, edit and send. Nothing goes out without your click." },
    ],
    start: "Get AI Auto Apply",
    pro: "See what Pro includes",
    proNote: "AI Copilot and Auto Apply are part of Pro. Creating an account is free.",
    sample: "Example",
    job: "Customer Success Manager",
    place: "Austin, Texas · Hybrid",
    match: "match",
    ready: ["Matched to your resume", "Cover letter written", "Application answers drafted"],
    review: "Review and send",
    skip: "Skip",
    waiting: "Auto Apply · Ready to send",
    gridTitle: "Everything you need to land the job",
    gridIntro: "Search every job and build one resume for free. Go Pro to apply, with your AI Copilot doing the work.",
    free: "Free",
    freeStart: "Free to start",
    search: { h: "Search jobs in all 50 states", p: (n: string | null) => `${n ? `${n} live openings` : "Live openings"} by state, city, company and role, with pay shown when the employer states it.`, cta: "Browse jobs" },
    resume: { h: "AI resume builder", p: "Upload your resume or start from scratch. AI sharpens your bullet points, tailors them to a job and checks for the keywords employers search for.", before: "Responsible for customer accounts.", after: "Managed 45 customer accounts and raised renewals from 82% to 91%." },
    tracker: { h: "Application tracker", p: "See every application on one board, from saved to offer.", stages: ["Saved", "Applied", "Interview", "Offer"] },
    cards: {
      letter: { h: "AI cover letters", p: "A letter for each job in seconds, based on your resume and written in the tone you choose." },
      apply: { h: "One-click apply", p: "Apply at once where it's supported. Everywhere else, your details are ready to paste." },
      chat: { h: "AI career assistant", p: "Ask about your resume, an interview or an offer, and get answers that fit your profile." },
      reports: { h: "Reports and job insights", p: "See your response rate, which resume works best and who is hiring for your role." },
      certs: { h: "Certification picks", p: "A short list of certifications worth having for your target job, and where to start." },
      network: { h: "Professional network", p: "Connect with other job seekers, share updates and send messages." },
      bilingual: { h: "English and Arabic", p: "Use the whole site in either language and switch at any time." },
    },
    compare: "Compare Free and Pro",
    bandTitle: "Apply to more jobs in less time with Pro",
    bandBody: "Unlimited applications, AI Copilot with Auto Apply, AI cover letters, unlimited resumes and reports. From $9.99 a month, cancel anytime.",
    bandCta: "Go Pro",
  },
  ar: {
    eyebrow: "المساعد الذكي",
    eyebrow2: "التقديم التلقائي",
    title: "فعّل التقديم التلقائي ودع مساعدك الذكي يعمل.",
    intro: "اختر المسميات الوظيفية والأماكن والحد اليومي مرة واحدة. وكل يوم يجد مساعدك الذكي وظائف تناسبك ويجهّز كل طلب، فلا يبقى عليك سوى المراجعة والإرسال.",
    steps: [
      { h: "يجد وظائف جديدة كل يوم", p: "يراجع أحدث الوظائف من صفحات التوظيف لدى الشركات ومواقع الوظائف." },
      { h: "يقيّم كل وظيفة وفق سيرتك", p: "تظهر أنسب الوظائف أولًا، فلا تحتاج إلى تصفّح المئات." },
      { h: "يجهّز الطلب كاملًا", p: "يكتب رسالة تقديم مخصصة ويصوغ إجابات عن أسئلة التقديم الشائعة." },
      { h: "ينتظر موافقتك", p: "تراجع وتعدّل وترسل. ولا يُرسل شيء من دون ضغطة منك." },
    ],
    start: "جرّب التقديم التلقائي",
    pro: "ماذا يشمل اشتراك Pro",
    proNote: "المساعد الذكي والتقديم التلقائي جزء من اشتراك Pro. وإنشاء الحساب مجاني.",
    sample: "مثال",
    job: "مدير نجاح العملاء",
    place: "أوستن، تكساس · هجين",
    match: "تطابق",
    ready: ["مطابقة لسيرتك الذاتية", "رسالة التقديم جاهزة", "إجابات التقديم جاهزة"],
    review: "راجع وأرسل",
    skip: "تخطَّ",
    waiting: "التقديم التلقائي · جاهز للإرسال",
    gridTitle: "كل ما تحتاجه للفوز بالوظيفة",
    gridIntro: "ابحث في كل الوظائف وأنشئ سيرة ذاتية واحدة مجانًا. واشترك في Pro للتقديم مع مساعدك الذكي.",
    free: "مجاني",
    freeStart: "البداية مجانية",
    search: { h: "ابحث عن وظائف في الولايات الخمسين", p: (n: string | null) => `${n ? `${n} وظيفة متاحة` : "وظائف متاحة"} حسب الولاية والمدينة والشركة والمسمى، مع الأجر عندما يذكره صاحب العمل.`, cta: "تصفّح الوظائف" },
    resume: { h: "منشئ السيرة الذاتية بالذكاء الاصطناعي", p: "ارفع سيرتك أو ابدأ من الصفر. يقوّي الذكاء الاصطناعي نقاطك ويخصّصها للوظيفة ويتحقق من الكلمات التي يبحث عنها أصحاب العمل.", before: "مسؤول عن حسابات العملاء.", after: "أدرت 45 حساب عميل ورفعت نسبة التجديد من 82٪ إلى 91٪." },
    tracker: { h: "متابعة الطلبات", p: "تابع كل طلباتك في لوحة واحدة، من الحفظ حتى العرض.", stages: ["محفوظ", "تم التقديم", "مقابلة", "عرض"] },
    cards: {
      letter: { h: "رسائل تقديم بالذكاء الاصطناعي", p: "رسالة لكل وظيفة في ثوانٍ، مبنية على سيرتك وبالأسلوب الذي تختاره." },
      apply: { h: "تقديم بضغطة واحدة", p: "قدّم فورًا حيثما أمكن، وفي المواقع الأخرى تكون بياناتك جاهزة للصق." },
      chat: { h: "مساعد مهني ذكي", p: "اسأل عن سيرتك أو مقابلة أو عرض عمل، واحصل على إجابات تناسب ملفك." },
      reports: { h: "تقارير ورؤى عن الوظائف", p: "اعرف معدل الردود وأفضل سيرة لديك ومن يوظّف في مجالك." },
      certs: { h: "شهادات مقترحة", p: "قائمة قصيرة بشهادات تستحقها وظيفتك المستهدفة ومن أين تبدأ." },
      network: { h: "شبكة مهنية", p: "تواصل مع باحثين آخرين عن عمل وشارك التحديثات وأرسل الرسائل." },
      bilingual: { h: "بالعربية والإنجليزية", p: "استخدم الموقع كاملًا بأي من اللغتين وبدّل بينهما متى شئت." },
    },
    compare: "قارن بين المجاني وPro",
    bandTitle: "قدّم على وظائف أكثر في وقت أقل مع Pro",
    bandBody: "طلبات غير محدودة، والمساعد الذكي مع التقديم التلقائي، ورسائل تقديم بالذكاء الاصطناعي، وسير ذاتية غير محدودة، وتقارير. من 9.99 دولار شهريًا، ويمكنك الإلغاء في أي وقت.",
    bandCta: "اشترك في Pro",
  },
};

const STEP_ICONS = [Search, SlidersHorizontal, FileText, ShieldCheck];
const CARDS = [
  { key: "letter", icon: Mail, pro: true },
  { key: "apply", icon: MousePointerClick, pro: true },
  { key: "chat", icon: MessageCircleMore, pro: false },
  { key: "reports", icon: BarChart3, pro: true },
  { key: "certs", icon: Award, pro: true },
  { key: "network", icon: Users, pro: false },
  { key: "bilingual", icon: Languages, pro: false },
] as const;

const cardClass = "flex flex-col rounded-2xl border border-border bg-surface p-5 sm:p-6";

function Head({ icon, title, badge }: { icon: ReactNode; title: string; badge?: ReactNode }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600" aria-hidden="true">{icon}</span>
        {badge}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-foreground">{title}</h3>
    </>
  );
}

export default function UsaFeatures({ locale, jobs }: { locale: SeoLocale; jobs: number | null }) {
  const t = T[locale];
  return (
    <>
      <section id="copilot" className="scroll-mt-20 px-4 py-12 sm:px-6 sm:py-20" aria-labelledby="copilot-title">
        {/* Navy in both themes, so its text is always white. */}
        <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl px-6 py-10 text-white sm:px-10 sm:py-14 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-14"
          style={{ background: "linear-gradient(135deg, #0e1d45 0%, #1d3f8f 100%)" }}>
          <div>
            <p className="flex flex-wrap gap-2 text-sm font-bold">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5" style={{ color: "#1d3f8f" }}><Sparkles size={15} aria-hidden="true" /> {t.eyebrow}</span>
              <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-white" style={{ background: "#0f766e" }}><Zap size={15} aria-hidden="true" /> {t.eyebrow2}</span>
            </p>
            <h2 id="copilot-title" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">{t.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">{t.intro}</p>
            <ol className="mt-8 space-y-5">
              {t.steps.map((s, i) => {
                const Icon = STEP_ICONS[i];
                return (
                  <li key={s.h} className="flex gap-4">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-white/15" aria-hidden="true"><Icon size={18} /></span>
                    <div>
                      <h3 className="font-semibold">{s.h}</h3>
                      <p className="mt-0.5 text-sm leading-relaxed text-white/80">{s.p}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/signup?next=/dashboard/auto-apply" className="rounded-full bg-white px-7 py-3 text-sm font-semibold hover:bg-white/90" style={{ color: "#1d3f8f" }}>{t.start}</Link>
              <HideIfPro>
                <Link href="/pricing" className="rounded-full border border-white/50 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10">{t.pro}</Link>
              </HideIfPro>
            </div>
            <HideIfPro><p className="mt-3 text-xs text-white/75">{t.proNote}</p></HideIfPro>
          </div>

          {/* A drawing of one prepared application, marked as an example. */}
          <div className="rounded-2xl bg-surface p-5 text-foreground shadow-xl sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-semibold text-foreground/60">{t.waiting}</span>
              <Badge tone="neutral">{t.sample}</Badge>
            </div>
            <div className="mt-4 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-lg font-bold leading-snug">{t.job}</p>
                <p className="mt-1 text-sm text-foreground/65">{t.place}</p>
              </div>
              <p className="flex-none rounded-xl bg-emerald-50 px-3 py-2 text-center text-emerald-700">
                <span className="block text-xl font-extrabold leading-none">92%</span>
                <span className="mt-1 block text-[11px] font-semibold">{t.match}</span>
              </p>
            </div>
            <ul className="mt-5 space-y-3 border-t border-border pt-5">
              {t.ready.map((r) => (
                <li key={r} className="flex items-center gap-2.5 text-sm font-medium">
                  <CheckCircle2 size={18} className="flex-none text-gold-600" aria-hidden="true" /> {r}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex gap-3" aria-hidden="true">
              <span className="flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 py-2.5 text-sm font-semibold text-white"><Send size={15} /> {t.review}</span>
              <span className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground/70">{t.skip}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-sand-100/50 py-14 sm:py-20" aria-labelledby="features-title">
        <div className="mx-auto max-w-6xl px-6">
          <h2 id="features-title" className="text-center text-3xl font-bold text-foreground sm:text-4xl">{t.gridTitle}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-foreground/70">{t.gridIntro}</p>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            <div className={cardClass}>
              <Head icon={<Search size={20} />} title={t.search.h} badge={<Badge tone="emerald">{t.free}</Badge>} />
              <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/70">{t.search.p(jobs ? jobs.toLocaleString("en-US") : null)}</p>
              <Link href="/jobs" className="mt-5 inline-block text-sm font-semibold text-emerald-700 hover:underline">{t.search.cta} {locale === "ar" ? "←" : "→"}</Link>
            </div>
            <div className={cardClass}>
              <Head icon={<FileText size={20} />} title={t.resume.h} badge={<Badge tone="emerald">{t.freeStart}</Badge>} />
              <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/70">{t.resume.p}</p>
              <div className="mt-5 space-y-2 text-sm">
                <p className="text-foreground/55 line-through">{t.resume.before}</p>
                <p className="rounded-lg bg-emerald-50 px-3 py-2 font-medium text-emerald-700">{t.resume.after}</p>
              </div>
            </div>
            <div className={cardClass}>
              <Head icon={<KanbanSquare size={20} />} title={t.tracker.h} />
              <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/70">{t.tracker.p}</p>
              <ol className="mt-5 grid grid-cols-4 gap-1.5 text-center text-[11px] font-semibold text-foreground/70">
                {t.tracker.stages.map((s, i) => (
                  <li key={s}>
                    <span className="mb-1.5 block h-2 rounded-full bg-emerald-600" style={{ opacity: 0.25 + i * 0.25 }} aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {CARDS.map(({ key, icon: Icon, pro }, i) => (
              <li key={key} className={`${cardClass} ${i < 4 ? "lg:col-span-3" : "lg:col-span-4"} ${i === CARDS.length - 1 ? "sm:col-span-2" : ""}`}>
                <Head icon={<Icon size={20} />} title={t.cards[key].h} badge={pro ? <Badge tone="gold">Pro</Badge> : undefined} />
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{t.cards[key].p}</p>
              </li>
            ))}
          </ul>

          <HideIfPro>
            <div className="mt-8 flex flex-col items-center gap-5 rounded-3xl border-2 border-gold-400 bg-gold-50 px-6 py-8 text-center sm:flex-row sm:justify-between sm:px-9 sm:text-start">
              <div>
                <p className="text-xl font-bold text-foreground sm:text-2xl">{t.bandTitle}</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/75">{t.bandBody}</p>
              </div>
              <Link href="/pricing" className="flex-none rounded-full bg-gold-400 px-9 py-3.5 text-base font-bold hover:opacity-90">{t.bandCta}</Link>
            </div>
            <p className="mt-6 text-center text-sm">
              <Link href="/pricing" className="font-semibold text-emerald-700 hover:underline">{t.compare} {locale === "ar" ? "←" : "→"}</Link>
            </p>
          </HideIfPro>
        </div>
      </section>
    </>
  );
}

/** The same two features, as the first thing under the headline. */
export function UsaHeroHighlights({ locale }: { locale: SeoLocale }) {
  const t = T[locale];
  const pill = "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-white shadow-sm transition-opacity hover:opacity-90";
  return (
    <p className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
      <a href="#copilot" className={pill} style={{ background: "#1d3f8f" }}><Sparkles size={16} aria-hidden="true" /> {t.eyebrow}</a>
      <a href="#copilot" className={pill} style={{ background: "#0f766e" }}><Zap size={16} aria-hidden="true" /> {t.eyebrow2}</a>
    </p>
  );
}
