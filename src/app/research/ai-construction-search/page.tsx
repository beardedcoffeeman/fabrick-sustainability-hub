import { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { FabrickPlatformCTA } from "@/components/layout/FabrickCTA";
import {
  Brain,
  ArrowRight,
  BarChart3,
  CheckCircle,
  Award,
  Settings,
  Star,
  Layers,
  Globe,
  AlertTriangle,
  TrendingUp,
  BookOpen,
  FlaskConical,
} from "lucide-react";
import {
  AIRankingsChart,
  AIPaidFreeChart,
  AICategoryHeatmap,
  AICategoryDeepDive,
} from "@/components/research/AIResearchCharts";
// Imported from the data module rather than the chart component: plain values
// cannot cross a "use client" boundary into a server component.
import { MODELS, STUDY, SEPTEMBER, CATEGORIES } from "@/components/research/aiStudyData";

// Everything quoted below is derived from the study data rather than typed by
// hand, so a re-run cannot leave stale figures in the copy.
const best = MODELS[0];
const worst = MODELS[MODELS.length - 1];
// Every model is scored on every question. "Correct" and "wrong" count the
// answers both judges marked that way; everything else, including answers the
// judges marked differently, is "partial".
const answered = (m: (typeof MODELS)[number]) => m.correct + m.partial + m.wrong;
const fewestWrong = MODELS.reduce((a, b) => (b.wrong / answered(b) < a.wrong / answered(a) ? b : a));
const lowestErrorRate = ((fewestWrong.wrong / answered(fewestWrong)) * 100).toFixed(1);
const worstErrorRate = ((worst.wrong / answered(worst)) * 100).toFixed(1);
const marksDropped = (100 - best.score).toFixed(1);
const bestFullyRight = ((best.correct / answered(best)) * 100).toFixed(1);
const bestMarkedDown = (((best.partial + best.wrong) / answered(best)) * 100).toFixed(1);
// Category averages across every model, weakest first.
const categoryAverages = Object.entries(CATEGORIES)
  .map(([name, row]) => {
    const vals = Object.values(row.scores);
    return { name, avg: vals.reduce((a, b) => a + b, 0) / vals.length };
  })
  .sort((a, b) => a.avg - b.avg);
const weakestCategories = categoryAverages.slice(0, 3);
const strongestCategory = categoryAverages[categoryAverages.length - 1];
const leadGroup = MODELS.filter((m) => m.band === 1);
const leadLow = leadGroup[leadGroup.length - 1].score;
const bandSizes = MODELS.reduce<Record<number, number>>((acc, m) => {
  acc[m.band] = (acc[m.band] ?? 0) + 1;
  return acc;
}, {});
const largestBand = Math.max(...Object.values(bandSizes));
// September addendum figures, derived so the copy cannot drift from the data.
const septemberUp = SEPTEMBER.filter((r) => (r.deltaPp ?? 0) > 0).length;
const septemberClear = SEPTEMBER.filter((r) => Math.abs(r.deltaPp ?? 0) > STUDY.tieBandPp).length;
const septemberBestGain = SEPTEMBER.reduce((a, b) => ((b.deltaPp ?? -99) > (a.deltaPp ?? -99) ? b : a));
const fmtDelta = (d: number | null) => (d === null ? "n/a" : `${d > 0 ? "+" : ""}${d.toFixed(1)}pp`);

export const metadata: Metadata = {
  title: "How Accurate is AI for UK Construction? | Fabrick Research",
  description: `Fabrick tested ${STUDY.models} AI models on ${STUDY.questions.toLocaleString()} technical UK construction questions across ${STUDY.categories} categories. The top ${leadGroup.length} scored ${leadLow}% to ${best.score}% and are too close to separate. Paid models beat free by ${STUDY.gapPp} percentage points.`,
  keywords: [
    "AI construction accuracy",
    "AI model comparison construction",
    "UK construction AI research",
    "AI building regulations test",
    "construction AI benchmark",
    "Claude Opus construction",
    "GPT construction accuracy",
    "Gemini construction",
  ],
  openGraph: {
    title: "How Accurate is AI for UK Construction? | Fabrick Research",
    description: `${STUDY.questions.toLocaleString()} questions. ${STUDY.models} AI models. ${STUDY.categories} categories. Fabrick's accuracy benchmark for AI in UK construction.`,
    url: "https://pulse.fabrick.agency/research/ai-construction-search",
  },
};

const heroStats = [
  { value: STUDY.questions.toLocaleString(), label: "Questions" },
  { value: String(STUDY.models), label: "AI Models" },
  { value: String(STUDY.categories), label: "Categories" },
  { value: `${best.score}%`, label: "Top Score", accent: true },
];

const methodology = [
  {
    icon: Settings,
    title: `${STUDY.questions.toLocaleString()} verified questions`,
    text: `Building regulations, British Standards, health and safety, fire safety, structural design and ${STUDY.categories - 5} other categories. Every reference answer is tied to a named clause, table or section in a published UK document, and was checked against published sources before it was used to mark anything.`,
    accent: "pink" as const,
  },
  {
    icon: Layers,
    title: `${STUDY.models} models, exact versions published`,
    text: `${STUDY.paidCount} paid and ${STUDY.freeCount} free models from Anthropic, OpenAI, Google, xAI, Mistral, DeepSeek, Moonshot and Perplexity. Each is listed with the precise API identifier tested, not just a marketing name.`,
    accent: "teal" as const,
  },
  {
    icon: CheckCircle,
    title: "Marked blind, by two AIs",
    text: `Each answer is marked Correct, Partial or Wrong by two models from different vendors, neither told which AI wrote the answer. The score is the average of the two marks. They gave the same mark ${STUDY.judgeAgreement}% of the time.`,
    accent: "pink" as const,
  },
  {
    icon: Star,
    title: "Identical prompt for every model",
    text: "No documents supplied, no web search requested, no follow-up questions. For most models this measures what they know unaided, which is how most people actually ask. The two Perplexity models search the web on every question by design, so their scores include that.",
    accent: "teal" as const,
  },
];

const findings = [
  {
    stat: `${best.score}%`,
    label: "Top score",
    text: `${best.name} had the highest score, with ${best.score}% of the marks available, but ${leadGroup.length} models finished within ${STUDY.tieBandPp} points of each other at the top and should be read as level. Both judges marked ${bestFullyRight}% of its answers fully correct.`,
    accent: "pink" as const,
  },
  {
    stat: `${STUDY.gapPp}pp`,
    label: "Paid versus free gap",
    text: `Paid models averaged ${STUDY.paidAvg}% against ${STUDY.freeAvg}% for free ones. If you use AI for construction work, the subscription is doing something.`,
    accent: "teal" as const,
  },
  {
    stat: `${lowestErrorRate}%`,
    label: "Lowest error rate",
    text: `Both judges marked ${fewestWrong.wrong} of ${fewestWrong.name}'s ${answered(fewestWrong).toLocaleString()} answers as wrong. For the weakest model, ${worst.name}, it was ${worst.wrong} of ${answered(worst).toLocaleString()} (${worstErrorRate}%).`,
    accent: "pink" as const,
  },
  {
    stat: `${bestMarkedDown}%`,
    label: "Marked down, top model",
    text: `At least one judge gave less than full marks to ${bestMarkedDown}% of the top model's answers, roughly one in ${Math.round(100 / Number(bestMarkedDown))}. That is the number to hold in your head before relying on any of this.`,
    accent: "teal" as const,
  },
  {
    stat: `${STUDY.judgeAgreement}%`,
    label: "Inter-judge agreement",
    text: `Two AI judges from different vendors gave the same mark to ${STUDY.judgeAgreement}% of the ${STUDY.responses.toLocaleString()} answers. Where they differed, the answer took the average of the two marks, so every answer counts towards a model's score.`,
    accent: "pink" as const,
  },
  {
    stat: `${STUDY.bands}`,
    label: "Groups, not places",
    text: `Models within ${STUDY.tieBandPp} percentage points of each other are too close to separate, so the ${STUDY.models} models resolve into ${STUDY.bands} groups. ${leadGroup.length} share the top group; the largest group has ${largestBand} models.`,
    accent: "teal" as const,
  },
];

const conclusions = [
  {
    title: `Read the table as ${STUDY.bands} groups, not ${STUDY.models} places.`,
    text: `Models within ${STUDY.tieBandPp} percentage points of each other are tied. ${leadGroup.length} models share the top group on ${leadLow}% to ${best.score}%, and the largest group holds ${largestBand}. Picking between models inside a group on these numbers would be reading noise.`,
  },
  {
    title: "Useful for recall. Not a substitute for a competent person.",
    text: `The top model still leaves ${marksDropped}% of the available marks on the table. For anything that carries safety, regulatory or contractual weight, check the answer against the published document before you act on it.`,
  },
  {
    title: "Ask for the clause, then go and read it.",
    text: "We scored the substance of each answer, not whether the clause number a model quoted was right, so treat a reference as a pointer to check. Used as a way into a document, not a replacement for it, these models save real time at low risk.",
  },
  {
    title: "Pay for the tool if the work matters.",
    text: `A ${STUDY.gapPp} percentage point gap between paid and free is not a rounding error. If AI is touching billable work, the free tier is the wrong place to do it.`,
  },
  {
    title: "Building services, access and energy rules are where models slip most.",
    text: `Averaged across all ${STUDY.models} models, the lowest scoring categories were ${weakestCategories[0].name} (${weakestCategories[0].avg.toFixed(0)}%), ${weakestCategories[1].name} (${weakestCategories[1].avg.toFixed(0)}%) and ${weakestCategories[2].name} (${weakestCategories[2].avg.toFixed(0)}%), against ${strongestCategory.avg.toFixed(0)}% for ${strongestCategory.name}. Whether a source is free to read does not explain it: the two British Standards categories scored above the freely published Approved Documents on thermal performance and access.`,
  },
  {
    title: "Newer versions scored higher, most of them by a little.",
    text: `${septemberUp === STUDY.septemberModels ? `All ${septemberUp}` : `${septemberUp} of the ${STUDY.septemberModels}`} models added in September 2026 scored above the version they replaced. ${septemberClear} of those gains are bigger than the ${STUDY.tieBandPp} point tie band, the largest being ${septemberBestGain.name} (${fmtDelta(septemberBestGain.deltaPp)}). The rest are too small to call, so check the version before assuming an upgrade.`,
  },
  {
    title: "Treat any figure here as a snapshot.",
    text: "Several models tested are preview releases, and providers change models behind the same name. We publish the exact version identifiers so you can tell whether a result still applies.",
  },
];

export default function AIConstructionSearchPage() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="bg-charcoal py-10 pb-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Research", href: "/research" },
              { label: "AI Accuracy in UK Construction" },
            ]}
          />

          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink/20">
              <Brain className="h-5 w-5 text-pink" />
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              <CheckCircle className="h-3 w-3" />
              Updated November 2026
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-playfair)] text-3xl font-bold md:text-5xl lg:text-6xl leading-tight max-w-4xl">
            How Accurate is AI for UK Construction?
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-400">
            {STUDY.questions.toLocaleString()} questions. {STUDY.models} AI models.{" "}
            {STUDY.categories} categories. Marked blind, with the workings published.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-4">
            {heroStats.map((s) => (
              <div key={s.label} className="bg-navy-light p-5 text-center">
                <p className={`text-2xl md:text-3xl font-bold ${s.accent ? "text-teal" : "text-pink"}`}>
                  {s.value}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/research/ai-construction-search/methodology"
            className="mt-6 inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            <FlaskConical className="h-4 w-4 text-teal" />
            Read the full methodology and limitations
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* Methodology summary */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 md:py-16">
        <div className="mb-8 max-w-3xl">
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy md:text-4xl">
            How we tested
          </h2>
          <p className="mt-2 text-warm-gray">
            The short version. The{" "}
            <Link
              href="/research/ai-construction-search/methodology"
              className="font-semibold text-teal underline underline-offset-2"
            >
              full methodology
            </Link>{" "}
            lists every model version, the scoring rubric, how the answers were verified, and where
            this study is weak.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {methodology.map((m) => {
            const Icon = m.icon;
            const accentBg = m.accent === "pink" ? "bg-pink/10" : "bg-teal/10";
            const accentFg = m.accent === "pink" ? "text-pink" : "text-teal";
            return (
              <div key={m.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accentBg}`}>
                  <Icon className={`h-5 w-5 ${accentFg}`} />
                </div>
                <h3 className="mt-4 text-base font-bold text-navy">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-warm-gray">{m.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Overall Rankings */}
      <section className="bg-cream-dark py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="h-5 w-5 text-teal" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
                Overall Rankings
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy md:text-4xl">
              All {STUDY.models} models, scored and grouped
            </h2>
            <p className="mt-2 text-warm-gray">
              Across {STUDY.questions.toLocaleString()} questions on UK construction standards and
              regulations. Models close enough to be tied are grouped rather than separated by
              place. Hover any bar for the margin on the score and the correct, partial and wrong
              split.
            </p>
          </div>
          <AIRankingsChart />
        </div>
      </section>

      {/* September 2026 addendum */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 md:py-16">
        <div className="mb-8 max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-teal" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
              September 2026 update
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy md:text-4xl">
            {STUDY.septemberModels} models released since July, tested the same way
          </h2>
          <p className="mt-2 text-warm-gray">
            The original {STUDY.julyModels} models were tested on 28 July 2026. These{" "}
            {STUDY.septemberModels} were released afterwards and were run in September with the
            same prompt, and are scored on the same {STUDY.questions.toLocaleString()} questions by
            the same blind judges. The July models were not re-run, so each comparison spans two
            collection dates as well as two versions. The chart above already includes them.
          </p>
        </div>
        <div className="overflow-x-auto rounded-2xl bg-white p-4 shadow-sm">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-cream-dark">
                <th className="px-3 py-3 text-left font-semibold text-navy">New model</th>
                <th className="px-3 py-3 text-right font-semibold text-navy">Score</th>
                <th className="px-3 py-3 text-right font-semibold text-navy">Overall place</th>
                <th className="px-3 py-3 text-left font-semibold text-navy">Replaces</th>
                <th className="px-3 py-3 text-right font-semibold text-navy">Previous score</th>
                <th className="px-3 py-3 text-right font-semibold text-navy">Change</th>
              </tr>
            </thead>
            <tbody>
              {SEPTEMBER.map((r) => (
                <tr key={r.id} className="border-b border-cream-dark/60">
                  <td className="px-3 py-2.5 font-medium text-navy">
                    {r.name}
                    <span className="ml-2 rounded bg-cream px-1.5 py-0.5 text-[11px] text-warm-gray">
                      {r.paid ? "Paid" : "Free"}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right font-semibold text-navy">{r.score}%</td>
                  <td className="px-3 py-2.5 text-right text-warm-gray">
                    {r.rank} of {STUDY.models} (group {r.band})
                  </td>
                  <td className="px-3 py-2.5 text-warm-gray">{r.predecessor ?? "n/a"}</td>
                  <td className="px-3 py-2.5 text-right text-warm-gray">
                    {r.predecessorScore === null ? "n/a" : `${r.predecessorScore}%`}
                  </td>
                  <td
                    className={`px-3 py-2.5 text-right font-semibold ${
                      (r.deltaPp ?? 0) > 0 ? "text-teal" : (r.deltaPp ?? 0) < 0 ? "text-pink" : "text-warm-gray"
                    }`}
                  >
                    {fmtDelta(r.deltaPp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-warm-gray">
          A change of {STUDY.tieBandPp} percentage points or less is inside the tie band and should
          be read as no change. One further model, Grok 4.6, was started but not completed and is not
          included; the{" "}
          <Link
            href="/research/ai-construction-search/methodology"
            className="font-semibold text-teal underline underline-offset-2"
          >
            methodology
          </Link>{" "}
          explains why.
        </p>
      </section>

      {/* Key Findings */}
      <section className="bg-charcoal py-12 md:py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <Award className="h-5 w-5 text-pink" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pink">
                Key Findings
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold md:text-4xl">
              What the data reveals about AI in UK construction
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {findings.map((f) => (
              <div key={f.label} className="rounded-2xl bg-navy-light p-6">
                <p className={`text-4xl font-bold ${f.accent === "pink" ? "text-pink" : "text-teal"}`}>
                  {f.stat}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {f.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-gray-300">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paid vs Free */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 md:py-16">
        <div className="mb-8 max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-pink" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pink">
              Paid vs Free
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy md:text-4xl">
            Is paying for AI worth it in construction?
          </h2>
          <p className="mt-2 text-warm-gray">
            &ldquo;Paid&rdquo; means a professional would need a paid subscription or paid API access
            to reach that model. The full definition is in the methodology.
          </p>
        </div>
        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-teal p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              Paid models average
            </p>
            <p className="mt-2 text-5xl font-bold">{STUDY.paidAvg}%</p>
            <p className="mt-1 text-sm text-white/80">{STUDY.paidCount} models tested</p>
          </div>
          <div className="rounded-2xl bg-pink p-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-white/80">
              Free models average
            </p>
            <p className="mt-2 text-5xl font-bold">{STUDY.freeAvg}%</p>
            <p className="mt-1 text-sm text-white/80">{STUDY.freeCount} models tested</p>
          </div>
        </div>
        <AIPaidFreeChart />
      </section>

      {/* Heatmap */}
      <section className="bg-cream-dark py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-3xl">
            <div className="flex items-center gap-2 mb-2">
              <Globe className="h-5 w-5 text-teal" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
                Category Heatmap
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy md:text-4xl">
              All {STUDY.categories} categories across all {STUDY.models} models
            </h2>
            <p className="mt-2 text-warm-gray">Green is good. Red is risky.</p>
          </div>
          <AICategoryHeatmap />
        </div>
      </section>

      {/* Deep dive */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 md:py-16">
        <div className="mb-8 max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="h-5 w-5 text-pink" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pink">
              Category Deep Dive
            </span>
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy md:text-4xl">
            Compare model performance by category
          </h2>
          <p className="mt-2 text-warm-gray">
            Select any of the {STUDY.categories} categories to see how each model performed.
          </p>
        </div>
        <AICategoryDeepDive />
      </section>

      {/* Conclusions */}
      <section className="bg-cream-dark py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-pink" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pink">
                Conclusions
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-navy md:text-4xl">
              What this means for UK construction professionals
            </h2>
          </div>
          <ol className="space-y-4">
            {conclusions.map((c, i) => (
              <li key={c.title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-charcoal text-sm font-bold text-white">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-base font-bold text-navy">{c.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-warm-gray">{c.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Footer note */}
      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-cream-dark bg-white p-6">
          <p className="text-sm leading-relaxed text-warm-gray">
            The original {STUDY.julyModels} models were tested on 28 July 2026.{" "}
            {STUDY.septemberModels} models released since then were tested on 7 and 15 September
            2026 with the same questions and prompt; the July models were not re-run. The results
            were last updated in November 2026 and cover {STUDY.responses.toLocaleString()} answers.
            The {STUDY.questions.toLocaleString()} questions were drafted by AI from published UK
            standards and Approved Documents, and each reference answer was checked against
            published sources before it was used; they have not been verified by a chartered
            professional. Answers were marked by two AI models from different vendors, blind to
            which model produced each answer, and scored as the average of the two marks.
            Exact model versions, the scoring rubric and the study&apos;s limitations are set out in
            the{" "}
            <Link
              href="/research/ai-construction-search/methodology"
              className="font-semibold text-teal underline underline-offset-2"
            >
              methodology
            </Link>
            .
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/research/ai-construction-search/methodology"
              className="inline-flex items-center gap-1.5 rounded-lg bg-charcoal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
            >
              <FlaskConical className="h-4 w-4" />
              Methodology
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 rounded-lg border border-cream-dark bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-cream"
            >
              <BookOpen className="h-4 w-4 text-teal" />
              All Research
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-lg border border-cream-dark bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-cream"
            >
              <BarChart3 className="h-4 w-4 text-teal" />
              Live Dashboards
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <FabrickPlatformCTA />
    </div>
  );
}
