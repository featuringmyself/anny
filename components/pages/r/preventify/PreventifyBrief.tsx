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
    ai: "Only for your own towns. ChatGPT first for Edappal and Kondotty, fourth near Pattambi. Not named for Tirur, Kozhikode or Calicut.",
  },
  {
    strength: "Published prices",
    verified:
      "Metabolic Health Check ₹1,799, programmes from ₹300 a month",
    ai: "Yes. ChatGPT second for the affordable package, citing the ₹1,799 check. Gemini first, citing plans from ₹300 a month. Perplexity second, calling you the lowest priced private programme it found.",
  },
  {
    strength: "Named dietitians",
    verified: "Dietitians named on the Tirur and Edappal clinic pages",
    ai: 'Yes. Gemini first for "dietitian for diabetes in Malappuram", ChatGPT third. Perplexity did not name you.',
  },
  {
    strength: "Diabetes and BP cared for together",
    verified:
      "Your positioning across diabetes, BP, weight and related conditions",
    ai: 'Once. ChatGPT added you after its list of five for "clinic that treats diabetes and BP together in Kerala".',
  },
  {
    strength: "Families in the Gulf",
    verified:
      "Your blog speaks to children in the Gulf arranging care for parents in Kerala",
    ai: "No clinic at all. ChatGPT named no clinic or doctor for this question.",
  },
  {
    strength: "60,000+ patients in Kerala",
    verified: "Your own figure",
    ai: "Never mentioned.",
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

const SECTION_LINKS = [
  {
    href: "#knows",
    label: "AI knows your towns and your prices. It does not know your doctors.",
  },
  {
    href: "#picks",
    label: "How AI picks: a named doctor, and a role for each clinic",
  },
  { href: "#money", label: "The money prompt" },
  {
    href: "#have",
    label: "What you have, and what AI repeats about you",
  },
  { href: "#win", label: "Where you can win first" },
  { href: "#do", label: "What we would do" },
  { href: "#three", label: "Three things only your team knows" },
] as const;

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

      <section className="px-5 pt-10 pb-8 sm:px-8 md:px-12 md:pt-14 md:pb-10">
        <div className="mx-auto max-w-3xl">
          <div className="mb-5 flex justify-end">
            <DownloadPreventifyPdfButton />
          </div>
          <h1 className="text-3xl font-medium tracking-tight text-balance sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
            AI names SugarCARE when it can quote a fact. For &ldquo;best diabetes
            clinic in Malappuram&rdquo;, it names doctors.
          </h1>
          <nav
            aria-label="Contents"
            className="mt-8 overflow-hidden rounded-2xl border border-[#225864]/12 bg-white"
          >
            <p className="border-b border-[#225864]/10 px-5 py-3 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase sm:px-6">
              Contents
            </p>
            <ol className="divide-y divide-[#225864]/10">
              {SECTION_LINKS.map((item, index) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group flex items-start gap-4 px-5 py-3.5 transition hover:bg-[#225864]/[0.04] focus-visible:bg-[#225864]/[0.04] focus-visible:outline-none sm:px-6"
                  >
                    <span className="mt-0.5 w-6 shrink-0 font-mono text-[11px] font-medium tracking-wide text-[#225864]/45">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 text-sm font-medium leading-snug text-[#11333c] transition group-hover:text-[#225864]">
                      {item.label}
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* AI knows your towns */}
      <section
        id="knows"
        aria-labelledby="knows-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="knows-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            AI knows your towns and your prices. It does not know your doctors.
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5c6b73] md:text-[1.05rem]">
            <p>
              When a patient asks for a diabetes clinic in Edappal or a
              diabetologist near Kondotty, ChatGPT puts SugarCARE Clinics
              (Preventify) first. When the question asks for a price or a
              dietitian, AI quotes your own pages: the ₹1,799 Metabolic Health
              Check, plans from ₹300 a month, and the dietitians named on your
              Tirur and Edappal pages. Gemini put you first on both of those
              questions.
            </p>
            <p>
              Ask &ldquo;best diabetes clinic in Malappuram&rdquo; and you are
              gone. None of ChatGPT, Gemini or Perplexity named you. Each one
              built its shortlist around a named specialist: Dr Hussain Pary at
              ThyroDiab Clinic, Dr Vishnu Radhakrishnan at CataLife Health Care,
              Dr Jinson Paul at Moulana Hospital. Your doctors page says
              &ldquo;Our doctors&apos; profiles are coming soon.&rdquo;
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-[#225864]/12 bg-white p-5 sm:p-6">
            <NamingShareChart />
            <ul className="mt-5 space-y-2 text-xs leading-relaxed text-[#5c6b73]">
              <li>
                ChatGPT named SugarCARE Clinics (Preventify) in 6 of 18 patient
                questions, and first in 2, both times when the question named one
                of your own towns.
              </li>
              <li>
                Gemini named you in 2 of 6 questions, and first both times: the
                affordable package and the dietitian in Malappuram.
              </li>
              <li>
                Perplexity named you in 3 of 6 questions, never first. On
                &ldquo;best diabetes clinic in Malappuram&rdquo;, all three
                engines left you out.
              </li>
            </ul>
          </div>

          <div className="mt-10">
            <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
              Walkthrough
            </p>
            <a
              href={WALKTHROUGH_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackWalkthrough}
              className="group relative mx-auto block aspect-video w-full overflow-hidden rounded-xl border border-[#225864]/20 bg-[#0c252c] shadow-[0_24px_60px_-28px_rgba(17,51,60,0.55)] outline-none transition duration-300 hover:border-[#225864]/35 focus-visible:ring-2 focus-visible:ring-[#225864]/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF8]"
              aria-label="Watch the 90 to 120 second walkthrough. Opens in a new tab"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.22]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,88,100,0.35)_0%,transparent_62%)]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#07171c]/90 to-transparent"
              />

              <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-6 text-center sm:px-10 sm:py-8">
                <div className="max-w-2xl">
                  <h3 className="text-xl font-medium tracking-tight text-[#F7F7F7] text-balance sm:text-2xl md:text-[1.75rem]">
                    Watch the 90 to 120 second walkthrough
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b7c7cc] sm:text-[0.95rem]">
                    Walkthrough for Nirmal Nr, SugarCARE Clinics (Preventify)
                  </p>
                </div>

                <span className="inline-flex size-14 items-center justify-center rounded-full border border-white/25 bg-white/10 text-[#F7F7F7] shadow-[0_10px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-white/16 sm:size-16">
                  <Play
                    className="size-6 translate-x-0.5 fill-current sm:size-7"
                    aria-hidden
                  />
                </span>

                <p className="text-xs font-medium tracking-wide text-[#9eb0b6] sm:text-sm">
                  Watch walkthrough (opens in a new tab)
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* How AI picks */}
      <section
        id="picks"
        aria-labelledby="picks-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="picks-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            How AI picks: a named doctor, and a role for each clinic
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#5c6b73] md:text-[1.05rem]">
            When the question is about a district or a city, AI answers with
            people. It lists clinics next to the specialist who runs them, and it
            reads hospital endocrinology pages and doctor directories such as
            threebestrated.in, Justdial and Practo to find those names.
          </p>

          <ul className="mt-8 space-y-3">
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                ThyroDiab Clinic, Dr Hussain Pary.
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                First on Gemini and first in ChatGPT&apos;s list for &ldquo;best
                diabetes clinic in Malappuram&rdquo;. Gemini cited his own site,
                drhussainpary.com, alongside the clinic site.
              </p>
            </li>
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                CataLife Health Care, Dr Vishnu Radhakrishnan.
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                First on Perplexity for the same question, and first when we
                reran it on ChatGPT. ChatGPT linked his profile on
                threebestrated.in.
              </p>
            </li>
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                Dr Mohan&apos;s Diabetes Specialities Centre.
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                First on Gemini and Perplexity for &ldquo;best diabetes hospital
                in Kozhikode&rdquo;, and first on ChatGPT for &ldquo;best
                diabetologist in Calicut&rdquo;, with Dr Nisanth T V named.
              </p>
            </li>
            <li className="rounded-xl border border-[#b42318]/25 bg-[#b42318]/[0.04] px-5 py-4">
              <p className="text-sm font-medium text-[#b42318]">
                SugarCARE Clinics (Preventify), when named
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                The town clinic: first on ChatGPT for Edappal and Kondotty. The
                affordable option: Gemini first for the affordable package, and
                Perplexity listed you eighth on the Kerala question, outside its
                main table, under &ldquo;Tight budget&rdquo;. The dietitian
                clinic: Gemini first, ChatGPT third, naming Dt. Shehala, Dt.
                Neethu and Dt. Anjana.
              </p>
            </li>
          </ul>

          <p className="mt-6 text-base leading-relaxed text-[#5c6b73]">
            Your rivals are cast as the specialist to see. You are cast as the
            nearby, affordable or diet led option. That is a real role, and it is
            why you win the questions that ask for it. It is not the role a
            patient uses when they ask which clinic is best.
          </p>
        </div>
      </section>

      {/* The money prompt */}
      <section
        id="money"
        aria-labelledby="money-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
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
              &ldquo;best diabetes clinic in Malappuram&rdquo;
            </p>
          </blockquote>

          <div className="mt-8 rounded-2xl border border-[#225864]/12 bg-white p-5 sm:p-6">
            <SectionLabel>Named in the answer</SectionLabel>
            <MoneyPromptChart />
            <p className="mt-5 text-xs leading-relaxed text-[#5c6b73]">
              Across ChatGPT&apos;s first run, ChatGPT&apos;s rerun, Gemini and
              Perplexity. SugarCARE Clinics (Preventify) was not named in any
              run.
            </p>
          </div>

          <p className="mt-5 text-base leading-relaxed text-[#5c6b73]">
            Five of your nine clinics are in Malappuram district: Kondotty,
            Areekode, Chemmad, Tirur and Edappal. This is the question your home
            district asks.
          </p>

          <div className="mt-8 space-y-6">
            <EvidenceShot
              src={`${SHOT}/chatgpt-01.png`}
              alt="ChatGPT answer for best diabetes clinic in Malappuram, naming Thyrodiab Clinic, Moulana Hospital and CataLife Health Care with doctor names, without SugarCARE"
              caption="ChatGPT logged out, Gemini signed out and Perplexity, 1 Jan 2027. SugarCARE is not named in any of the three."
              width={780}
              height={571}
              priority
              imageClassName="max-h-[640px]"
            />
            <EvidenceShot
              src={`${SHOT}/gemini-01.png`}
              alt="Gemini answer for best diabetes clinic in Malappuram, putting THYRO DIAB Clinic and Dr Hussain Pary first, without SugarCARE"
              caption="ChatGPT logged out, Gemini signed out and Perplexity, 1 Jan 2027. SugarCARE is not named in any of the three."
              width={720}
              height={775}
              imageClassName="max-h-[640px]"
            />
            <EvidenceShot
              src={`${SHOT}/perplexity-01.png`}
              alt="Perplexity answer for best diabetes clinic in Malappuram, putting CataLife Health Care and Dr Vishnu Radhakrishnan first, without SugarCARE"
              caption="ChatGPT logged out, Gemini signed out and Perplexity, 1 Jan 2027. SugarCARE is not named in any of the three."
              width={780}
              height={1218}
              imageClassName="max-h-[640px]"
            />
          </div>

          <div className="mt-8 space-y-4 text-base leading-relaxed text-[#5c6b73]">
            <p>
              ChatGPT opened by recommending Moulana Hospital, Perinthalmanna,
              then ThyroDiab Clinic, and named a doctor beside four of its five
              picks. Gemini put ThyroDiab Clinic first, naming Dr Hussain Pary,
              and described it as focusing &ldquo;on diabetes (Type 1, Type 2,
              and gestational), thyroid disorders, metabolic health, CGM, and
              insulin pump therapy&rdquo;. It also notes the clinic&apos;s
              locations include Tirur, where you have a clinic. Perplexity put
              CataLife first and named Dr Vishnu Radhakrishnan.
            </p>
            <p>
              The pages behind these answers are doctor profiles, hospital
              endocrinology departments and doctor directories. None of them is a
              review of your clinics.
            </p>
            <p>
              Our reading: at district level, AI is not choosing between clinics.
              It is choosing between specialists it can name. Your clinic pages
              give it a place, hours and a price. They do not yet give it a
              doctor.
            </p>
          </div>

          <ul className="mt-6 space-y-2">
            <li>
              <a
                href="https://threebestrated.in/dr-vishnu-radhakrishnan-mbbs-md-dnb-dm-endocrinologists-malappuram-kl-rxAY7"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackLink(
                    "https://threebestrated.in/dr-vishnu-radhakrishnan-mbbs-md-dnb-dm-endocrinologists-malappuram-kl-rxAY7",
                    "Dr Vishnu Radhakrishnan profile on threebestrated.in",
                  )
                }
                className="group inline-flex max-w-full items-start gap-2 text-sm font-medium text-[#225864] underline decoration-[#225864]/30 underline-offset-2 transition hover:decoration-[#225864]"
              >
                <span>
                  Dr Vishnu Radhakrishnan profile on threebestrated.in, cited by
                  ChatGPT
                </span>
                <ExternalLink
                  className="mt-0.5 size-3.5 shrink-0 opacity-50 transition group-hover:opacity-100"
                  aria-hidden
                />
              </a>
            </li>
            <li>
              <a
                href="https://www.justdial.com/Malappuram/Diabetologist-Doctors/nct-10892682"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackLink(
                    "https://www.justdial.com/Malappuram/Diabetologist-Doctors/nct-10892682",
                    "Diabetologist doctors in Malappuram on Justdial",
                  )
                }
                className="group inline-flex max-w-full items-start gap-2 text-sm font-medium text-[#225864] underline decoration-[#225864]/30 underline-offset-2 transition hover:decoration-[#225864]"
              >
                <span>
                  Diabetologist doctors in Malappuram on Justdial, cited by
                  Gemini and Perplexity
                </span>
                <ExternalLink
                  className="mt-0.5 size-3.5 shrink-0 opacity-50 transition group-hover:opacity-100"
                  aria-hidden
                />
              </a>
            </li>
            <li>
              <a
                href="https://www.practo.com/malappuram/diabetologist"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackLink(
                    "https://www.practo.com/malappuram/diabetologist",
                    "Diabetologists in Malappuram on Practo",
                  )
                }
                className="group inline-flex max-w-full items-start gap-2 text-sm font-medium text-[#225864] underline decoration-[#225864]/30 underline-offset-2 transition hover:decoration-[#225864]"
              >
                <span>
                  Diabetologists in Malappuram on Practo, cited by Gemini and
                  Perplexity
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
        id="have"
        aria-labelledby="have-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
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
            Your published prices and named dietitians are the asset to build on.
            Few local clinics publish their prices, and AI repeats yours when a
            patient asks about cost. Your doctors are the missing piece: the
            district shortlists are built from named specialists, and your
            doctors page does not name yours yet.
          </p>

          <div className="mt-8">
            <EvidenceShot
              src={`${SHOT}/gemini-10.png`}
              alt="Gemini answer for affordable diabetes treatment package in Malappuram, listing SugarCARE Clinic Tirur first with plans from 300 rupees a month"
              caption="Gemini signed out, 1 Jan 2027. SugarCARE Clinic (Tirur) is first for the affordable package."
              width={720}
              height={863}
              imageClassName="max-h-[640px]"
            />
          </div>
        </div>
      </section>

      {/* Where you can win */}
      <section
        id="win"
        aria-labelledby="win-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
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
                1. Closest: price, dietitian and combined diabetes and BP
                questions. AI already names you on these, and your own pages are
                what it quotes.
              </p>
            </li>
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                2. Next: your own towns. You are first for Edappal and Kondotty on
                ChatGPT, but not for Tirur, and Gemini did not name you for
                Edappal.
              </p>
            </li>
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                3. Open ground: families in the Gulf managing a parent&apos;s
                diabetes. ChatGPT named no clinic, so any clinic that publishes
                how it helps those families can become the answer.
              </p>
            </li>
            <li className="rounded-xl border border-[#225864]/12 bg-white px-5 py-4">
              <p className="text-sm font-medium text-[#11333c]">
                4. Later: district and city &ldquo;best clinic&rdquo; questions,
                where the shortlist is built from named specialists.
              </p>
            </li>
          </ol>

          <p className="mt-8 text-base leading-relaxed text-[#5c6b73]">
            Changing your own site will not move these shortlists on its own. On
            the money prompt, the engines read rival doctor sites, hospital
            department pages and directories such as Justdial, Practo and
            threebestrated.in. A patient who asks AI for the best clinic is shown
            the specialists those pages name. Your site can give AI the facts, but
            the district answer is assembled from pages you do not control, and
            from doctors those pages can name.
          </p>
        </div>
      </section>

      {/* What we would do */}
      <section
        id="do"
        aria-labelledby="do-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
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
              "Give AI a named specialist to attach to SugarCARE. The doctors who lead your care, published where a patient or an engine can check them.",
              "Work the sources each engine uses for the district questions: the doctor directories and listings on Justdial, Practo and threebestrated.in, with one consistent name.",
              'Settle the name. Outside listings and news coverage still say Preventify, your site says SugarCARE, and Perplexity listed you for Edappal as "SugarCARE at Preventify Clinic". One name, repeated everywhere, gives AI one clinic to credit.',
              "Claim the open ground. Publish how SugarCARE supports families in the Gulf, where no clinic was named.",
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
            Two site items are worth tidying. Your doctors and dietitians pages
            say profiles are &ldquo;coming soon&rdquo;. And preventify.me is
            still live with older content and does not point to
            sugarcareclinics.com.
          </p>
        </div>
      </section>

      {/* Three things */}
      <section
        id="three"
        aria-labelledby="three-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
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
              "Which doctors lead care at each clinic, and which of them can be named publicly.",
              "Which name you want patients and AI to use: SugarCARE Clinics, Preventify, or both together.",
              "Which towns and patient groups matter most to you this year, including families arranging care from the Gulf.",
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
            Bring these to a 10 minute calibration call. That is enough to settle
            them and choose what to test first.
          </p>
          <p className="mt-6 text-sm font-medium text-[#11333c]">
            Rudra Narayan Ghosh, Dodox
          </p>
        </div>
      </section>

      <footer className="border-t border-[#225864]/12 px-5 py-8 sm:px-8 md:px-12">
        <p className="mx-auto max-w-3xl text-[11px] leading-relaxed text-[#5c6b73]/75">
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
