"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";

import logoImg from "@/public/logo.png";

import { captureProspectEvent } from "../capture";
import ProspectTracking from "../ProspectTracking";
import {
  LinkSourcesChart,
  MoneyPromptChart,
  NamingShareChart,
} from "./charts";
import EvidenceShot from "../EvidenceShot";

const SHOT = "/r/100xengineers";
const SLUG = "100xengineers";
const BRAND = "100xEngineers";

const STRENGTH_ROWS = [
  {
    strength: "Audience",
    verified:
      "YouTube channel at 300K subscribers. Codebasics is at 1.6M, Krish Naik at 1.55M",
    ai: "Never mentioned",
  },
  {
    strength: "1,150+ cohort alumni",
    verified:
      "Your own figure. We found no outside source that backs it up yet",
    ai: "Never mentioned",
  },
  {
    strength: "Community",
    verified:
      'Claimed on your site. One independent review calls it "a real part of the value"',
    ai: "Once, by Claude",
  },
  {
    strength: "Buildathon, incubation, Demo Day",
    verified: "On your own pages only",
    ai: "Never mentioned",
  },
] as const;

function trackLink(url: string, source: string) {
  captureProspectEvent("prospect_report_citation_clicked", {
    slug: SLUG,
    brand: BRAND,
    url,
    source,
  });
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
      {children}
    </p>
  );
}

export default function Engineers100xBrief() {
  return (
    <main className="min-w-0 overflow-x-hidden bg-[#FAFAF8] pb-0 text-[#11333c]">
      <ProspectTracking slug={SLUG} brand={BRAND} />

      <header className="flex items-center justify-between gap-4 border-b border-[#225864]/10 px-5 py-4 sm:px-8 md:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#11333c] transition hover:opacity-80"
          aria-label="Dodox home"
        >
          <Image
            src={logoImg}
            alt=""
            width={22}
            height={22}
            className="size-[22px] object-contain"
            priority
          />
          <span className="text-lg font-medium tracking-tight">Dodox</span>
        </Link>
        <p className="max-w-[16rem] text-right text-[11px] leading-snug text-[#5c6b73] sm:max-w-md sm:text-xs">
          Private brief for Siddhant Goswami, 100xEngineers. 30 December 2026.
        </p>
      </header>

      <section className="px-5 pt-10 pb-8 sm:px-8 md:px-12 md:pt-14 md:pb-10">
        <h1 className="max-w-3xl text-3xl font-medium tracking-tight text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
          1,150+ alumni. AI gives the engineer to Codebasics and Skillfyme.
        </h1>
      </section>

      {/* AI sees a community */}
      <section
        aria-labelledby="sees-heading"
        className="border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="sees-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            AI sees a community. It sends the engineer elsewhere.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#5c6b73] md:text-[1.05rem]">
            Asked for a cohort for software engineers, Claude picks Codebasics
            because it is &ldquo;built for people who already code&rdquo;. You
            come second, for anyone who wants &ldquo;something broader, with a
            community&rdquo;. ChatGPT sends the working developer to Interview
            Kickstart, Skillfyme and SkillSprint, and named you in none of six
            answers. Not one answer we logged mentions your 1,150+ alumni.
          </p>

          <div className="mt-10 rounded-2xl border border-[#225864]/12 bg-white p-5 sm:p-6">
            <NamingShareChart />
            <p className="mt-5 text-xs leading-relaxed text-[#5c6b73]">
              Answers that named 100xEngineers when the buyer&apos;s question did
              not mention you.
            </p>
          </div>
        </div>
      </section>

      {/* How AI picks */}
      <section
        aria-labelledby="picks-heading"
        className="border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="picks-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            How AI picks: different sources, and a role for each name
          </h2>

          <div className="mt-8 rounded-2xl border border-[#225864]/12 bg-white p-5 sm:p-6">
            <LinkSourcesChart />
            <p className="mt-5 text-xs leading-relaxed text-[#5c6b73]">
              Where the links pointed when the buyer&apos;s question did not
              mention you. ChatGPT leans on course pages. Claude leans on outside
              guides, and it cited the same one every time it named you.
            </p>
          </div>

          <ul className="mt-8 space-y-3">
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                Codebasics, on Claude.
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                Picked first: &ldquo;short, weekend-based, built for people who
                already code, and much cheaper&rdquo;.
              </p>
            </li>
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                Skillfyme, on ChatGPT.
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                &ldquo;My overall pick&rdquo; for the hands on LLM and AI agents
                bootcamp.
              </p>
            </li>
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                AIEngg.dev, on Gemini.
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                First, for &ldquo;Experienced software engineers wanting
                practical system design, evals, and production architecture
                without fluff.&rdquo;
              </p>
            </li>
            <li className="rounded-xl border border-[#b42318]/25 bg-[#b42318]/[0.04] px-5 py-4">
              <p className="text-sm font-medium text-[#b42318]">
                100xEngineers, when named
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                Claude: &ldquo;something broader, with a community&rdquo;.
                ChatGPT: &ldquo;a builder-oriented cohort rather than a
                university-branded certificate&rdquo;. Gemini: &ldquo;Engineers
                and builders wanting a long-running, project-heavy
                cohort&rdquo;. Never first.
              </p>
            </li>
          </ul>

          <p className="mt-6 text-base leading-relaxed text-[#5c6b73]">
            Rivals are cast as the engineer&apos;s pick. You are cast as the
            broader, longer option, so a buyer who says &ldquo;I&apos;m a
            developer&rdquo; is pointed past you.
          </p>
        </div>
      </section>

      {/* The money prompt */}
      <section
        aria-labelledby="money-heading"
        className="border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="money-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            The money prompt
          </h2>

          <blockquote className="mt-6 border-l-2 border-[#225864]/25 pl-5">
            <p className="text-xl font-medium tracking-tight text-balance md:text-2xl">
              &ldquo;best hands on LLM and AI agents bootcamp in India for
              working developers&rdquo;
            </p>
          </blockquote>

          <div className="mt-8 rounded-2xl border border-[#225864]/12 bg-white p-5 sm:p-6">
            <SectionLabel>ChatGPT, logged out, six runs</SectionLabel>
            <MoneyPromptChart />
          </div>

          <p className="mt-5 text-base leading-relaxed text-[#5c6b73]">
            Private bootcamps win here, so this is not an IIT only question.
          </p>

          <div className="mt-8">
            <EvidenceShot
              src={`${SHOT}/chatgpt-money-prompt.png`}
              alt="ChatGPT shortlist for best hands on LLM and AI agents bootcamp in India for working developers, with Skillfyme marked My overall pick"
              caption='ChatGPT, logged out, 30 Dec 2026. Skillfyme is first, marked "My overall pick".'
              width={758}
              height={884}
              priority
              imageClassName="max-h-[640px]"
            />
          </div>

          <div className="mt-8 space-y-4 text-base leading-relaxed text-[#5c6b73]">
            <p>
              Skillfyme&apos;s cited page is titled &ldquo;Generative AI &amp;
              Agentic AI Course in India&rdquo; and speaks to &ldquo;developers
              and data professionals&rdquo;. Interview Kickstart came in with a
              partner&apos;s name attached, as &ldquo;Interview Kickstart + PwC
              India&rdquo;, and that page was cited in four runs.
            </p>
            <p>
              None of the links here was an outside review. Our reading: these
              names get in because the source describes one course for one kind
              of learner, in the words of the question. That is a clear role, not
              a bigger brand.
            </p>
          </div>

          <ul className="mt-6 space-y-2">
            <li>
              <a
                href="https://www.skillfyme.com/courses/generative-ai-agentic-ai-masters-program"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackLink(
                    "https://www.skillfyme.com/courses/generative-ai-agentic-ai-masters-program",
                    "Skillfyme course page",
                  )
                }
                className="group inline-flex max-w-full items-start gap-2 text-sm font-medium text-[#225864] underline decoration-[#225864]/30 underline-offset-2 transition hover:decoration-[#225864]"
              >
                <span>
                  Skillfyme course page, cited by ChatGPT
                </span>
                <ExternalLink
                  className="mt-0.5 size-3.5 shrink-0 opacity-50 transition group-hover:opacity-100"
                  aria-hidden
                />
              </a>
            </li>
            <li>
              <a
                href="https://www.skillsprinttech.com/courses/agentic-ai-engineer-bootcamp"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackLink(
                    "https://www.skillsprinttech.com/courses/agentic-ai-engineer-bootcamp",
                    "SkillSprint bootcamp page",
                  )
                }
                className="group inline-flex max-w-full items-start gap-2 text-sm font-medium text-[#225864] underline decoration-[#225864]/30 underline-offset-2 transition hover:decoration-[#225864]"
              >
                <span>
                  SkillSprint bootcamp page, cited by ChatGPT
                </span>
                <ExternalLink
                  className="mt-0.5 size-3.5 shrink-0 opacity-50 transition group-hover:opacity-100"
                  aria-hidden
                />
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* What you have */}
      <section
        aria-labelledby="have-heading"
        className="border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="have-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            What you have, and what AI repeats about you
          </h2>

          <div className="mt-8 hidden overflow-hidden rounded-xl border border-[#225864]/12 lg:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#11333c] text-white">
                <tr>
                  <th className="px-4 py-3 text-xs font-medium tracking-wide uppercase">
                    Strength
                  </th>
                  <th className="px-4 py-3 text-xs font-medium tracking-wide uppercase">
                    What we could verify
                  </th>
                  <th className="px-4 py-3 text-xs font-medium tracking-wide uppercase">
                    Does AI repeat it?
                  </th>
                </tr>
              </thead>
              <tbody>
                {STRENGTH_ROWS.map((row, index) => (
                  <tr
                    key={row.strength}
                    className={index % 2 === 0 ? "bg-white" : "bg-[#F7F7F7]/80"}
                  >
                    <th className="align-top px-4 py-4 font-medium text-[#11333c]">
                      {row.strength}
                    </th>
                    <td className="align-top px-4 py-4 text-[#5c6b73]">
                      {row.verified}
                    </td>
                    <td className="align-top px-4 py-4 font-medium text-[#b42318]">
                      {row.ai}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 space-y-3 lg:hidden">
            {STRENGTH_ROWS.map((row) => (
              <article
                key={row.strength}
                className="overflow-hidden rounded-xl border border-[#225864]/12 bg-white"
              >
                <div className="bg-[#11333c] px-4 py-3">
                  <h3 className="text-sm font-medium text-white">
                    {row.strength}
                  </h3>
                </div>
                <dl className="divide-y divide-[#225864]/10">
                  <div className="px-4 py-3">
                    <dt className="text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
                      What we could verify
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-[#5c6b73]">
                      {row.verified}
                    </dd>
                  </div>
                  <div className="px-4 py-3">
                    <dt className="text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
                      Does AI repeat it?
                    </dt>
                    <dd className="mt-1 text-sm font-medium leading-relaxed text-[#b42318]">
                      {row.ai}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <p className="mt-8 text-base leading-relaxed text-[#5c6b73]">
            Your alumni are the asset to build on. Rivals can match a syllabus,
            but not the careers of people you have already taught. Today that
            proof lives mostly on your own pages, so AI has little to repeat.
          </p>

          <div className="mt-8">
            <EvidenceShot
              src={`${SHOT}/claude-codebasics-first.png`}
              alt="Claude ranking Codebasics first and 100xEngineers second for best applied generative AI cohort in India for software engineers"
              caption="Claude, 29 Dec 2026. Codebasics first, 100xEngineers second."
              width={700}
              height={530}
              imageClassName="max-h-[560px]"
            />
          </div>

          <div className="mt-8 space-y-4 text-base leading-relaxed text-[#5c6b73]">
            <p>
              One guide was cited in every ChatGPT and Claude buyer answer that
              named you. It credits your &ldquo;Large alumni community&rdquo;,
              yet its &ldquo;Best for&rdquo; column says &ldquo;Builders, PMs,
              founders&rdquo; for you and &ldquo;Engineers with 2+ years&rdquo;
              for Codebasics. It also still lists Cohort 9.
            </p>
            <p>
              <a
                href="https://hiteshmotwani.com/best-ai-bootcamps-in-india/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackLink(
                    "https://hiteshmotwani.com/best-ai-bootcamps-in-india/",
                    "Hitesh Motwani",
                  )
                }
                className="font-medium text-[#225864] underline decoration-[#225864]/30 underline-offset-2 transition hover:decoration-[#225864]"
              >
                Best AI Bootcamps in India, Hitesh Motwani
              </a>
            </p>
            <p>
              Claude&apos;s own reasons for Codebasics were format and price, not
              the guide&apos;s label. The label is a separate problem: the page
              that speaks for you files engineers under someone else.
            </p>
          </div>
        </div>
      </section>

      {/* Where you can win */}
      <section
        aria-labelledby="win-heading"
        className="border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#2a6b4a] uppercase">
            Our reading
          </p>
          <h2
            id="win-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            Where you can win first
          </h2>

          <ol className="mt-8 space-y-4">
            <li className="rounded-xl border border-[#45ab8d]/35 bg-[#45ab8d]/[0.07] px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                1. Closest: applied, live cohorts for working engineers. Claude
                already places you 2nd, 2nd and 3rd on these questions.
              </p>
            </li>
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                2. Next: hands on LLM and agents bootcamps. Private bootcamps
                already make ChatGPT&apos;s list here.
              </p>
            </li>
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                3. Later: broad &ldquo;best Generative AI courses&rdquo;. IIT
                Kharagpur was named in all six ChatGPT answers to that question.
              </p>
            </li>
          </ol>

          <p className="mt-8 text-base leading-relaxed text-[#5c6b73]">
            Editing your own site will not settle this on its own. When a buyer
            asks about you by name, both assistants say independent proof is
            thin. ChatGPT: &ldquo;most easily accessible testimonials are
            self-published rather than independently verified&rdquo;. Claude:
            &ldquo;I found very little independent feedback on
            100xEngineers&rdquo;.
          </p>
        </div>
      </section>

      {/* What we would do */}
      <section
        aria-labelledby="do-heading"
        className="border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="do-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            What we would do
          </h2>

          <ol className="mt-8 space-y-4">
            {[
              "Settle the role you want AI to give you. If the engineer is the buyer, that role has to be the one outside pages repeat.",
              "Work the sources each assistant uses. For Claude, the guide that already lists you, with its cohort date and its label. For ChatGPT, the course pages it reads on the bootcamp question.",
              "Put alumni proof where you do not control the page. Named outcomes, published where a buyer or an assistant can check them.",
              "Retest the same questions. Compare who gets named, and in what role.",
            ].map((item, index) => (
              <li
                key={item}
                className="flex gap-4 rounded-xl border border-[#225864]/12 bg-white p-5"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#11333c] font-mono text-[11px] font-medium text-white">
                  {index + 1}
                </span>
                <p className="text-sm leading-relaxed text-[#5c6b73]">{item}</p>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-sm leading-relaxed text-[#5c6b73]/80">
            Two site items are worth tidying. Your refund pages disagree:
            /p-refund-policy says &ldquo;All payments are final and
            non-refundable.&rdquo; while /refund considers requests within the
            first 2 live classes. Claude read the first and warned &ldquo;since
            you can&apos;t get your money back.&rdquo; And no page on your site
            is a course page for engineers alone.
          </p>
        </div>
      </section>

      {/* Three things */}
      <section
        aria-labelledby="three-heading"
        className="border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="three-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            Three things only your team knows
          </h2>

          <ol className="mt-8 space-y-4">
            {[
              "Which learner matters most for Cohort 10: engineers, or founders and PMs.",
              "Which alumni outcomes can be published and checked.",
              "Which refund policy applies to which product.",
            ].map((item, index) => (
              <li
                key={item}
                className="flex gap-4 rounded-xl border border-[#225864]/12 bg-white p-5"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#11333c] font-mono text-[11px] font-medium text-white">
                  {index + 1}
                </span>
                <p className="text-sm font-medium leading-relaxed text-[#11333c]">
                  {item}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-8 text-base leading-relaxed text-[#5c6b73]">
            Bring these to our January call. The first ten minutes are enough to
            settle them and choose what to test first.
          </p>
          <p className="mt-6 text-sm font-medium text-[#11333c]">
            Rudra Narayan Ghosh, Dodox
          </p>
        </div>
      </section>

      <footer className="border-t border-[#225864]/12 px-5 py-8 sm:px-8 md:px-12">
        <p className="mx-auto max-w-3xl text-[11px] leading-relaxed text-[#5c6b73]/75">
          Buyer questions that did not name you, asked on 29 and 30 Dec 2026.
          ChatGPT logged out, Gemini signed out, Claude and Perplexity signed in.
          Claude ran once per question. Answers change between runs and the
          samples are small, so treat the counts as directional. Links show what
          each assistant used, not proof of why it chose anyone.
        </p>
      </footer>
    </main>
  );
}
