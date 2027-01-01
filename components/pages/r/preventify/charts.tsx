import { cn } from "@/lib/utils";

type NamingBar = {
  label: string;
  countLabel: string;
  share: number;
};

const NAMING_BARS: NamingBar[] = [
  { label: "ChatGPT", countLabel: "6 of 18", share: 6 / 18 },
  { label: "Gemini", countLabel: "2 of 6", share: 2 / 6 },
  { label: "Perplexity", countLabel: "3 of 6", share: 3 / 6 },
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

type MoneyBar = {
  label: string;
  countLabel: string;
  value: number;
  highlight?: boolean;
};

/** Times named across four logged answers: ChatGPT first run, ChatGPT rerun, Gemini, Perplexity. */
const MONEY_BARS: MoneyBar[] = [
  {
    label: "ThyroDiab Clinic",
    countLabel: "4 of 4",
    value: 4,
  },
  {
    label: "CataLife Health Care",
    countLabel: "3 of 4",
    value: 3,
  },
  {
    label: "Malabar Polyclinic & Diabetic Centre",
    countLabel: "3 of 4",
    value: 3,
  },
  {
    label: "Moulana Hospital",
    countLabel: "2 of 4",
    value: 2,
  },
  {
    label: "KIMS Alshifa Hospital",
    countLabel: "2 of 4",
    value: 2,
  },
  {
    label: "Al Salam Hospital & Diabetes Centre",
    countLabel: "1 of 4",
    value: 1,
  },
  {
    label: "Aster MIMS Kottakkal",
    countLabel: "1 of 4",
    value: 1,
  },
  {
    label: "City Polyclinic & Diabetic Centre",
    countLabel: "1 of 4",
    value: 1,
  },
  {
    label: "SugarCARE Clinics (Preventify)",
    countLabel: "0 of 4",
    value: 0,
    highlight: true,
  },
];

export function MoneyPromptChart() {
  const max = 4;
  return (
    <div className="space-y-3">
      {MONEY_BARS.map((bar) => (
        <div
          key={bar.label}
          className={cn(
            "grid grid-cols-[1fr_4.5rem] items-center gap-x-3 gap-y-1 sm:grid-cols-[minmax(0,16rem)_1fr_4.5rem]",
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
