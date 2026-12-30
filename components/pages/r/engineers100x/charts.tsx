import { cn } from "@/lib/utils";

type NamingBar = {
  label: string;
  countLabel: string;
  share: number;
};

const NAMING_BARS: NamingBar[] = [
  { label: "Claude", countLabel: "3 of 6", share: 3 / 6 },
  { label: "Gemini", countLabel: "2 of 9", share: 2 / 9 },
  { label: "Perplexity", countLabel: "1 of 9", share: 1 / 9 },
  { label: "ChatGPT", countLabel: "1 of 21", share: 1 / 21 },
];

export function NamingShareChart() {
  return (
    <div className="space-y-3">
      {NAMING_BARS.map((bar) => (
        <div key={bar.label} className="grid grid-cols-[6.5rem_1fr_4.5rem] items-center gap-3 sm:grid-cols-[7.5rem_1fr_5rem]">
          <p className="text-sm font-medium text-[#11333c]">{bar.label}</p>
          <div className="h-3 overflow-hidden rounded-full bg-[#225864]/10">
            <div
              className="h-full rounded-full bg-[#225864]"
              style={{ width: `${Math.max(bar.share * 100, 2)}%` }}
            />
          </div>
          <p className="text-right text-sm tabular-nums text-[#5c6b73]">
            {bar.countLabel}
          </p>
        </div>
      ))}
    </div>
  );
}

type StackSegment = {
  key: string;
  label: string;
  value: number;
  tone: string;
};

const CHATGPT_LINKS: StackSegment[] = [
  {
    key: "course",
    label: "Course pages, brochures and catalogs",
    value: 96,
    tone: "bg-[#225864]",
  },
  {
    key: "guides",
    label: "Outside guides, directories and blogs",
    value: 2,
    tone: "bg-[#45ab8d]",
  },
  {
    key: "other",
    label: "Other",
    value: 3,
    tone: "bg-[#225864]/35",
  },
];

const CLAUDE_LINKS: StackSegment[] = [
  {
    key: "course",
    label: "Course pages, brochures and catalogs",
    value: 8,
    tone: "bg-[#225864]",
  },
  {
    key: "guides",
    label: "Outside guides, directories and blogs",
    value: 15,
    tone: "bg-[#45ab8d]",
  },
  {
    key: "other",
    label: "Other",
    value: 3,
    tone: "bg-[#225864]/35",
  },
];

function StackedRow({
  title,
  total,
  segments,
}: {
  title: string;
  total: number;
  segments: StackSegment[];
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-medium text-[#11333c]">{title}</p>
        <p className="text-xs tabular-nums text-[#5c6b73]">{total} links</p>
      </div>
      <div className="flex h-4 overflow-hidden rounded-full bg-[#225864]/10">
        {segments.map((segment) => (
          <div
            key={segment.key}
            className={cn("h-full", segment.tone)}
            style={{ width: `${(segment.value / total) * 100}%` }}
            title={`${segment.label}: ${segment.value}`}
          />
        ))}
      </div>
      <ul className="space-y-1">
        {segments.map((segment) => (
          <li
            key={segment.key}
            className="flex items-center justify-between gap-3 text-xs text-[#5c6b73]"
          >
            <span className="inline-flex min-w-0 items-center gap-2">
              <span
                className={cn("size-2.5 shrink-0 rounded-sm", segment.tone)}
                aria-hidden
              />
              <span className="min-w-0">{segment.label}</span>
            </span>
            <span className="shrink-0 tabular-nums">{segment.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LinkSourcesChart() {
  return (
    <div className="space-y-6">
      <StackedRow title="ChatGPT" total={101} segments={CHATGPT_LINKS} />
      <StackedRow title="Claude" total={26} segments={CLAUDE_LINKS} />
    </div>
  );
}

type MoneyBar = {
  label: string;
  countLabel: string;
  value: number;
  highlight?: boolean;
};

const MONEY_BARS: MoneyBar[] = [
  {
    label: "Interview Kickstart + PwC India",
    countLabel: "4 of 6",
    value: 4,
  },
  { label: "Skillfyme", countLabel: "3 of 6", value: 3 },
  { label: "SkillSprint", countLabel: "3 of 6", value: 3 },
  { label: "IIT Roorkee", countLabel: "3 of 6", value: 3 },
  { label: "IITM Pravartak", countLabel: "3 of 6", value: 3 },
  {
    label: "100xEngineers",
    countLabel: "0 of 6",
    value: 0,
    highlight: true,
  },
];

export function MoneyPromptChart() {
  const max = 6;
  return (
    <div className="space-y-3">
      {MONEY_BARS.map((bar) => (
        <div
          key={bar.label}
          className={cn(
            "grid grid-cols-[1fr_4.5rem] items-center gap-x-3 gap-y-1 sm:grid-cols-[minmax(0,14rem)_1fr_4.5rem]",
            bar.highlight && "rounded-lg bg-[#b42318]/[0.06] px-2 py-2 sm:px-3",
          )}
        >
          <p
            className={cn(
              "text-sm font-medium sm:col-auto",
              bar.highlight ? "text-[#b42318]" : "text-[#11333c]",
            )}
          >
            {bar.label}
          </p>
          <div className="col-span-2 h-3 overflow-hidden rounded-full bg-[#225864]/10 sm:col-span-1">
            <div
              className={cn(
                "h-full rounded-full",
                bar.highlight ? "bg-[#b42318]" : "bg-[#225864]",
              )}
              style={{
                width: bar.value === 0 ? "0%" : `${(bar.value / max) * 100}%`,
              }}
            />
          </div>
          <p
            className={cn(
              "text-right text-sm tabular-nums",
              bar.highlight ? "text-[#b42318]" : "text-[#5c6b73]",
            )}
          >
            {bar.countLabel}
          </p>
        </div>
      ))}
    </div>
  );
}
