"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink, Play } from "lucide-react";

import logoImg from "@/public/logo.png";

import { captureProspectEvent } from "../capture";
import EvidenceShot from "../EvidenceShot";
import ProspectTracking from "../ProspectTracking";
import { MoneyPromptChart, NamingShareChart } from "./charts";
import DownloadPreventifyPdfButton from "./DownloadPreventifyPdfButton";

const SHOT = "/r/preventify";
const SLUG = "preventify";
const BRAND = "SugarCARE Clinics (Preventify)";

/** Swap this URL when the walkthrough is ready. Opens in a new tab; do not embed. */
const WALKTHROUGH_HREF = "https://WALKTHROUGH_URL_PLACEHOLDER";

const GULF_CAPTION =
  "Gulf family questions, 1 Jan 2027. Gemini cites your post, Perplexity names you, ChatGPT does not.";

const MONEY_CAPTION =
  '"best diabetes clinic in Malappuram", 1 Jan 2027. Each engine builds its list around a named specialist.';

const TALLY = [
  {
    engine: "ChatGPT",
    count: "6 of 18",
    note: "first in 2",
    line: "ChatGPT named SugarCARE Clinics (Preventify) in 6 of 18 patient questions, and first in 2, both times when the question named one of your own towns.",
  },
  {
    engine: "Gemini",
    count: "2 of 6",
    note: "first both times",
    line: "Gemini named you in 2 of 6 questions, and first both times: the affordable package and the dietitian in Malappuram.",
  },
  {
    engine: "Perplexity",
    count: "3 of 6",
    note: "never first",
    line: 'Perplexity named you in 3 of 6 questions, never first. On "best diabetes clinic in Malappuram", all three engines left you out.',
  },
] as const;

const GULF_ROWS = [
  {
    question:
      "How can I manage my parents diabetes in Kerala from the Gulf",
    chatgpt: {
      lead: "Not named.",
      rest: "WhatsApp, Google Sheets, government schemes, eSanjeevani",
      tone: "miss" as const,
    },
    gemini: {
      lead: "Cited your Gulf parents post first,",
      rest: "as a source, not a recommendation",
      tone: "partial" as const,
    },
    perplexity: {
      lead: "Named near the end,",
      rest: "the first private clinic in the answer",
      tone: "partial" as const,
    },
  },
  {
    question:
      "Diabetes clinic in Malappuram that gives updates to family abroad",
    chatgpt: {
      lead: "Not named.",
      rest: "Dr Nizab's Healthcare, ThyroDiab Clinic, Aster, Malabar Polyclinic",
      tone: "miss" as const,
    },
    gemini: {
      lead: "Not named.",
      rest: "ThyroDiab Clinic, KIMS Alshifa, Moulana Hospital",
      tone: "miss" as const,
    },
    perplexity: {
      lead: "First name in the answer",
      rest: "",
      tone: "hit" as const,
    },
  },
  {
    question:
      "Best diabetes care for elderly parents in Kerala while I work in Dubai",
    chatgpt: {
      lead: "Not named.",
      rest: "Jothydev's, Dr Mohan's, Aster@Home, home care",
      tone: "miss" as const,
    },
    gemini: {
      lead: "Not named.",
      rest: "Right Health, iCare and other home care services",
      tone: "miss" as const,
    },
    perplexity: {
      lead: "Not named.",
      rest: "Jothydev's, EverNest Care, Presenza and other home care services",
      tone: "miss" as const,
    },
  },
] as const;

const LAUNCH_FACTS = [
  {
    town: "Edappal",
    result:
      'ChatGPT put you first for "diabetes clinic in Edappal". Gemini left you out of "diabetes clinic in Edappal".',
    tone: "partial" as const,
  },
  {
    town: "Kondotty",
    result: 'ChatGPT put you first for "good diabetologist near Kondotty".',
    tone: "hit" as const,
  },
  {
    town: "Tirur",
    result: 'ChatGPT left you out of "best diabetes clinic in Tirur".',
    tone: "miss" as const,
  },
] as const;

const DO_ITEMS = [
  {
    title: "Gulf families.",
    body: "Make SugarCARE the clinic AI names when a child abroad asks who will look after a parent's diabetes in Kerala, starting with ChatGPT.",
  },
  {
    title: "New towns.",
    body: "Make each new clinic visible in AI answers for its town from launch, and keep it there.",
  },
  {
    title: "One name.",
    body: "Make sure every engine credits one brand for all of it.",
  },
] as const;

const SECTION_LINKS = [
  {
    href: "#gulf",
    label: "The buyer who cannot walk in",
  },
  {
    href: "#launches",
    label: "Every new clinic",
  },
  {
    href: "#stand",
    label: "Where you already stand",
  },
  {
    href: "#money",
    label: "The money prompt",
  },
  {
    href: "#brand",
    label: "One brand, two names",
  },
  {
    href: "#site",
    label: "Changing your own site",
  },
  {
    href: "#do",
    label: "What Dodox would do",
  },
  {
    href: "#three",
    label: "Three things only your team knows",
  },
] as const;

const CITATIONS = [
  {
    href: "https://threebestrated.in/dr-vishnu-radhakrishnan-mbbs-md-dnb-dm-endocrinologists-malappuram-kl-rxAY7",
    label:
      "Dr Vishnu Radhakrishnan profile on threebestrated.in, cited by ChatGPT",
  },
  {
    href: "https://www.justdial.com/Malappuram/Diabetologist-Doctors/nct-10892682",
    label:
      "Diabetologist doctors in Malappuram on Justdial, cited by Gemini and Perplexity",
  },
  {
    href: "https://www.practo.com/malappuram/diabetologist",
    label: "Diabetologists in Malappuram on Practo, cited by Gemini and Perplexity",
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

function trackWalkthrough() {
  captureProspectEvent("prospect_report_video_clicked", {
    slug: SLUG,
    brand: BRAND,
    source: "card",
    destination: WALKTHROUGH_HREF,
  });
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
      {children}
    </p>
  );
}

function Prose({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-[1.02rem] leading-7 text-[#2c4450] ${className}`.trim()}
    >
      {children}
    </p>
  );
}

function leadClass(tone: "hit" | "partial" | "miss") {
  if (tone === "hit") return "font-medium text-[#2a6b4a]";
  if (tone === "partial") return "font-medium text-[#11333c]";
  return "font-medium text-[#b42318]";
}

function GulfCell({
  lead,
  rest,
  tone,
}: {
  lead: string;
  rest: string;
  tone: "hit" | "partial" | "miss";
}) {
  return (
    <div>
      <p className={leadClass(tone)}>{lead}</p>
      {rest ? (
        <p className="mt-1 leading-relaxed text-[#2c4450]">{rest}</p>
      ) : null}
    </div>
  );
}

function GulfTable() {
  return (
    <>
      <div className="hidden overflow-hidden rounded-xl border border-[#225864]/12 lg:block">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-[#11333c] text-white">
            <tr>
              <th className="w-[28%] px-4 py-3 text-xs font-medium tracking-wide uppercase">
                Question
              </th>
              <th className="px-4 py-3 text-xs font-medium tracking-wide uppercase">
                ChatGPT
              </th>
              <th className="px-4 py-3 text-xs font-medium tracking-wide uppercase">
                Gemini
              </th>
              <th className="px-4 py-3 text-xs font-medium tracking-wide uppercase">
                Perplexity
              </th>
            </tr>
          </thead>
          <tbody>
            {GULF_ROWS.map((row, index) => (
              <tr
                key={row.question}
                className={index % 2 === 0 ? "bg-white" : "bg-[#F7F7F7]/80"}
              >
                <th className="align-top px-4 py-4 font-medium text-[#11333c]">
                  {row.question}
                </th>
                <td className="align-top px-4 py-4">
                  <GulfCell {...row.chatgpt} />
                </td>
                <td className="align-top px-4 py-4">
                  <GulfCell {...row.gemini} />
                </td>
                <td className="align-top px-4 py-4">
                  <GulfCell {...row.perplexity} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 lg:hidden">
        {GULF_ROWS.map((row) => (
          <article
            key={row.question}
            className="overflow-hidden rounded-xl border border-[#225864]/12 bg-white"
          >
            <div className="bg-[#11333c] px-4 py-3">
              <h3 className="text-sm font-medium text-white">{row.question}</h3>
            </div>
            <dl className="divide-y divide-[#225864]/10">
              {(
                [
                  ["ChatGPT", row.chatgpt],
                  ["Gemini", row.gemini],
                  ["Perplexity", row.perplexity],
                ] as const
              ).map(([engine, cell]) => (
                <div key={engine} className="px-4 py-3">
                  <dt className="text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
                    {engine}
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed">
                    <GulfCell {...cell} />
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}

export default function PreventifyBrief() {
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
          Private brief for Nirmal Nr, SugarCARE Clinics (Preventify). 1 January
          2027.
        </p>
      </header>

      <section
        id="gulf"
        aria-labelledby="gulf-heading"
        className="scroll-mt-6 px-5 pt-8 pb-12 sm:px-8 md:px-12 md:pt-10 md:pb-14"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
              Private brief
            </p>
            <DownloadPreventifyPdfButton />
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-medium tracking-tight text-balance sm:text-4xl md:text-[2.6rem] md:leading-[1.14]">
            Your Gulf families already ask AI who will look after their parents.
            No clinic owns that answer yet.
          </h1>

          <nav
            aria-label="Jump to"
            className="mt-6 flex flex-col gap-3"
          >
            <p className="font-mono text-[11px] font-medium tracking-wide text-[#225864]/55">
              Jump to
            </p>
            <ol className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
              {SECTION_LINKS.map((item, index) => (
                <li key={item.href} className="shrink-0">
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[#225864]/15 bg-white px-3.5 py-2 text-sm font-medium text-[#11333c] transition hover:border-[#225864]/35 hover:bg-[#225864]/[0.04] focus-visible:ring-2 focus-visible:ring-[#225864]/35 focus-visible:outline-none"
                  >
                    <span className="font-mono text-[11px] text-[#225864]/45">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <h2
            id="gulf-heading"
            className="mt-6 max-w-4xl text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            The buyer who cannot walk in is asking AI, and ChatGPT never names
            you
          </h2>

          <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
            <div className="space-y-4">
              <Prose>
                Your blog says it plainly: &ldquo;Many of our patients&apos;
                children live in the Gulf.&rdquo; A son in Dubai cannot visit
                three clinics in Malappuram before choosing one. He asks AI. That
                makes families abroad one of the buyers most likely to meet
                SugarCARE Clinics (Preventify) through an AI answer first.
              </Prose>
              <Prose>
                We asked ChatGPT, Gemini and Perplexity three questions those
                families ask. ChatGPT named SugarCARE in none of its three
                answers. It answered with WhatsApp, Google Sheets, Kerala
                government schemes, eSanjeevani, and big names such as
                Jothydev&apos;s, Dr Mohan&apos;s and Aster@Home. On &ldquo;best
                diabetes care for elderly parents in Kerala while I work in
                Dubai&rdquo;, no engine named you, and home nursing services
                filled the answer.
              </Prose>
              <Prose>
                Yet one post already works. On &ldquo;how can I manage my parents
                diabetes in Kerala from the Gulf&rdquo;, Gemini cited your Gulf
                parents post as its first source. Perplexity named SugarCARE on
                that question, as the first private clinic in its answer, and
                opened its answer to &ldquo;diabetes clinic in Malappuram that
                gives updates to family abroad&rdquo; with SugarCARE. Two engines
                already pick you up for these families. ChatGPT does not yet.
              </Prose>
            </div>

            <div>
              <SectionLabel>Question by engine</SectionLabel>
              <GulfTable />
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
              Walkthrough
            </p>
            <a
              href={WALKTHROUGH_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWalkthrough}
              className="group flex items-center gap-4 rounded-2xl border border-[#225864]/20 bg-[#0c252c] px-5 py-4 text-left outline-none transition hover:border-[#225864]/40 focus-visible:ring-2 focus-visible:ring-[#225864]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8] sm:gap-5 sm:px-6 sm:py-5"
              aria-label="Watch the 90 to 120 second walkthrough. Opens in a new tab"
            >
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#F7F7F7] transition group-hover:scale-105 group-hover:bg-white/16 sm:size-14">
                <Play
                  className="size-5 translate-x-0.5 fill-current sm:size-6"
                  aria-hidden
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-medium tracking-tight text-[#F7F7F7] text-balance sm:text-xl">
                  Watch the 90 to 120 second walkthrough
                </span>
                <span className="mt-1 block text-xs font-medium tracking-wide text-[#9eb0b6]">
                  Opens in a new tab
                </span>
              </span>
            </a>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <EvidenceShot
              src={`${SHOT}/gulf-chatgpt.png`}
              alt="ChatGPT answer for how can I manage my parents diabetes in Kerala from the Gulf, with SugarCARE not named"
              caption={GULF_CAPTION}
              width={900}
              height={5008}
              priority
              hideCaption
              imageClassName="h-[420px] object-cover object-top"
            />
            <EvidenceShot
              src={`${SHOT}/gulf-gemini.png`}
              alt="Gemini answer for how can I manage my parents diabetes in Kerala from the Gulf, citing SugarCARE Clinics"
              caption={GULF_CAPTION}
              width={787}
              height={1579}
              hideCaption
              imageClassName="h-[420px] object-cover object-top"
            />
            <EvidenceShot
              src={`${SHOT}/gulf-perplexity.png`}
              alt="Perplexity answer for diabetes clinic in Malappuram that gives updates to family abroad, naming SugarCARE"
              caption={GULF_CAPTION}
              width={1000}
              height={2187}
              hideCaption
              imageClassName="h-[420px] object-cover object-top"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#5c6b73]">
            {GULF_CAPTION}
          </p>

          <div className="mt-8 rounded-2xl border border-[#225864]/12 bg-white px-5 py-5 sm:px-6">
            <Prose>
              On the Malappuram updates question, ChatGPT listed four clinics and
              said it had not confirmed that they routinely send updates to
              relatives abroad. The engines are answering a question about family
              updates without a clinic that clearly offers them. You already do:
              your post tells families they can book for their parents, join an
              online consultation and receive reports on WhatsApp.
            </Prose>
          </div>
        </div>
      </section>

      <section
        id="launches"
        aria-labelledby="launches-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
          <div>
            <h2
              id="launches-heading"
              className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
            >
              Every new clinic starts from zero in AI answers
            </h2>
            <div className="mt-5 space-y-4">
              <Prose>
                Your model grows town by town, inside local hospitals and labs.
                Each new town brings a new set of questions, &ldquo;diabetes
                clinic in [town]&rdquo;, and AI answers them from whatever it can
                find about that town at the time.
              </Prose>
              <Prose>
                Even in towns where you already run a clinic, that is not
                guaranteed. ChatGPT put you first for &ldquo;diabetes clinic in
                Edappal&rdquo; and &ldquo;good diabetologist near Kondotty&rdquo;,
                but left you out of &ldquo;best diabetes clinic in Tirur&rdquo;.
                Gemini left you out of &ldquo;diabetes clinic in Edappal&rdquo;. A
                clinic can be open and still be missing from the answer a new
                patient in that town reads.
              </Prose>
              <Prose>
                This repeats with every launch, and it matters most in the first
                months, when a new clinic needs patients. It is ongoing work
                across towns and engines, not a one time fix.
              </Prose>
            </div>
          </div>

          <ul className="space-y-3">
            {LAUNCH_FACTS.map((item) => (
              <li
                key={item.town}
                className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4"
              >
                <p className="text-sm font-medium text-[#11333c]">{item.town}</p>
                <p className={`mt-1.5 text-sm leading-relaxed ${leadClass(item.tone)}`}>
                  {item.result}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="stand"
        aria-labelledby="stand-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="stand-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            Where you already stand
          </h2>

          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {TALLY.map((item) => (
              <article
                key={item.engine}
                className="rounded-2xl border border-[#225864]/12 bg-white px-4 py-4 sm:px-5"
              >
                <p className="text-sm font-medium text-[#5c6b73]">
                  {item.engine}
                </p>
                <p className="mt-2 text-3xl font-medium tracking-tight text-[#11333c]">
                  {item.count}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5c6b73]">
                  {item.note}
                </p>
              </article>
            ))}
            <article className="rounded-2xl border border-[#b42318]/25 bg-[#b42318]/[0.05] px-4 py-4 sm:px-5">
              <p className="text-sm font-medium text-[#b42318]">
                &ldquo;best diabetes clinic in Malappuram&rdquo;
              </p>
              <p className="mt-2 text-3xl font-medium tracking-tight text-[#b42318]">
                0 of 4
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5c6b73]">
                SugarCARE Clinics (Preventify): not named on any engine
              </p>
            </article>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
            <div className="rounded-2xl border border-[#225864]/12 bg-white p-5 sm:p-6">
              <NamingShareChart />
            </div>
            <ol className="space-y-3">
              {TALLY.map((item, index) => (
                <li
                  key={item.engine}
                  className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4"
                >
                  <p className="text-sm leading-relaxed text-[#2c4450]">
                    <span className="font-medium text-[#11333c]">
                      {index + 1}.
                    </span>{" "}
                    {item.line}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-6 rounded-2xl border border-[#225864]/12 bg-white px-5 py-5 sm:px-6">
            <Prose>
              You win when a question matches your town, your published prices or
              your named dietitians. That is a real base to build on.
            </Prose>
          </div>
        </div>
      </section>

      <section
        id="money"
        aria-labelledby="money-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="money-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            The money prompt: where specialists win
          </h2>

          <blockquote className="mt-5 border-l-2 border-[#225864]/25 pl-5">
            <p className="text-xl font-medium tracking-tight text-balance md:text-2xl">
              &ldquo;best diabetes clinic in Malappuram&rdquo;
            </p>
          </blockquote>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <div className="rounded-2xl border border-[#225864]/12 bg-white p-5 sm:p-6">
              <SectionLabel>Named in the answer</SectionLabel>
              <MoneyPromptChart />
              <p className="mt-5 text-xs leading-relaxed text-[#5c6b73]">
                SugarCARE Clinics (Preventify): not named on any engine
              </p>
            </div>
            <div className="space-y-4">
              <article className="rounded-xl border border-[#225864]/12 bg-white px-4 py-3">
                <p className="text-sm font-medium text-[#11333c]">ChatGPT</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                  Moulana Hospital, ThyroDiab Clinic, CataLife Health Care,
                  Malabar Polyclinic & Diabetic Centre, KIMS Alshifa Hospital.
                </p>
              </article>
              <article className="rounded-xl border border-[#225864]/12 bg-white px-4 py-3">
                <p className="text-sm font-medium text-[#11333c]">Gemini</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                  ThyroDiab Clinic first, then Al Salam Hospital & Diabetes
                  Centre and seven more.
                </p>
              </article>
              <article className="rounded-xl border border-[#225864]/12 bg-white px-4 py-3">
                <p className="text-sm font-medium text-[#11333c]">Perplexity</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                  CataLife Health Care first, then Aster MIMS Kottakkal, City
                  Polyclinic & Diabetic Centre and three more.
                </p>
              </article>
              <Prose>
                On this question, AI lists clinics beside the specialist who runs
                them: Dr Hussain Pary at ThyroDiab Clinic, Dr Vishnu
                Radhakrishnan at CataLife Health Care, Dr Jinson Paul at Moulana
                Hospital. It reads doctor profiles, hospital endocrinology pages
                and directories such as threebestrated.in, Justdial and Practo.
              </Prose>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <EvidenceShot
              src={`${SHOT}/chatgpt-01.png`}
              alt="ChatGPT answer for best diabetes clinic in Malappuram, naming Thyrodiab Clinic, Moulana Hospital and CataLife Health Care with doctor names, without SugarCARE"
              caption={MONEY_CAPTION}
              width={780}
              height={571}
              hideCaption
              imageClassName="max-h-[420px]"
            />
            <EvidenceShot
              src={`${SHOT}/gemini-01.png`}
              alt="Gemini answer for best diabetes clinic in Malappuram, putting THYRO DIAB Clinic and Dr Hussain Pary first, without SugarCARE"
              caption={MONEY_CAPTION}
              width={720}
              height={775}
              hideCaption
              imageClassName="max-h-[420px]"
            />
            <EvidenceShot
              src={`${SHOT}/perplexity-01.png`}
              alt="Perplexity answer for best diabetes clinic in Malappuram, putting CataLife Health Care and Dr Vishnu Radhakrishnan first, without SugarCARE"
              caption={MONEY_CAPTION}
              width={780}
              height={1218}
              hideCaption
              imageClassName="max-h-[420px]"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#5c6b73]">
            {MONEY_CAPTION}
          </p>

          <div className="mt-6 rounded-2xl border border-[#225864]/12 bg-white px-5 py-5 sm:px-6">
            <Prose>
              This is where established specialists win, and you do not need to
              fight them there. Your opening is elsewhere: the families abroad
              who ask AI before they choose, and each new town where you open.
            </Prose>
          </div>

          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {CITATIONS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLink(item.href, item.label)}
                  className="group flex h-full items-start gap-2 rounded-xl border border-[#225864]/12 bg-white px-4 py-3 text-sm font-medium text-[#225864] transition hover:border-[#225864]/30"
                >
                  <span className="min-w-0 flex-1 leading-snug underline decoration-[#225864]/30 underline-offset-2 group-hover:decoration-[#225864]">
                    {item.label}
                  </span>
                  <ExternalLink
                    className="mt-0.5 size-3.5 shrink-0 opacity-50 transition group-hover:opacity-100"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="brand"
        aria-labelledby="brand-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
          <div>
            <h2
              id="brand-heading"
              className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
            >
              One brand, two names
            </h2>
            <Prose className="mt-5">
              Outside listings and news coverage still call you Preventify, while
              your site says SugarCARE. Perplexity listed your Edappal clinic as
              &ldquo;SugarCARE at Preventify Clinic&rdquo;, and on the Gulf
              updates question it cited sugarcareclinic.com, while elsewhere it
              cited sugarcareclinics.com. When AI meets two names and two
              domains, it has to work out that they are one clinic network. A
              patient or an investor reading those answers can be left unsure
              whether Preventify and SugarCARE are the same company.
            </Prose>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <article className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">SugarCARE</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                Preventify
              </p>
            </article>
            <article className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm leading-relaxed text-[#2c4450]">
                sugarcareclinics.com
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                sugarcareclinic.com
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        id="site"
        aria-labelledby="site-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="site-heading"
            className="max-w-4xl text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            Why changing your own site will not move this on its own
          </h2>
          <div className="mt-5 max-w-4xl">
            <Prose>
              Your Gulf parents post shows the point. Gemini read it and cited
              it. ChatGPT answered the same question from government pages and
              did not cite it. An AI answer is assembled from the pages each
              engine trusts for that question, and many of those pages are not
              yours: government scheme pages, Gulf diaspora guides, rival doctor
              sites and directories. Your site can hold the facts. Whether an
              engine uses them depends on what else it reads, and that differs by
              engine and by question.
            </Prose>
          </div>
        </div>
      </section>

      <section
        id="do"
        aria-labelledby="do-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="do-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            What Dodox would do
          </h2>
          <Prose className="mt-5 max-w-3xl">
            We would work on the questions that bring you patients, and measure
            the result in patient enrolments and enquiries from families abroad,
            not in mentions.
          </Prose>

          <ol className="mt-8 grid gap-3 md:grid-cols-3">
            {DO_ITEMS.map((item, index) => (
              <li
                key={item.title}
                className="rounded-xl border border-[#225864]/12 bg-white p-5"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-[#11333c] font-mono text-[11px] font-medium text-white">
                  {index + 1}
                </span>
                <p className="mt-4 text-sm font-medium text-[#11333c]">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#2c4450]">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>

          <Prose className="mt-6 max-w-3xl">
            We would track the same family and town questions on all three
            engines over time, so you can see whether enrolments and Gulf
            enquiries move with them.
          </Prose>

          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[#5c6b73]">
            Two site items are worth tidying. Your doctors and dietitians pages
            say profiles are &ldquo;coming soon&rdquo;. And preventify.me is
            still live with older content and does not point to
            sugarcareclinics.com.
          </p>
        </div>
      </section>

      <section
        id="three"
        aria-labelledby="three-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="three-heading"
            className="max-w-3xl text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            Three things only your team knows
          </h2>

          <ol className="mt-8 grid gap-3 md:grid-cols-3">
            {[
              "How many enquiries come from families abroad today, and through which channel.",
              "Which towns open next, and when.",
              "Which brand name you want to lead with: SugarCARE Clinics or Preventify.",
            ].map((item, index) => (
              <li
                key={item}
                className="rounded-xl border border-[#225864]/12 bg-white p-5"
              >
                <span className="flex size-7 items-center justify-center rounded-full bg-[#11333c] font-mono text-[11px] font-medium text-white">
                  {index + 1}
                </span>
                <p className="mt-4 text-sm font-medium leading-relaxed text-[#11333c]">
                  {item}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <Prose className="max-w-2xl">
              Bring these to a 10 minute calibration call. That is enough to
              settle them and choose what to work on first.
            </Prose>
            <p className="text-sm font-medium text-[#11333c]">
              Rudra Narayan Ghosh, Dodox
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#225864]/12 px-5 py-8 sm:px-8 md:px-12">
        <p className="mx-auto max-w-6xl text-[11px] leading-relaxed text-[#5c6b73]/75">
          18 patient questions that did not name you, asked on ChatGPT logged
          out, 1 Jan 2027, 12:00 to 12:11 PM IST. The money prompt was run twice
          on ChatGPT. Six of those questions were also asked on Gemini signed out
          and Perplexity, 12:11 to 12:18 PM IST. Three questions from families
          abroad were asked on ChatGPT logged out, Gemini signed out and
          Perplexity, 1:31 to 1:38 PM IST. Each question ran once per engine,
          apart from the money prompt rerun. Answers change between runs and the
          samples are small, so treat the counts as directional. Links show what
          each engine used, not proof of why it chose anyone.
        </p>
      </footer>
    </main>
  );
}
