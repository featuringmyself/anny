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

const STRENGTH_ROWS = [
  {
    strength: "Nine clinics in small towns",
    verified:
      "Clinic pages for towns across Malappuram, Kozhikode, Palakkad and Thrissur, run inside local hospitals and labs",
    lead: "Only for your own towns.",
    tone: "miss" as const,
    ai: "ChatGPT first for Edappal and Kondotty, fourth near Pattambi. Not named for Tirur, Kozhikode or Calicut.",
  },
  {
    strength: "Published prices",
    verified:
      "Metabolic Health Check ₹1,799, programmes from ₹300 a month",
    lead: "Yes.",
    tone: "hit" as const,
    ai: "ChatGPT second for the affordable package, citing the ₹1,799 check. Gemini first, citing plans from ₹300 a month. Perplexity second, calling you the lowest priced private programme it found.",
  },
  {
    strength: "Named dietitians",
    verified: "Dietitians named on the Tirur and Edappal clinic pages",
    lead: "Yes.",
    tone: "hit" as const,
    ai: 'Gemini first for "dietitian for diabetes in Malappuram", ChatGPT third. Perplexity did not name you.',
  },
  {
    strength: "Diabetes and BP cared for together",
    verified:
      "Your positioning across diabetes, BP, weight and related conditions",
    lead: "Once.",
    tone: "partial" as const,
    ai: 'ChatGPT added you after its list of five for "clinic that treats diabetes and BP together in Kerala".',
  },
  {
    strength: "Families in the Gulf",
    verified:
      "Your blog speaks to children in the Gulf arranging care for parents in Kerala",
    lead: "No clinic at all.",
    tone: "miss" as const,
    ai: "ChatGPT named no clinic or doctor for this question.",
  },
  {
    strength: "60,000+ patients in Kerala",
    verified: "Your own figure",
    lead: "Never mentioned.",
    tone: "miss" as const,
    ai: "",
  },
] as const;

const TALLY = [
  {
    engine: "ChatGPT",
    count: "6 of 18",
    line: "ChatGPT named SugarCARE Clinics (Preventify) in 6 of 18 patient questions, and first in 2, both times when the question named one of your own towns.",
  },
  {
    engine: "Gemini",
    count: "2 of 6",
    line: "Gemini named you in 2 of 6 questions, and first both times: the affordable package and the dietitian in Malappuram.",
  },
  {
    engine: "Perplexity",
    count: "3 of 6",
    line: 'Perplexity named you in 3 of 6 questions, never first. On "best diabetes clinic in Malappuram", all three engines left you out.',
  },
] as const;

const ROLES = [
  {
    title: "ThyroDiab Clinic, Dr Hussain Pary.",
    body: "First on Gemini and first in ChatGPT's list for “best diabetes clinic in Malappuram”. Gemini cited his own site, drhussainpary.com, alongside the clinic site.",
    highlight: false,
  },
  {
    title: "CataLife Health Care, Dr Vishnu Radhakrishnan.",
    body: "First on Perplexity for the same question, and first when we reran it on ChatGPT. ChatGPT linked his profile on threebestrated.in.",
    highlight: false,
  },
  {
    title: "Dr Mohan's Diabetes Specialities Centre.",
    body: "First on Gemini and Perplexity for “best diabetes hospital in Kozhikode”, and first on ChatGPT for “best diabetologist in Calicut”, with Dr Nisanth T V named.",
    highlight: false,
  },
] as const;

const WIN_ITEMS = [
  {
    kicker: "Closest:",
    body: "price, dietitian and combined diabetes and BP questions. AI already names you on these, and your own pages are what it quotes.",
    tone: "win" as const,
  },
  {
    kicker: "Next:",
    body: "your own towns. You are first for Edappal and Kondotty on ChatGPT, but not for Tirur, and Gemini did not name you for Edappal.",
    tone: "neutral" as const,
  },
  {
    kicker: "Open ground:",
    body: "families in the Gulf managing a parent's diabetes. ChatGPT named no clinic, so any clinic that publishes how it helps those families can become the answer.",
    tone: "neutral" as const,
  },
  {
    kicker: "Later:",
    body: 'district and city "best clinic" questions, where the shortlist is built from named specialists.',
    tone: "neutral" as const,
  },
] as const;

const DO_ITEMS = [
  {
    title: "Give AI a named specialist to attach to SugarCARE.",
    body: "The doctors who lead your care, published where a patient or an engine can check them.",
  },
  {
    title: "Work the sources each engine uses for the district questions:",
    body: "the doctor directories and listings on Justdial, Practo and threebestrated.in, with one consistent name.",
  },
  {
    title: "Settle the name.",
    body: 'Outside listings and news coverage still say Preventify, your site says SugarCARE, and Perplexity listed you for Edappal as "SugarCARE at Preventify Clinic". One name, repeated everywhere, gives AI one clinic to credit.',
  },
  {
    title: "Claim the open ground.",
    body: "Publish how SugarCARE supports families in the Gulf, where no clinic was named.",
  },
  {
    title: "Retest the same questions.",
    body: "Compare who gets named, and in what role.",
  },
] as const;

const SECTION_LINKS = [
  { href: "#win", label: "Where you can win first" },
  { href: "#do", label: "What we would do" },
  { href: "#three", label: "Three things only your team knows" },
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

      <section className="px-5 pt-8 pb-10 sm:px-8 md:px-12 md:pt-12 md:pb-12">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
              Private brief
            </p>
            <DownloadPreventifyPdfButton />
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-medium tracking-tight text-balance sm:text-4xl md:text-[2.6rem] md:leading-[1.14]">
            AI names SugarCARE when it can quote a fact. For &ldquo;best diabetes
            clinic in Malappuram&rdquo;, it names doctors.
          </h1>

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
                  {item.engine === "ChatGPT"
                    ? "first in 2"
                    : item.engine === "Gemini"
                      ? "first both times"
                      : "never first"}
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
                SugarCARE Clinics (Preventify): not named in any run
              </p>
            </article>
          </div>

          <nav
            aria-label="Jump to"
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="font-mono text-[11px] font-medium tracking-wide text-[#225864]/55">
              Jump to
            </p>
            <ol className="flex flex-wrap gap-2">
              {SECTION_LINKS.map((item, index) => (
                <li key={item.href}>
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
        </div>
      </section>

      <section
        id="knows"
        aria-labelledby="knows-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start">
          <div>
            <h2
              id="knows-heading"
              className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
            >
              AI knows your towns and your prices. It does not know your doctors.
            </h2>
            <div className="mt-5 space-y-4">
              <Prose>
                When a patient asks for a diabetes clinic in Edappal or a
                diabetologist near Kondotty, ChatGPT puts SugarCARE Clinics
                (Preventify) first. When the question asks for a price or a
                dietitian, AI quotes your own pages: the ₹1,799 Metabolic Health
                Check, plans from ₹300 a month, and the dietitians named on your
                Tirur and Edappal pages. Gemini put you first on both of those
                questions.
              </Prose>
              <Prose>
                Ask &ldquo;best diabetes clinic in Malappuram&rdquo; and you are
                gone. None of ChatGPT, Gemini or Perplexity named you. Each one
                built its shortlist around a named specialist: Dr Hussain Pary at
                ThyroDiab Clinic, Dr Vishnu Radhakrishnan at CataLife Health Care,
                Dr Jinson Paul at Moulana Hospital. Your doctors page says
                &ldquo;Our doctors&apos; profiles are coming soon.&rdquo;
              </Prose>
            </div>
          </div>

          <div className="rounded-2xl border border-[#225864]/12 bg-white p-5 sm:p-6">
            <NamingShareChart />
            <ul className="mt-5 space-y-2 text-sm leading-relaxed text-[#2c4450]">
              {TALLY.map((item) => (
                <li key={item.engine}>{item.line}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-6xl">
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
              <span className="mt-1 block text-sm leading-relaxed text-[#b7c7cc]">
                Walkthrough for Nirmal Nr, SugarCARE Clinics (Preventify)
              </span>
              <span className="mt-1 block text-xs font-medium tracking-wide text-[#9eb0b6]">
                Watch walkthrough (opens in a new tab)
              </span>
            </span>
          </a>
        </div>
      </section>

      <section
        id="picks"
        aria-labelledby="picks-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="picks-heading"
            className="max-w-3xl text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            How AI picks: a named doctor, and a role for each clinic
          </h2>
          <Prose className="mt-5 max-w-3xl">
            When the question is about a district or a city, AI answers with
            people. It lists clinics next to the specialist who runs them, and it
            reads hospital endocrinology pages and doctor directories such as
            threebestrated.in, Justdial and Practo to find those names.
          </Prose>

          <ul className="mt-8 grid gap-3 md:grid-cols-3">
            {ROLES.map((role) => (
              <li
                key={role.title}
                className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4"
              >
                <p className="text-sm font-medium text-[#11333c]">{role.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#2c4450]">
                  {role.body}
                </p>
              </li>
            ))}
          </ul>

          <article className="mt-3 rounded-xl border border-[#b42318]/25 bg-[#b42318]/[0.04] px-5 py-5">
            <p className="text-sm font-medium text-[#b42318]">
              SugarCARE Clinics (Preventify), when named
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              <div>
                <p className="text-sm font-medium text-[#11333c]">
                  The town clinic:
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                  first on ChatGPT for Edappal and Kondotty.
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-[#11333c]">
                  The affordable option:
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                  Gemini first for the affordable package, and Perplexity listed
                  you eighth on the Kerala question, outside its main table,
                  under &ldquo;Tight budget&rdquo;.
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-[#11333c]">
                  The dietitian clinic:
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                  Gemini first, ChatGPT third, naming Dt. Shehala, Dt. Neethu
                  and Dt. Anjana.
                </p>
              </div>
            </div>
          </article>

          <div className="mt-6 rounded-2xl border border-[#225864]/12 bg-white px-5 py-5 sm:px-6">
            <Prose>
              Your rivals are cast as the specialist to see. You are cast as the
              nearby, affordable or diet led option. That is a real role, and it
              is why you win the questions that ask for it. It is not the role a
              patient uses when they ask which clinic is best.
            </Prose>
          </div>
        </div>
      </section>

      <section
        id="money"
        aria-labelledby="money-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="money-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            The money prompt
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
                Across ChatGPT&apos;s first run, ChatGPT&apos;s rerun, Gemini and
                Perplexity. SugarCARE Clinics (Preventify) was not named in any
                run.
              </p>
            </div>
            <div className="space-y-3">
              <Prose>
                Five of your nine clinics are in Malappuram district: Kondotty,
                Areekode, Chemmad, Tirur and Edappal. This is the question your
                home district asks.
              </Prose>
              <article className="rounded-xl border border-[#225864]/12 bg-white px-4 py-3">
                <p className="text-sm font-medium text-[#11333c]">ChatGPT</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                  ChatGPT opened by recommending Moulana Hospital, Perinthalmanna,
                  then ThyroDiab Clinic, and named a doctor beside four of its
                  five picks.
                </p>
              </article>
              <article className="rounded-xl border border-[#225864]/12 bg-white px-4 py-3">
                <p className="text-sm font-medium text-[#11333c]">Gemini</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                  Gemini put ThyroDiab Clinic first, naming Dr Hussain Pary, and
                  described it as focusing &ldquo;on diabetes (Type 1, Type 2,
                  and gestational), thyroid disorders, metabolic health, CGM, and
                  insulin pump therapy&rdquo;. It also notes the clinic&apos;s
                  locations include Tirur, where you have a clinic.
                </p>
              </article>
              <article className="rounded-xl border border-[#225864]/12 bg-white px-4 py-3">
                <p className="text-sm font-medium text-[#11333c]">Perplexity</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                  Perplexity put CataLife first and named Dr Vishnu
                  Radhakrishnan.
                </p>
              </article>
              <Prose className="pt-1">
                The pages behind these answers are doctor profiles, hospital
                endocrinology departments and doctor directories. None of them is
                a review of your clinics.
              </Prose>
              <div className="rounded-2xl border border-[#225864]/12 bg-white px-5 py-4">
                <Prose>
                  Our reading: at district level, AI is not choosing between
                  clinics. It is choosing between specialists it can name. Your
                  clinic pages give it a place, hours and a price. They do not
                  yet give it a doctor.
                </Prose>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <EvidenceShot
              src={`${SHOT}/chatgpt-01.png`}
              alt="ChatGPT answer for best diabetes clinic in Malappuram, naming Thyrodiab Clinic, Moulana Hospital and CataLife Health Care with doctor names, without SugarCARE"
              caption="ChatGPT logged out, Gemini signed out and Perplexity, 1 Jan 2027. SugarCARE is not named in any of the three."
              width={780}
              height={571}
              priority
              hideCaption
              imageClassName="max-h-[420px]"
            />
            <EvidenceShot
              src={`${SHOT}/gemini-01.png`}
              alt="Gemini answer for best diabetes clinic in Malappuram, putting THYRO DIAB Clinic and Dr Hussain Pary first, without SugarCARE"
              caption="ChatGPT logged out, Gemini signed out and Perplexity, 1 Jan 2027. SugarCARE is not named in any of the three."
              width={720}
              height={775}
              hideCaption
              imageClassName="max-h-[420px]"
            />
            <EvidenceShot
              src={`${SHOT}/perplexity-01.png`}
              alt="Perplexity answer for best diabetes clinic in Malappuram, putting CataLife Health Care and Dr Vishnu Radhakrishnan first, without SugarCARE"
              caption="ChatGPT logged out, Gemini signed out and Perplexity, 1 Jan 2027. SugarCARE is not named in any of the three."
              width={780}
              height={1218}
              hideCaption
              imageClassName="max-h-[420px]"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#5c6b73]">
            ChatGPT logged out, Gemini signed out and Perplexity, 1 Jan 2027.
            SugarCARE is not named in any of the three.
          </p>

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
        id="have"
        aria-labelledby="have-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="have-heading"
            className="max-w-3xl text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            What you have, and what AI repeats about you
          </h2>

          <div className="mt-8 hidden overflow-hidden rounded-xl border border-[#225864]/12 lg:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-[#11333c] text-white">
                <tr>
                  <th className="w-[22%] px-4 py-3 text-xs font-medium tracking-wide uppercase">
                    Strength
                  </th>
                  <th className="w-[34%] px-4 py-3 text-xs font-medium tracking-wide uppercase">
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
                    <td className="align-top px-4 py-4 leading-relaxed text-[#2c4450]">
                      {row.verified}
                    </td>
                    <td className="align-top px-4 py-4">
                      <p className={leadClass(row.tone)}>{row.lead}</p>
                      {row.ai ? (
                        <p className="mt-1 leading-relaxed text-[#2c4450]">
                          {row.ai}
                        </p>
                      ) : null}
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
                    <dd className="mt-1 text-sm leading-relaxed text-[#2c4450]">
                      {row.verified}
                    </dd>
                  </div>
                  <div className="px-4 py-3">
                    <dt className="text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
                      Does AI repeat it?
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed">
                      <p className={leadClass(row.tone)}>{row.lead}</p>
                      {row.ai ? (
                        <p className="mt-1 text-[#2c4450]">{row.ai}</p>
                      ) : null}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
            <div className="rounded-2xl border border-[#225864]/12 bg-white px-5 py-5">
              <Prose>
                Your published prices and named dietitians are the asset to
                build on. Few local clinics publish their prices, and AI repeats
                yours when a patient asks about cost. Your doctors are the
                missing piece: the district shortlists are built from named
                specialists, and your doctors page does not name yours yet.
              </Prose>
            </div>
            <EvidenceShot
              src={`${SHOT}/gemini-10.png`}
              alt="Gemini answer for affordable diabetes treatment package in Malappuram, listing SugarCARE Clinic Tirur first with plans from 300 rupees a month"
              caption="Gemini signed out, 1 Jan 2027. SugarCARE Clinic (Tirur) is first for the affordable package."
              width={720}
              height={863}
              imageClassName="max-h-[520px]"
            />
          </div>
        </div>
      </section>

      <section className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2 lg:items-start">
          <div id="win" aria-labelledby="win-heading" className="scroll-mt-6">
            <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#2a6b4a] uppercase">
              Our reading
            </p>
            <h2
              id="win-heading"
              className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
            >
              Where you can win first
            </h2>

            <ol className="mt-6 space-y-3">
              {WIN_ITEMS.map((item, index) => (
                <li
                  key={item.kicker}
                  className={
                    item.tone === "win"
                      ? "rounded-xl border border-[#45ab8d]/35 bg-[#45ab8d]/[0.07] px-5 py-4"
                      : "rounded-xl border border-[#225864]/12 bg-white px-5 py-4"
                  }
                >
                  <p className="text-sm leading-relaxed text-[#2c4450]">
                    <span className="font-medium text-[#11333c]">
                      {index + 1}. {item.kicker}
                    </span>{" "}
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div id="do" aria-labelledby="do-heading" className="scroll-mt-6">
            <h2
              id="do-heading"
              className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
            >
              What we would do
            </h2>

            <ol className="mt-6 space-y-3">
              {DO_ITEMS.map((item, index) => (
                <li
                  key={item.title}
                  className="flex gap-4 rounded-xl border border-[#225864]/12 bg-white p-4"
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#11333c] font-mono text-[11px] font-medium text-white">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#11333c]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#2c4450]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="mt-5 text-sm leading-relaxed text-[#5c6b73]">
              Two site items are worth tidying. Your doctors and dietitians pages
              say profiles are &ldquo;coming soon&rdquo;. And preventify.me is
              still live with older content and does not point to
              sugarcareclinics.com.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl rounded-2xl border border-[#225864]/12 bg-white px-5 py-5 sm:px-6">
          <Prose>
            Changing your own site will not move these shortlists on its own. On
            the money prompt, the engines read rival doctor sites, hospital
            department pages and directories such as Justdial, Practo and
            threebestrated.in. A patient who asks AI for the best clinic is shown
            the specialists those pages name. Your site can give AI the facts, but
            the district answer is assembled from pages you do not control, and
            from doctors those pages can name.
          </Prose>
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
              "Which doctors lead care at each clinic, and which of them can be named publicly.",
              "Which name you want patients and AI to use: SugarCARE Clinics, Preventify, or both together.",
              "Which towns and patient groups matter most to you this year, including families arranging care from the Gulf.",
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
              settle them and choose what to test first.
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
          on ChatGPT. Six of the questions were also asked on Gemini signed out
          and Perplexity, 12:11 to 12:18 PM IST. Each question ran once per
          engine, apart from that rerun. Answers change between runs and the
          samples are small, so treat the counts as directional. Links show what
          each engine used, not proof of why it chose anyone.
        </p>
      </footer>
    </main>
  );
}
