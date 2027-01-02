import { cn } from "@/lib/utils";

type NamingBar = {
  label: string;
  countLabel: string;
  share: number;
};

const NAMING_BARS: NamingBar[] = [
  { label: "ChatGPT", countLabel: "1 of 18", share: 1 / 18 },
  { label: "Gemini", countLabel: "1 of 6", share: 1 / 6 },
  { label: "Perplexity", countLabel: "1 of 6", share: 1 / 6 },
];

export function NamingShareChart() {
  return (
    <div className="space-y-3">
      {NAMING_BARS.map((bar) => (
        <div
          key={bar.label}
          className="grid grid-cols-[6.5rem_1fr_4.5rem] items-center gap-3 sm:grid-cols-[7.5rem_1fr_5rem]"
        >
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

type NamedBar = {
  label: string;
  detail: string;
  value: number;
  highlight?: boolean;
};

/** Named in the Gujarat answer across ChatGPT, Gemini and Perplexity. */
const GUJARAT_BARS: NamedBar[] = [
  {
    label: "Furtilo",
    detail: "ChatGPT and Gemini",
    value: 2,
  },
  {
    label: "Routo",
    detail: "Gemini and Perplexity",
    value: 2,
  },
  {
    label: "Mytro",
    detail: "Gemini and Perplexity",
    value: 2,
  },
  {
    label: "Blinkit",
    detail: "Perplexity",
    value: 1,
  },
  {
    label: "ONDC",
    detail: "ChatGPT",
    value: 1,
  },
  {
    label: "Owsho",
    detail: "not named",
    value: 0,
    highlight: true,
  },
];

export function GujaratNamingChart() {
  const max = 3;
  return (
    <div className="space-y-3">
      {GUJARAT_BARS.map((bar) => (
        <div
          key={bar.label}
          className={cn(
            "grid grid-cols-[1fr_4.5rem] items-center gap-x-3 gap-y-1 sm:grid-cols-[minmax(0,12rem)_1fr_5.5rem]",
            bar.highlight && "rounded-lg bg-[#b42318]/[0.06] px-2 py-2 sm:px-3",
          )}
        >
          <div className="min-w-0">
            <p
              className={cn(
                "text-sm font-medium",
                bar.highlight ? "text-[#b42318]" : "text-[#11333c]",
              )}
            >
              {bar.label}
            </p>
            <p className="text-xs leading-snug text-[#5c6b73]">{bar.detail}</p>
          </div>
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
            {bar.value === 0 ? "0 of 3" : `${bar.value} of 3`}
          </p>
        </div>
      ))}
    </div>
  );
}
