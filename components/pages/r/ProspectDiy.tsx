import type { ProspectReport } from "./types";

type ProspectDiyProps = {
  report: ProspectReport;
};

export default function ProspectDiy({ report }: ProspectDiyProps) {
  const { diy, winnable } = report;

  return (
    <>
      <section
        aria-labelledby="diy-heading"
        className="border-y border-[#225864]/12 bg-[#F7F7F7]/60"
      >
        <div className="px-6 py-10 md:px-12 md:py-14">
          <p className="mb-2 font-mono text-[11px] font-medium tracking-wide text-[#225864]/55 uppercase">
            {diy.eyebrow}
          </p>
          <h2
            id="diy-heading"
            className="max-w-3xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
          >
            {diy.headline}
          </h2>

          <ol className="mt-8 max-w-3xl space-y-4">
            {diy.loopholes.map((item, index) => (
              <li
                key={item.title}
                className="flex gap-4 rounded-xl border border-[#225864]/12 bg-white p-5"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#11333c] font-mono text-xs font-medium text-white">
                  {index + 1}
                </span>
                <div className="min-w-0">
                  <p className="font-medium text-[#11333c]">{item.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5c6b73]">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="winnable-heading">
        <div className="px-6 py-10 md:px-12 md:py-14">
          <h2
            id="winnable-heading"
            className="max-w-3xl text-2xl font-medium tracking-tight text-[#11333c] text-balance md:text-3xl"
          >
            {winnable.headline}
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#5c6b73] md:text-[15px]">
            {winnable.body}
          </p>
        </div>
      </section>
    </>
  );
}
