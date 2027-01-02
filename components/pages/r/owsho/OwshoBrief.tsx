"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink } from "lucide-react";

import logoImg from "@/public/logo.png";

import { captureProspectEvent } from "../capture";
import EvidenceShot from "../EvidenceShot";
import ProspectTracking from "../ProspectTracking";
import BookOwshoCallButton from "./BookOwshoCallButton";
import { GujaratNamingChart, NamingShareChart } from "./charts";
import DownloadOwshoPdfButton from "./DownloadOwshoPdfButton";

const SHOT = "/r/owsho";
const SLUG = "owsho";
const BRAND = "Owsho";

const GUJARAT_CAPTION =
  '"best hyperlocal delivery app for local stores in Gujarat", 2 Jan 2027. Each engine names apps tied to a Gujarat city or to small towns. None names Owsho.';

const ORIGINAL_CAPTION =
  "The original question, 2 Jan 2027. Perplexity and Gemini name Owsho. ChatGPT names ONDC seller apps.";

const TALLY = [
  {
    engine: "ChatGPT",
    count: "1 of 18",
    note: "when the question matched your categories",
    line: 'ChatGPT named Owsho in 1 of 18 questions from shop owners and shoppers. That was "app for local shops to sell groceries, fashion and electronics online in one place", where it listed Owsho first among four existing apps with a similar idea.',
  },
  {
    engine: "Gemini",
    count: "1 of 6",
    note: "on the zero commission question",
    line: "Gemini named Owsho in 1 of 6 questions: the original zero commission question, where it placed Owsho after FRQ and OrderHaven and cited your homepage.",
  },
  {
    engine: "Perplexity",
    count: "1 of 6",
    note: "first hyperlocal option",
    line: "Perplexity named Owsho in 1 of 6 questions: the same original question, where Owsho was the first hyperlocal option and part of its practical recommendation.",
  },
] as const;

const DO_ITEMS = [
  {
    title: "Pick the towns and the sellers.",
    body: "We would agree with you on the first towns and the types of shops you want to add, and track what shop owners in those places ask AI.",
  },
  {
    title: "Get Owsho described locally.",
    body: "We would identify the regional publications, app comparisons and seller guides that AI cites for those questions, and work to get Owsho included in them. The same description would run through your own pages and app listings: a zero commission local marketplace with its own delivery, built for small towns.",
  },
  {
    title: "Close the ChatGPT gap.",
    body: "Gemini and Perplexity already name Owsho for the zero commission question. We would use the sources behind those answers, and FRQ's comparison guide that ChatGPT cited, to work toward the same recognition on ChatGPT.",
  },
  {
    title: "Track each expansion.",
    body: "We would rerun the same questions on ChatGPT, Gemini and Perplexity against this baseline, and compare changes with seller signups and referral traffic from AI in each town. When you enter a new town, we would repeat the process there.",
  },
] as const;

const SECTION_LINKS = [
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
    href: "https://www.ndtvprofit.com/business/furtilo-raises-seed-funding-to-deliver-from-local-shops-in-500-small-towns-12216112",
    label:
      "NDTV Profit, Furtilo seed funding and its Gujarat towns, cited by ChatGPT",
  },
  {
    href: "https://furtilo.com/",
    label:
      'Furtilo homepage, "a delivery app made for small towns", cited by Gemini',
  },
  {
    href: "https://routohere.com/",
    label:
      "Routo homepage, local vendors across Surat, cited by Gemini and Perplexity",
  },
  {
    href: "https://darkstoretracker.com/states/gujarat/",
    label: "Dark store tracker for Gujarat, cited by Perplexity",
  },
] as const;

const ENGINE_ANSWERS = [
  {
    engine: "ChatGPT",
    body: 'Furtilo first, "best for smaller Gujarat towns", then ONDC, uEngage and Shiprocket.',
  },
  {
    engine: "Gemini",
    body: "Routo (Surat) first, then Mytro (Gandhinagar and Ahmedabad), Furtilo (smaller Gujarat towns) and SendMe (Vapi).",
  },
  {
    engine: "Perplexity",
    body: "Blinkit first, then Zepto, Instamart and JioMart, then Mytro, Routo and Dropit as regional options.",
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

export default function OwshoBrief() {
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
          Private brief for Yash Vyas, Owsho marketplace. 2 January 2027.
        </p>
      </header>

      <section
        id="promise"
        aria-labelledby="promise-heading"
        className="scroll-mt-6 px-5 pt-8 pb-12 sm:px-8 md:px-12 md:pt-10 md:pb-14"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
              Private brief
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <BookOwshoCallButton compact placement="top" />
              <DownloadOwshoPdfButton />
            </div>
          </div>

          <h1 className="mt-4 max-w-4xl text-3xl font-medium tracking-tight text-balance sm:text-4xl md:text-[2.6rem] md:leading-[1.14]">
            AI can already find Owsho by its promise. It does not find Owsho in
            Gujarat.
          </h1>

          <nav aria-label="Jump to" className="mt-6 flex flex-col gap-3">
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
            id="promise-heading"
            className="mt-6 max-w-4xl text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            AI knows what Owsho promises. It does not know where Owsho delivers.
          </h2>

          <div className="mt-5 max-w-4xl space-y-4">
            <Prose>
              On &ldquo;best zero commission marketplace for local shops in
              India&rdquo;, the question from our LinkedIn message, Perplexity
              named Owsho as the first hyperlocal option and suggested shop
              owners &ldquo;list on one hyperlocal app for nearby customers
              (Owsho or ShopQ)&rdquo;. Gemini named Owsho too, and cited your
              homepage. Your promise is clear enough that two engines repeat it.
            </Prose>
            <Prose>
              Now ask the same engines about your home state. On &ldquo;best
              hyperlocal delivery app for local stores in Gujarat&rdquo;, none of
              the three named Owsho. ChatGPT put Furtilo first, &ldquo;best for
              smaller Gujarat towns&rdquo;. Gemini named Routo for Surat, Mytro
              for Gandhinagar and Ahmedabad, and Furtilo for smaller Gujarat
              towns. Perplexity opened with Blinkit and then named Mytro, Routo
              and Dropit.
            </Prose>
            <Prose>
              The difference is in what each answer is built from. For the
              promise, Gemini and Perplexity cited your own pages, which state it
              clearly. For Gujarat, they read pages that tie a delivery app to a
              place: Furtilo&apos;s site and its funding coverage, which names
              its Gujarat towns, Lunawada and Santrampur, and the sites of Routo
              and Mytro, which name their cities. Owsho&apos;s own pages describe
              the promise, the categories and delivery in minutes, but they do
              not state which towns Owsho is live in. Owsho already has the
              positioning AI can repeat. The opportunity is to connect that
              positioning to the towns where you want more sellers.
            </Prose>
          </div>
        </div>
      </section>

      <section
        id="stand"
        aria-labelledby="stand-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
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
                &ldquo;best hyperlocal delivery app for local stores in
                Gujarat&rdquo;
              </p>
              <p className="mt-2 text-3xl font-medium tracking-tight text-[#b42318]">
                0 of 3
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5c6b73]">
                Owsho: not named on any engine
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
              Across all three engines, Owsho was named only when the question
              used the words of your promise or your categories. On questions
              about Gujarat, tier 3 towns, kirana stores and shoppers ordering
              nearby, no engine named Owsho.
            </Prose>
          </div>
        </div>
      </section>

      <section
        id="gujarat"
        aria-labelledby="gujarat-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="gujarat-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            Gujarat: the local shortlist that leaves Owsho out
          </h2>

          <blockquote className="mt-5 border-l-2 border-[#225864]/25 pl-5">
            <p className="text-xl font-medium tracking-tight text-balance md:text-2xl">
              &ldquo;best hyperlocal delivery app for local stores in
              Gujarat&rdquo;
            </p>
          </blockquote>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <div className="rounded-2xl border border-[#225864]/12 bg-white p-5 sm:p-6">
              <SectionLabel>Named in the answer</SectionLabel>
              <GujaratNamingChart />
              <p className="mt-5 text-xs leading-relaxed text-[#5c6b73]">
                Owsho: not named on any engine
              </p>
            </div>
            <div className="space-y-4">
              {ENGINE_ANSWERS.map((item) => (
                <article
                  key={item.engine}
                  className="rounded-xl border border-[#225864]/12 bg-white px-4 py-3"
                >
                  <p className="text-sm font-medium text-[#11333c]">
                    {item.engine}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#2c4450]">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <EvidenceShot
              src={`${SHOT}/chatgpt-08.png`}
              alt="ChatGPT answer for best hyperlocal delivery app for local stores in Gujarat, putting Furtilo first and not naming Owsho"
              caption={GUJARAT_CAPTION}
              width={890}
              height={2504}
              priority
              hideCaption
              imageClassName="h-[420px] object-cover object-top"
            />
            <EvidenceShot
              src={`${SHOT}/gemini-08.png`}
              alt="Gemini answer for best hyperlocal delivery app for local stores in Gujarat, naming Routo, Mytro and Furtilo without Owsho"
              caption={GUJARAT_CAPTION}
              width={520}
              height={960}
              hideCaption
              imageClassName="h-[420px] object-cover object-top"
            />
            <EvidenceShot
              src={`${SHOT}/perplexity-08.png`}
              alt="Perplexity answer for best hyperlocal delivery app for local stores in Gujarat, opening with Blinkit and naming regional options without Owsho"
              caption={GUJARAT_CAPTION}
              width={1920}
              height={1200}
              hideCaption
              imageClassName="h-[420px] object-cover object-top"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#5c6b73]">
            {GUJARAT_CAPTION}
          </p>

          <div className="mt-8 space-y-4">
            <Prose>
              ChatGPT described Furtilo as having &ldquo;zero order commission,
              subscription model&rdquo; and a &ldquo;reported presence in Gujarat
              towns&rdquo;, and linked NDTV Profit&apos;s funding story. That
              story calls Furtilo &ldquo;a zero commission delivery app that
              brings food from restaurants and all kinds of products from
              neighbourhood shops for Tier 3 and Tier 4 towns&rdquo; and lists
              Lunawada and Santrampur among its Gujarat towns. Gemini cited
              furtilo.com, which says &ldquo;Furtilo is a delivery app made for
              small towns&rdquo;, and cited routohere.com and mytro.in, which
              name Surat, Gandhinagar and Ahmedabad. Perplexity built its Gujarat
              answer around a tracker of Blinkit dark stores by city, then cited
              mytro.in and routohere.com for the regional options.
            </Prose>
            <Prose>
              This matters because every shop Owsho signs up adds products for
              nearby customers, and those customers give the next shop a reason
              to join. Furtilo is the closest model to yours, and the pages AI
              read describe it town by town. In these three answers, a Gujarat
              shop owner looking for a platform to get orders and delivery would
              hear about those competitors before Owsho.
            </Prose>
          </div>

          <ul className="mt-6 grid gap-3 md:grid-cols-2">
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
        id="pattern"
        aria-labelledby="pattern-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="pattern-heading"
            className="max-w-4xl text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            The same pattern on small town and shop owner questions
          </h2>

          <div className="mt-5 max-w-4xl space-y-4">
            <Prose>
              On &ldquo;best platform for local retailers in tier 3 towns to sell
              online&rdquo;, no engine named Owsho. ChatGPT and Gemini both
              started with WhatsApp Business, and Perplexity started with Meesho.
              On &ldquo;how can a kirana store compete with Blinkit and
              Zepto&rdquo;, all three suggested WhatsApp and other ways to take
              orders directly, and none named Owsho. On &ldquo;best app for small
              shop owners to get online orders and home delivery in my
              city&rdquo;, ChatGPT assumed Mumbai and Gemini and Perplexity
              leaned on Ghaziabad sources, and none named Owsho.
            </Prose>
            <Prose>
              On &ldquo;best zero commission marketplace for local shops in
              India&rdquo;, ChatGPT answered with ONDC seller apps: Saanjha,
              which it called the &ldquo;best zero fee option&rdquo;, then
              Kaarobari, Mystore and FRQ.
            </Prose>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <EvidenceShot
              src={`${SHOT}/chatgpt-01.png`}
              alt="ChatGPT answer for best zero commission marketplace for local shops in India, naming ONDC seller apps without Owsho"
              caption={ORIGINAL_CAPTION}
              width={820}
              height={2597}
              hideCaption
              imageClassName="h-[420px] object-cover object-top"
            />
            <EvidenceShot
              src={`${SHOT}/gemini-01.png`}
              alt="Gemini answer for best zero commission marketplace for local shops in India, naming Owsho after FRQ and OrderHaven"
              caption={ORIGINAL_CAPTION}
              width={600}
              height={1005}
              hideCaption
              imageClassName="h-[420px] object-cover object-top"
            />
            <EvidenceShot
              src={`${SHOT}/perplexity-01.png`}
              alt="Perplexity answer for best zero commission marketplace for local shops in India, naming Owsho as the first hyperlocal option"
              caption={ORIGINAL_CAPTION}
              width={1920}
              height={1200}
              hideCaption
              imageClassName="h-[420px] object-cover object-top"
            />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-[#5c6b73]">
            {ORIGINAL_CAPTION}
          </p>
        </div>
      </section>

      <section
        id="well"
        aria-labelledby="well-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="well-heading"
            className="max-w-4xl text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            What Owsho does well, and why others still get named
          </h2>

          <div className="mt-5 max-w-4xl space-y-4">
            <Prose>
              What Owsho does well: a clear promise to shop owners, zero
              commission and a subscription instead. One app for groceries,
              fashion, electronics and services. Its own delivery fleet,
              delivering in minutes. And a founder who ran a mobile shop in Deesa
              for about six years, so the product is built from the shop counter.
              Perplexity already lists Owsho as its first hyperlocal option for
              the zero commission question.
            </Prose>
            <Prose>
              What the named competitors do differently: Saanjha, Kaarobari and
              Mystore are ONDC seller apps. They list a shop&apos;s products on
              buyer apps across the network, and they do not run a shared local
              marketplace with their own delivery fleet in the shop&apos;s town.
              Kaarobari charges a 2% fee on delivered orders, and Mystore&apos;s
              paid plans carry a transaction fee. FRQ, OrderHaven and Digi Dukaan
              give a shop its own storefront or ordering link, and the shop still
              brings its own customers. Routo describes itself as low commission
              and serves Surat. Mytro focuses on food and groceries in
              Gandhinagar and Ahmedabad.
            </Prose>
            <Prose>
              Why they still get named: each one has pages that answer the exact
              question in plain words. Saanjha&apos;s page says &ldquo;Sell on
              ONDC with zero fees&rdquo;. FRQ publishes a guide to free online
              marketplaces for Indian shop sellers, and both ChatGPT and Gemini
              cited it. Furtilo has funding coverage that names its model and its
              towns. Being named is less about who has the better model, and more
              about which pages tie a name to the question and the place.
            </Prose>
          </div>
        </div>
      </section>

      <section
        id="do"
        aria-labelledby="do-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 bg-[#F7F7F7]/70 px-5 py-12 sm:px-8 md:px-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl">
          <h2
            id="do-heading"
            className="text-2xl font-medium tracking-tight text-balance md:text-3xl"
          >
            What Dodox would do
          </h2>
          <Prose className="mt-5 max-w-3xl">
            Dodox would take on the ongoing work of getting Owsho into the
            sources AI uses, starting with the Gujarat towns where you want more
            sellers.
          </Prose>

          <ol className="mt-8 grid gap-3 sm:grid-cols-2">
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
        </div>
      </section>

      <section
        id="three"
        aria-labelledby="three-heading"
        className="scroll-mt-6 border-t border-[#225864]/12 px-5 py-12 sm:px-8 md:px-12 md:py-16"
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
              "Which towns is Owsho live in today, and which towns come next?",
              "Is signing up more shops, or winning more customer orders, the priority for the next six months?",
              "When a shop owner compares Owsho with Furtilo or an ONDC seller app, what difference do you most want them to hear?",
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

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <Prose>
                Bring these to a 10 minute call. That is enough to settle them
                and choose what to work on first.
              </Prose>
              <div className="mt-5">
                <BookOwshoCallButton placement="close" />
              </div>
            </div>
            <p className="text-sm font-medium text-[#11333c]">
              Rudra Narayan Ghosh, Dodox
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#225864]/12 px-5 py-8 sm:px-8 md:px-12">
        <p className="mx-auto max-w-6xl text-[11px] leading-relaxed text-[#5c6b73]/75">
          18 questions from shop owners and shoppers, none naming Owsho, asked on
          ChatGPT while logged out on 2 January 2027. Six of those questions were
          also asked on Gemini and Perplexity. AI answers can change between
          runs.
        </p>
      </footer>
    </main>
  );
}
