import { brand } from "@/components/Home/brand";

import { CompareHeading } from "./CompareSections";
import type { CompareRow } from "./types";

type VsMatrixProps = {
  competitor: string;
  heading: string;
  intro: string;
  rows: readonly CompareRow[];
  headingId: string;
  sectionId?: string;
  layout?: "pairs" | "table";
};

export default function VsMatrix({
  competitor,
  heading,
  intro,
  rows,
  headingId,
  sectionId,
  layout = "table",
}: VsMatrixProps) {
  return (
    <section
      id={sectionId}
      className="w-full scroll-mt-24 rounded-2xl bg-white"
      aria-labelledby={headingId}
    >
      <CompareHeading id={headingId} title={heading} intro={intro} />

      <div className="mx-auto max-w-5xl px-4 pt-10 pb-16 sm:px-6 sm:pb-20">
        {layout === "pairs" ? (
          <PairList competitor={competitor} rows={rows} />
        ) : (
          <>
            <PairList
              competitor={competitor}
              rows={rows}
              className="md:hidden"
            />
            <CompareTable competitor={competitor} rows={rows} />
          </>
        )}
      </div>
    </section>
  );
}

function PairList({
  competitor,
  rows,
  className,
}: {
  competitor: string;
  rows: readonly CompareRow[];
  className?: string;
}) {
  return (
    <ul className={`grid gap-3 ${className ?? ""}`}>
      {rows.map((row) => (
        <li
          key={row.label}
          className="overflow-hidden rounded-2xl border"
          style={{ borderColor: `${brand.ink}22` }}
        >
          <p
            className="px-4 py-3 text-sm font-bold tracking-tight text-zinc-900 sm:px-5"
            style={{ backgroundColor: brand.cream }}
          >
            {row.label}
          </p>
          <div className="grid md:grid-cols-2">
            <ValuePane label="Dodox" value={row.dodox} tone="dodox" />
            <ValuePane
              label={competitor}
              value={row.competitor}
              tone="competitor"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

function ValuePane({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "dodox" | "competitor";
}) {
  return (
    <div
      className={`p-4 sm:p-5 ${tone === "competitor" ? "border-t md:border-t-0 md:border-l" : ""}`}
      style={{
        backgroundColor: tone === "dodox" ? "#fff" : brand.peach,
        borderColor: `${brand.ink}18`,
      }}
    >
      <p
        className="text-[11px] font-bold tracking-[0.08em] uppercase"
        style={{ color: brand.tertiary }}
      >
        {label}
      </p>
      <p
        className="mt-2 text-[15px] leading-relaxed font-medium"
        style={{ color: brand.bodyStrong }}
      >
        {value}
      </p>
    </div>
  );
}

function CompareTable({
  competitor,
  rows,
}: {
  competitor: string;
  rows: readonly CompareRow[];
}) {
  return (
    <table
      className="hidden w-full table-fixed border-separate border-spacing-0 overflow-hidden rounded-2xl border text-left md:table"
      style={{ borderColor: `${brand.ink}22` }}
    >
      <thead>
        <tr>
          <th
            scope="col"
            className="w-[22%] px-5 py-4 text-xs font-bold tracking-[0.08em] uppercase"
            style={{ backgroundColor: brand.cream, color: brand.tertiary }}
          >
            Check
          </th>
          <th
            scope="col"
            className="w-[39%] px-5 py-4 text-sm font-bold tracking-tight"
            style={{
              backgroundColor: brand.cream,
              color: brand.tertiary,
            }}
          >
            Dodox
          </th>
          <th
            scope="col"
            className="w-[39%] px-5 py-4 text-sm font-bold tracking-tight"
            style={{ backgroundColor: brand.peach, color: brand.tertiary }}
          >
            {competitor}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={row.label}>
            <th
              scope="row"
              className="border-t px-5 py-5 align-top text-sm font-bold tracking-tight text-zinc-900"
              style={{
                backgroundColor: index % 2 === 0 ? "#fff" : brand.sticker,
                borderColor: `${brand.ink}14`,
              }}
            >
              {row.label}
            </th>
            <td
              className="border-t px-5 py-5 align-top text-[15px] leading-relaxed font-medium"
              style={{
                backgroundColor: "#fbf8f1",
                borderColor: `${brand.ink}14`,
                color: brand.bodyStrong,
              }}
            >
              {row.dodox}
            </td>
            <td
              className="border-t px-5 py-5 align-top text-[15px] leading-relaxed font-medium"
              style={{
                backgroundColor: index % 2 === 0 ? "#fff" : "#fffaf6",
                borderColor: `${brand.ink}14`,
                color: brand.bodyStrong,
              }}
            >
              {row.competitor}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
