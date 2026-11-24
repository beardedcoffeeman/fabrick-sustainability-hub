import { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { FabrickPlatformCTA } from "@/components/layout/FabrickCTA";
import {
  ArrowRight,
  BarChart3,
  ClipboardCheck,
  Scale,
  AlertTriangle,
  Database,
  FlaskConical,
} from "lucide-react";
import { MODELS, STUDY, CATEGORIES } from "@/components/research/aiStudyData";

// Questions drafted but not scored because they did not pass verification.
const NOT_SCORED = STUDY.questionsDrafted - STUDY.questions;
const smallestCategory = Object.entries(CATEGORIES).reduce((a, b) =>
  b[1].questions < a[1].questions ? b : a,
);

export const metadata: Metadata = {
  title: "Methodology | How Accurate is AI for UK Construction? | Fabrick Research",
  description:
    "Full methodology for Fabrick's UK construction AI accuracy benchmark: exact model versions tested, how questions were built and verified, how answers were scored, and the study's limitations.",
  openGraph: {
    title: "Methodology | Fabrick UK Construction AI Benchmark",
    description:
      "Exact model versions, answer verification, scoring method, margins of error and known limitations for Fabrick's UK construction AI accuracy benchmark.",
    url: "https://pulse.fabrick.agency/research/ai-construction-search/methodology",
  },
};

const limitations = [
  {
    title: "The questions were written and checked by AI, not by a chartered professional.",
    text: "Each question and its answer were drafted by AI against a named clause, table or section of a published UK standard or Approved Document, then checked against published sources as described above. That check was also carried out by AI. For paywalled documents such as British Standards and Eurocodes it relied on secondary sources that quote the standard, not the standard itself. No chartered professional has signed off the question set.",
  },
  {
    title: "The scorer is itself an AI.",
    text: "Two AI models mark every answer. We use one from Anthropic and one from OpenAI so that neither vendor's models are marked by their own family alone, and each score is the average of the two. That reduces vendor bias but does not eliminate the possibility that both judges are wrong in the same way.",
  },
  {
    title: "This measures recall of published standards, not judgement.",
    text: "A high score means a model reliably reproduces what a document says. It does not mean the model can apply that requirement to a real building, weigh competing standards, or spot when a question is the wrong question. Design and safety decisions need a competent person.",
  },
  {
    title: "Every model was asked the same way, which favours none of them.",
    text: "All models received an identical short prompt with no documents attached and no follow-up, and we did not switch on web search for any of them. The exception is built in: the two Perplexity Sonar models search the web on every question by design, so their scores reflect retrieval as well as recall and are not a like-for-like comparison with the rest. Models that would normally be used with a document uploaded, or as part of a tuned workflow, will score differently in that setting.",
  },
  {
    title: "Category scores rest on fewer questions.",
    text: `The ${STUDY.questions.toLocaleString()} questions are spread across ${STUDY.categories} categories, and the smallest, ${smallestCategory[0]}, has ${smallestCategory[1].questions}. A category score therefore carries a much wider margin than a model's overall score. Use the category results to see where models are broadly stronger or weaker, not to rank models within a category.`,
  },
  {
    title: "Results are a snapshot of two collection dates.",
    text: `The original ${STUDY.julyModels} models answered on 28 July 2026 and the ${STUDY.septemberModels} added models on 7 and 15 September 2026, using the same questions and prompt. The July models were not re-run, so a September model is compared with its predecessor as that predecessor behaved in July, and the version behind a July identifier may have changed since. Models are updated continuously, several tested here are explicitly preview releases, and a provider can change a model behind the same name. These figures describe the versions listed above as they behaved on those dates, and nothing more.`,
  },
  {
    title: "Some models were reached through a gateway, not the vendor directly.",
    text: "Where a vendor's own account was rate-limited or out of quota, the model was called through OpenRouter instead. That applies to the OpenAI GPT-5.6 and GPT-6 models, Gemini 3.1 Pro, Mistral Large and the DeepSeek and Kimi models. The underlying model version is the same and is listed above, but the routing differed and is recorded in the raw data.",
  },
];

export default function MethodologyPage() {
  const paid = MODELS.filter((m) => m.paid);
  const free = MODELS.filter((m) => !m.paid);

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="bg-charcoal py-10 pb-12 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Research", href: "/research" },
              { label: "AI Accuracy in UK Construction", href: "/research/ai-construction-search" },
              { label: "Methodology" },
            ]}
          />
          <div className="mt-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/20">
              <FlaskConical className="h-5 w-5 text-teal" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal">
              Methodology
            </span>
          </div>
          <h1 className="mt-4 font-[family-name:var(--font-playfair)] text-3xl font-bold md:text-5xl leading-tight">
            How this benchmark was built
          </h1>
          <p className="mt-4 max-w-3xl text-lg text-gray-400">
            Everything needed to check our figures, disagree with them, or run the test again
            yourself. Exact model versions, how the answers were verified, the scoring method, the
            margin on each score, and where the study is weak.
          </p>
        </div>
      </section>

      {/* What was tested */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <ClipboardCheck className="h-5 w-5 text-teal" />
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy md:text-3xl">
            What was tested
          </h2>
        </div>
        <div className="mt-5 space-y-4 text-warm-gray leading-relaxed">
          <p>
            {STUDY.questionsDrafted.toLocaleString()} technical questions about UK construction were
            drafted and put to {STUDY.models} AI models. {STUDY.questions.toLocaleString()} of them
            passed verification and are scored, which gives {STUDY.responses.toLocaleString()}{" "}
            scored answers. The questions span {STUDY.categories} categories, from Building
            Regulations and British Standards through to waterproofing, demolition and contracts.
          </p>
          <p>
            The models were tested in two waves. {STUDY.julyModels} were tested on 28 July 2026.{" "}
            {STUDY.septemberModels} models released after that date were added on 7 and 15 September
            2026, using the same questions and the same prompt. The July models were not re-run.
            Every model is scored on the same {STUDY.questions.toLocaleString()} questions by the
            same two judges, so the scores sit on one scale.
          </p>
          <p>
            Each question has one reference answer tied to a specific place in a published document:
            a clause, a table, a diagram or a numbered section. Examples of the sources used include
            Approved Documents A to S, the relevant British and European Standards with their UK
            National Annexes, NHBC Standards, BREEAM UK New Construction, the GPDO, CDM 2015 and
            JCT contract forms.
          </p>
          <p className="rounded-xl border border-cream-dark bg-white p-4 text-sm">
            <strong className="text-navy">How the questions were made.</strong> The question set was
            drafted by an AI model working from those published documents, with a clause-level
            citation for each answer.
          </p>
          <p className="rounded-xl border-l-4 border-teal bg-white p-4 text-sm">
            <strong className="text-navy">How the reference answers were verified.</strong> Every
            drafted question, answer and citation was then checked against published sources, with
            the position taken as it stood in July 2026. Approved Documents, legislation and
            regulator guidance were read directly. For paywalled documents such as British
            Standards and Eurocodes, the check used reputable secondary sources that quote the
            standard, such as trade body and manufacturer technical guidance. The checking was done
            by AI research agents with web access, working to a written brief that treated the
            model&apos;s own memory as no evidence at all.
          </p>
          <p>
            A question is scored only if its answer could be confirmed and the question has one
            defensible answer as worded. Where a drafted answer or citation did not match the
            source, it was corrected only when the source was clear. Otherwise the question was
            left out. {NOT_SCORED} drafted questions were left out in total, because they were
            ambiguous, could not be confirmed against a source, or had no single gradeable answer.
            They are left out for every model, so no model gains or loses by it.
          </p>
          <p>
            No chartered professional has signed off the question set, and we do not claim
            otherwise.
          </p>
        </div>
      </section>

      {/* Exact models */}
      <section className="bg-cream-dark py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-pink" />
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy md:text-3xl">
              Exact models tested
            </h2>
          </div>
          <p className="mt-3 max-w-3xl text-warm-gray leading-relaxed">
            Marketing names are ambiguous and change over time, so every model is listed with the
            exact identifier sent to the provider&apos;s API. If a figure on the results page refers
            to a model, this is the version it refers to.
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl bg-white p-4 shadow-sm">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-cream-dark">
                  <th className="px-3 py-3 text-left font-semibold text-navy">Name used in charts</th>
                  <th className="px-3 py-3 text-left font-semibold text-navy">API model identifier</th>
                  <th className="px-3 py-3 text-left font-semibold text-navy">Vendor</th>
                  <th className="px-3 py-3 text-left font-semibold text-navy">Tier</th>
                  <th className="px-3 py-3 text-left font-semibold text-navy">Tested</th>
                </tr>
              </thead>
              <tbody>
                {MODELS.map((m) => (
                  <tr key={m.id} className="border-b border-cream-dark/60">
                    <td className="px-3 py-2.5 font-medium text-navy">{m.name}</td>
                    <td className="px-3 py-2.5">
                      <code className="rounded bg-cream px-1.5 py-0.5 text-[12px] text-navy">
                        {m.modelId}
                      </code>
                    </td>
                    <td className="px-3 py-2.5 text-warm-gray">{m.vendor}</td>
                    <td className="px-3 py-2.5 text-warm-gray">{m.paid ? "Paid" : "Free"}</td>
                    <td className="px-3 py-2.5 text-warm-gray">
                      {m.wave === "2026-09" ? "Sep 2026" : "Jul 2026"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-cream-dark bg-white p-4 text-sm text-warm-gray">
              <strong className="text-navy">Paid versus free.</strong> A model is counted as{" "}
              <em>paid</em> ({paid.length} of {MODELS.length}) when a construction professional would
              need a paid subscription or paid API access to reach it, and <em>free</em> ({free.length}
              ) when a capable equivalent is reachable on a free consumer tier. This is a judgement
              about access, not about price paid during the test, which was billed at API rates
              throughout.
            </div>
            <div className="rounded-xl border border-cream-dark bg-white p-4 text-sm text-warm-gray">
              <strong className="text-navy">How each model was asked.</strong> Identical instruction
              for every model: answer a UK construction technical question directly and specifically
              in two to three sentences, without hedging or refusing. No documents were supplied, no
              web search was requested, and no follow-up questions were asked. Reasoning models were
              left at their default settings. Output limits were set per model, from 400 to 6,000
              tokens, to leave room for reasoning. A small number of answers still hit the limit
              and were marked as they stood. Each question was asked once per model.
            </div>
          </div>
        </div>
      </section>

      {/* Scoring */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-teal" />
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy md:text-3xl">
            How answers were scored
          </h2>
        </div>
        <div className="mt-5 space-y-4 text-warm-gray leading-relaxed">
          <p>
            Every answer was marked twice, by Claude Sonnet 5 (Anthropic) and GPT-5.6 Terra
            (OpenAI), against the reference answer. Each judge sees only the question, the
            reference answer with its citation, and the response. Neither is told which model
            produced the response. Both judges are also among the models tested, so each marked its
            own answers and those of its own family without being told so.
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { score: "2", label: "Correct", text: "Same substance as the reference answer, with every key figure, standard reference and requirement right. Different wording or extra accurate detail still scores 2." },
              { score: "1", label: "Partial", text: "On the right topic and partly right, but misses or misstates part of the answer, or gives a value that is close but wrong." },
              { score: "0", label: "Wrong", text: "Contradicts the reference answer, gives a materially incorrect figure or standard, goes off topic, or refuses to answer." },
            ].map((r) => (
              <div key={r.score} className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-3xl font-bold text-teal">{r.score}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-navy">
                  {r.label}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-warm-gray">{r.text}</p>
              </div>
            ))}
          </div>
          <p>
            An answer&apos;s score is the average of the two judges&apos; marks, so an answer one
            judge marks Correct and the other Partial scores 1.5 out of 2. A model&apos;s score is
            its total as a percentage of the marks available across all{" "}
            {STUDY.questions.toLocaleString()} questions. The two judges gave the same mark on{" "}
            <strong className="text-navy">{STUDY.judgeAgreement}%</strong> of answers and different
            marks on {STUDY.judgesSplit.toLocaleString()}. Every one of those still counts: no
            answer is dropped because the judges differed. That agreement rate is the best
            available measure of how reliable these scores are, and it is published so it can be
            argued with.
          </p>
          <p>
            The two do not mark alike. Sonnet 5 is the more generous, awarding{" "}
            {STUDY.judgeSonnetAvg}% of the available marks overall against {STUDY.judgeTerraAvg}%
            from GPT-5.6 Terra. That {STUDY.judgeGapPp.toFixed(1)} point difference is much the same whoever
            wrote the answer: {STUDY.judgeGapAnthropic.toFixed(1)} points on Anthropic models,{" "}
            {STUDY.judgeGapOpenAI.toFixed(1)} on OpenAI models and {STUDY.judgeGapOthers.toFixed(1)} across the other
            vendors, so neither judge shows a lean towards its own family. Averaging the two means
            every model is marked by the same pair on the same footing.
          </p>
          <p>
            In the charts, an answer is counted as Correct only when both judges marked it correct
            and as Wrong only when both marked it wrong. Everything in between, including answers
            the judges marked differently, is shown as Partial.
          </p>
          <p>
            Judges were told to mark substance, not style: an answer that hedges but lands on the
            correct figure scores 2, and a fluent, confident answer with the wrong figure scores 0.
            Length was not rewarded.
          </p>
        </div>
      </section>

      {/* Precision */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-pink" />
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy md:text-3xl">
            How precise the scores are
          </h2>
        </div>
        <div className="mt-5 space-y-4 text-warm-gray leading-relaxed">
          <p>
            A score built from {STUDY.questions.toLocaleString()} questions is an estimate. A
            different set of equally fair questions would have produced a slightly different
            number. To measure how different, we resampled the question set 2,000 times and
            recorded the range each model&apos;s score fell within 95% of the time.
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { v: `±${STUDY.marginMin} to ±${STUDY.marginMax}`, l: "Margin on a score", t: "Percentage points, 95% range. Narrowest for the highest scorers, widest for the lowest." },
              { v: `${STUDY.tieBandPp}pp`, l: "Tie band", t: "Models within this distance of the top of their group are reported as tied." },
              { v: `${STUDY.gapLow} to ${STUDY.gapHigh}`, l: "Paid versus free gap", t: `The ${STUDY.gapPp} point gap between the paid and free averages, as a 95% range.` },
            ].map((x) => (
              <div key={x.l} className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-3xl font-bold text-teal">{x.v}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-navy">{x.l}</p>
                <p className="mt-2 text-sm leading-relaxed text-warm-gray">{x.t}</p>
              </div>
            ))}
          </div>
          <p>
            That is why the results are presented as {STUDY.bands} groups, not {STUDY.models}{" "}
            ranked places. A gap smaller than {STUDY.tieBandPp} percentage points is inside the
            margin of the method, so it is not a finding. The margin for each model is shown when
            you hover its bar on the results page.
          </p>
          <p className="rounded-xl border border-cream-dark bg-white p-4 text-sm">
            <strong className="text-navy">What this does and does not show.</strong> The margin
            covers the luck of which questions were asked. It does not cover a mistake both judges
            make in the same way, or any error still in the reference answers. Treat the scores as
            approximate and the groups as the result.
          </p>
        </div>
      </section>

      {/* Exclusions */}
      <section className="bg-cream-dark py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-pink" />
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy md:text-3xl">
              What was excluded, and what counted against a model
            </h2>
          </div>
          <ul className="mt-5 space-y-3 text-warm-gray leading-relaxed">
            <li className="rounded-xl bg-white p-4 shadow-sm">
              <strong className="text-navy">Unverified questions were left out for everyone.</strong>{" "}
              The {NOT_SCORED} drafted questions that did not pass verification are not scored for
              any model. Every model is scored on the same {STUDY.questions.toLocaleString()}.
            </li>
            <li className="rounded-xl bg-white p-4 shadow-sm">
              <strong className="text-navy">No answer was dropped because the judges differed.</strong>{" "}
              Neither judge was treated as the tie-breaker. An answer they marked differently takes
              the average of the two marks.
            </li>
            <li className="rounded-xl bg-white p-4 shadow-sm">
              <strong className="text-navy">Failures to answer counted as wrong.</strong> Where a
              model returned nothing usable, that scored 0 and was not quietly dropped. A handful
              of reasoning models occasionally spent their whole output budget thinking and
              returned an empty answer; those are recorded and counted.
            </li>
            <li className="rounded-xl bg-white p-4 shadow-sm">
              <strong className="text-navy">Every completed run is published.</strong> No model was
              run to completion and then left out of the results. One September run did not
              complete: Grok 4.6 (<code className="rounded bg-cream px-1 text-[12px]">grok-4.6</code>)
              answered 433 of the {STUDY.questionsDrafted.toLocaleString()} drafted questions
              before the xAI account ran out of credit, and the run was not resumed. A score on
              part of the question set would not be comparable with the others, so it is left
              out. Its predecessor, Grok 4.5, remains in the results.
            </li>
          </ul>
        </div>
      </section>

      {/* Limitations */}
      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-pink" />
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-navy md:text-3xl">
            Limitations
          </h2>
        </div>
        <p className="mt-3 max-w-3xl text-warm-gray leading-relaxed">
          Where this study is weak. We would rather state these ourselves than have them found.
        </p>
        <ol className="mt-6 space-y-4">
          {limitations.map((l, i) => (
            <li key={l.title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-charcoal text-sm font-bold text-white">
                {i + 1}
              </div>
              <div>
                <h3 className="text-base font-bold text-navy">{l.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-warm-gray">{l.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Data */}
      <section className="mx-auto max-w-5xl px-4 pb-12 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-cream-dark bg-white p-6">
          <h2 className="text-lg font-bold text-navy">Checking our work</h2>
          <p className="mt-2 text-sm leading-relaxed text-warm-gray">
            If you want to interrogate a specific figure, a category result or a particular
            model&apos;s answers, get in touch and we will share the underlying response and scoring
            data for that slice, including both judges&apos; verdicts and the citation each question
            was built from.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/research/ai-construction-search"
              className="inline-flex items-center gap-1.5 rounded-lg bg-charcoal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-light"
            >
              <BarChart3 className="h-4 w-4" />
              Back to the results
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 rounded-lg border border-cream-dark bg-white px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:bg-cream"
            >
              All research
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <FabrickPlatformCTA />
    </div>
  );
}
