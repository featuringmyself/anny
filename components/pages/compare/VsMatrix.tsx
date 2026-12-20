import { brand } from "@/components/Home/brand";

import type { CompareRow } from "./types";

type VsMatrixProps = {
  competitor: string;
  heading: string;
  intro: string;
  rows: readonly CompareRow[];
  headingId: string;
};

export default function VsMatrix({
  competitor,
  heading,
  intro,
  rows,
  headingId,
}: VsMatrixProps) {
  return (
    <section
      className="w-full rounded-2xl bg-white"
      aria-labelledby={headingId}
    >
      <div className="mx-auto max-w-3xl px-6 pt-16 text-center sm:pt-20">
        <h2
          id={headingId}
          className="text-[1.75rem] leading-tight font-bold tracking-tight sm:text-3xl"
          style={{ color: brand.tertiary }}
        >
          {heading}
        </h2>
        <p
          className="mx-auto mt-4 max-w-2xl text-base font-medium leading-relaxed sm:text-lg"
          style={{ color: brand.body }}
        >
          {intro}
        </p>
      </div>

      <div className="mx-auto max-w-5xl px-4 pt-10 pb-16 sm:px-6 sm:pb-20">
        <ul className="grid gap-3 md:hidden">
          {rows.map((row) => (
            <li
              key={row.label}
              className="rounded-2xl border border-zinc-900/10 p-4"
              style={{ backgroundColor: brand.sticker }}
            >
              <p className="text-sm font-bold tracking-tight text-zinc-900">
                {row.label}
              </p>
              <dl className="mt-3 grid gap-3">
                <div>
                  <dt
                    className="text-[11px] font-bold tracking-[0.08em] uppercase"
                    style={{ color: brand.tertiary }}
                  >
                    Dodox
                  </dt>
                  <dd
                    className="mt-1 text-sm leading-relaxed font-medium"
                    style={{ color: brand.bodyStrong }}
                  >
                    {row.dodox}
                  </dd>
                </div>
                <div>
                  <dt
                    className="text-[11px] font-bold tracking-[0.08em] uppercase"
                    style={{ color: brand.tertiary }}
                  >
                    {competitor}
                  </dt>
                  <dd
                    className="mt-1 text-sm leading-relaxed font-medium"
                    style={{ color: brand.bodyStrong }}
                  >
                    {row.competitor}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>

        <table className="hidden w-full border-separate border-spacing-0 overflow-hidden rounded-2xl border border-zinc-900/10 text-left md:table">
          <thead>
            <tr style={{ backgroundColor: brand.cream, color: brand.tertiary }}>
              <th
                scope="col"
                className="sticky left-0 px-4 py-4 text-[11px] font-bold tracking-[0.08em] uppercase md:px-6"
                style={{ backgroundColor: brand.cream }}
              >
                Check
              </th>
              <th
                scope="col"
                className="px-4 py-4 text-[11px] font-bold tracking-[0.08em] uppercase md:px-6"
              >
                Dodox
              </th>
              <th
                scope="col"
                className="px-4 py-4 text-[11px] font-bold tracking-[0.08em] uppercase md:px-6"
              >
                {competitor}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              const background = index % 2 === 0 ? "#fff" : brand.sticker;
              return (
                <tr key={row.label} style={{ backgroundColor: background }}>
                  <th
                    scope="row"
                    className="sticky left-0 px-4 py-5 align-top text-sm font-bold tracking-tight text-zinc-900 sm:text-base md:px-6"
                    style={{ backgroundColor: background }}
                  >
                    {row.label}
                  </th>
                  <td
                    className="px-4 py-5 align-top text-sm leading-relaxed font-medium md:px-6"
                    style={{ color: brand.bodyStrong }}
                  >
                    {row.dodox}
                  </td>
                  <td
                    className="px-4 py-5 align-top text-sm leading-relaxed font-medium md:px-6"
                    style={{ color: brand.bodyStrong }}
                  >
                    {row.competitor}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
