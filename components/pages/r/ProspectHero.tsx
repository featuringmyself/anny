import Image from "next/image";
import Link from "next/link";

import logoImg from "@/public/logo.png";

import type { ProspectReport } from "./types";

type ProspectHeroProps = {
  report: ProspectReport;
};

export default function ProspectHero({ report }: ProspectHeroProps) {
  return (
    <header className="border-b border-[#225864]/12">
      <div className="flex items-center justify-between gap-4 px-6 py-4 md:px-12">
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
        <p className="hidden text-right text-xs text-[#5c6b73] sm:block">
          AI visibility brief · private link
        </p>
      </div>

      <div className="px-6 pb-10 pt-6 md:px-12 md:pb-14 md:pt-8">
        <p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-[#225864]/70 uppercase">
          {report.hero.eyebrow}
        </p>
        <p className="mb-4 text-sm text-[#5c6b73]">
          Prepared for {report.preparedFor}, {report.role} · Live audit{" "}
          {report.dateLabel}
        </p>
        <h1 className="max-w-4xl text-3xl font-medium tracking-tight text-[#11333c] text-balance md:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
          {report.hero.headline}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#5c6b73] text-balance md:text-lg">
          {report.hero.subheadline}
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-[#225864]/55">Prepared for</dt>
            <dd className="mt-1 font-medium text-[#11333c]">
              {report.preparedFor}
              <span className="block font-normal text-[#5c6b73]">
                {report.role}, {report.company}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-[#225864]/55">Website</dt>
            <dd className="mt-1 font-medium text-[#11333c]">{report.website}</dd>
          </div>
          <div>
            <dt className="text-[#225864]/55">Live audit date</dt>
            <dd className="mt-1 font-medium text-[#11333c]">{report.dateLabel}</dd>
          </div>
        </dl>
      </div>
    </header>
  );
}
