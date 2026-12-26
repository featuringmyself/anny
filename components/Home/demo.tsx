import {
  ArrowUpRight,
  BarChart3,
  Box,
  CalendarDays,
  ChevronUp,
  Circle,
  CircleHelp,
  Download,
  Eye,
  House,
  Layers,
  Scan,
  Search,
  Settings,
  Smile,
  Tag,
  TrendingDown,
  Waves,
} from "lucide-react";

import { cn } from "@/lib/utils";

const brands = [
  { name: "Monday", color: "#f43f5e", logo: "/brand-logos/monday.png", visibility: "65%" },
  { name: "Salesforce", color: "#38a8e0", logo: "/brand-logos/salesforce.png", visibility: "62%" },
  { name: "Attio", color: "#27272a", logo: "/brand-logos/attio.svg", visibility: "47%" },
  { name: "Pipedrive", color: "#3d9b5f", logo: "/brand-logos/pipedrive.png", visibility: "41%" },
  { name: "Zero", color: "#18181b", logo: "/brand-logos/zero.svg", visibility: "28%" },
];

type Competitor = (typeof brands)[number] & {
  sentiment: string;
  position: string;
  visibilityDelta?: string;
  visibilityLoss?: string;
  sentimentDelta?: string;
  sentimentGain?: string;
  positionDelta?: string;
  positionGain?: string;
};

const competitors: Competitor[] = [
  { ...brands[0], sentiment: "86", position: "2.7" },
  {
    ...brands[1],
    sentiment: "62",
    position: "2.9",
    sentimentDelta: "0.2",
    positionDelta: "0.1",
  },
  { ...brands[2], sentiment: "89", position: "3.6", visibilityDelta: "0.3" },
  { ...brands[3], sentiment: "76", position: "3.9", visibilityLoss: "0.3" },
  {
    ...brands[4],
    sentiment: "88",
    position: "2.3",
    sentimentGain: "0.4",
    positionGain: "0.2",
  },
];

const domains = [
  { logo: "/brand-logos/reddit.png", domain: "reddit.com", type: "UGC", used: "32%", citations: "41%" },
  { logo: "/brand-logos/techradar.png", domain: "techradar.com", type: "Editorial", used: "43%", citations: "46%" },
  { logo: "/brand-logos/wikipedia.png", domain: "wikipedia.org", type: "Reference", used: "31%", citations: "40%" },
  { logo: "/brand-logos/youtube.png", domain: "youtube.com", type: "UGC", used: "39%", citations: "34%" },
  { logo: "/brand-logos/google.png", domain: "google.com", type: "Corporate", used: "39%", citations: "34%" },
];

const domainTypeLegend = [
  ["UGC", "#5d82dc"],
  ["Editorial", "#7765d6"],
  ["Corporate", "#aa77d7"],
  ["Competitor", "#df98b7"],
  ["Others", "#e5e5e5"],
] as const;

const sidebarPages = [
  [House, "Overview", true],
  [Scan, "Prompts", false],
  [Circle, "Sources", false],
  [Box, "Models", false],
  [Settings, "Settings", false],
] as const;

// Masking rather than overlaying a gradient dissolves the panel's own borders
// too, and the eased stops avoid the visible midpoint of a two-stop ramp.
const bottomFadeMask = `linear-gradient(to bottom, ${[
  [0, 1],
  [52, 1],
  [58, 0.97],
  [64, 0.92],
  [70, 0.84],
  [76, 0.72],
  [82, 0.57],
  [87, 0.42],
  [91, 0.28],
  [95, 0.15],
  [98, 0.06],
  [100, 0],
]
  .map(([stop, alpha]) => `rgba(0, 0, 0, ${alpha}) ${stop}%`)
  .join(", ")})`;

function BrandLogo({
  src,
  alt,
  size = 16,
}: {
  src: string;
  alt: string;
  size?: number;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className="shrink-0 rounded-[3px] object-contain"
    />
  );
}

function Chip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-2 rounded-md bg-[#f1f1f1] px-2.5 text-[11px] font-medium text-zinc-700",
        className
      )}
    >
      {children}
    </span>
  );
}

function Chart() {
  const lines = [
    { color: "#f43f5e", d: "M18 58 C76 58, 94 50, 145 42 S215 42, 254 51 S331 53, 390 48" },
    { color: "#38a8e0", d: "M18 43 C82 43, 104 35, 150 35 S211 46, 254 48 S330 45, 390 50" },
    { color: "#2463eb", d: "M18 70 C76 69, 102 54, 148 51 S215 54, 254 62 S331 61, 390 67" },
    { color: "#eab308", d: "M18 80 C75 78, 101 69, 148 68 S208 75, 254 78 S330 75, 390 79" },
    { color: "#35844e", d: "M18 94 C75 94, 104 83, 149 83 S214 88, 254 98 S329 93, 390 99" },
  ];

  return (
    <div className="relative h-[174px] overflow-hidden border-t border-zinc-200">
      <svg className="absolute inset-x-3 top-2 h-[136px] w-[calc(100%-24px)]" viewBox="0 0 408 126" preserveAspectRatio="none">
        {[28, 63, 98].map((y) => (
          <line key={y} x1="0" x2="408" y1={y} y2={y} stroke="#ececec" strokeWidth="1" />
        ))}
        <line x1="254" x2="254" y1="0" y2="126" stroke="#d8d8d8" strokeWidth="1" />
        {lines.map((line) => (
          <path key={line.color} d={line.d} fill="none" stroke={line.color} strokeWidth="1.35" />
        ))}
        {lines.map((line, index) => (
          <circle key={`${line.color}-dot`} cx="254" cy={[51, 48, 62, 78, 98][index]} r="2.5" fill="white" stroke={line.color} strokeWidth="1.2" />
        ))}
      </svg>

      <ol className="absolute bottom-2 left-0 right-0 flex list-none justify-around px-5 text-[9px] text-zinc-400">
        {["Mar", "Apr", "May", "Jun", "Jul", "Aug"].map((month) => (
          <li key={month}>{month}</li>
        ))}
      </ol>

      <div className="absolute right-3 top-5 w-[158px] rounded-lg bg-[#080808] px-3 py-2.5 text-white shadow-xl">
        <p className="mb-2 text-[10px] font-medium">July 2026</p>
        <ul className="space-y-1">
          {brands.map((brand) => (
            <li key={brand.name} className="flex items-center text-[8px]">
              <i className="mr-2 size-1.5 rounded-[1px]" style={{ backgroundColor: brand.color }} />
              <BrandLogo src={brand.logo} alt="" size={12} />
              <span className="ml-1.5 text-zinc-400">{brand.name}</span>
              <span className="ml-auto text-[9px]">{brand.visibility}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CompetitorTable() {
  return (
    <div className="h-full overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <div className="flex h-[54px] items-center justify-between px-3">
        <div>
          <p className="text-[11px] font-semibold text-zinc-700">Attio&apos;s competitors</p>
          <p className="mt-0.5 text-[9px] text-zinc-400">Compare Attio with it&apos;s competitors</p>
        </div>
        <span className="grid size-7 place-items-center rounded-md border border-zinc-200 text-zinc-600 shadow-sm">
          <ArrowUpRight size={13} />
        </span>
      </div>
      <table className="w-full border-collapse text-[9px]">
        <thead>
          <tr className="h-7 border-y border-zinc-200 bg-[#fafafa] text-[8px] text-zinc-500">
            {["#", "Brand", "Visibility", "Sentiment", "Position"].map((label) => (
              <th
                key={label}
                scope="col"
                className="border-r border-zinc-200 px-2 text-left font-normal last:border-r-0"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {competitors.map((brand, index) => (
            <tr key={brand.name} className="h-[28px] border-b border-zinc-100 last:border-0">
              <td className="border-r border-zinc-100 px-2 text-zinc-400">{index + 1}</td>
              <td className="border-r border-zinc-100 px-2 font-medium text-zinc-700">
                <span className="inline-flex items-center gap-2">
                  <BrandLogo src={brand.logo} alt="" size={12} />
                  {brand.name}
                </span>
              </td>
              <td className="border-r border-zinc-100 px-2 font-medium text-zinc-600">
                <span className="inline-flex w-full items-center gap-1">
                  {brand.visibility}
                  {brand.visibilityDelta && <span className="ml-auto text-emerald-500">↗ {brand.visibilityDelta}</span>}
                  {brand.visibilityLoss && <span className="ml-auto text-rose-400">↘ {brand.visibilityLoss}</span>}
                </span>
              </td>
              <td className="border-r border-zinc-100 px-2">
                <span className="inline-flex w-full items-center gap-1">
                  <i className="h-3 w-0.5 rounded bg-emerald-500" />
                  <span className="rounded border border-zinc-200 px-1 text-zinc-600">{brand.sentiment}</span>
                  {brand.sentimentDelta && <span className="ml-auto text-rose-400">↘ {brand.sentimentDelta}</span>}
                  {brand.sentimentGain && <span className="ml-auto text-emerald-500">↗ {brand.sentimentGain}</span>}
                </span>
              </td>
              <td className="px-2">
                <span className="inline-flex w-full items-center gap-1">
                  <span className="rounded border border-zinc-200 px-1 text-zinc-600"># {brand.position}</span>
                  {brand.positionDelta && <span className="ml-auto text-rose-400">↘ {brand.positionDelta}</span>}
                  {brand.positionGain && <span className="ml-auto text-emerald-500">↗ {brand.positionGain}</span>}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DomainTable() {
  const typeClasses: Record<string, string> = {
    UGC: "bg-blue-50 text-blue-500",
    Editorial: "bg-orange-50 text-orange-400",
    Reference: "bg-purple-50 text-purple-400",
    Corporate: "bg-zinc-100 text-zinc-400",
  };

  return (
    <div className="h-[194px] overflow-hidden rounded-xl border border-zinc-200 bg-white">
      <p className="flex h-[38px] items-center px-3">
        <span className="rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-[10px] font-medium text-zinc-600 shadow-sm">Domains</span>
        <span className="px-2.5 py-1 text-[10px] text-zinc-500">URLs</span>
      </p>
      <table className="w-full border-collapse text-[10px]">
        <thead>
          <tr className="h-7 border-y border-zinc-200 bg-[#fafafa] text-[8px] text-zinc-500">
            {["#", "Domain", "Type", "Used", "Avg. Citations"].map((label) => (
              <th
                key={label}
                scope="col"
                className="border-r border-zinc-200 px-2 text-left font-normal last:border-r-0"
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {domains.map((domain, index) => (
            <tr key={domain.domain} className="h-[31px] border-b border-zinc-100">
              <td className="border-r border-zinc-100 px-2 text-zinc-400">{index + 1}</td>
              <td className="border-r border-zinc-100 px-2 text-zinc-600">
                <span className="inline-flex items-center gap-2">
                  <BrandLogo src={domain.logo} alt="" size={12} />
                  {domain.domain}
                </span>
              </td>
              <td className="border-r border-zinc-100 px-2">
                <span className={`rounded px-1.5 py-0.5 text-[8px] ${typeClasses[domain.type]}`}>{domain.type}</span>
              </td>
              <td className="border-r border-zinc-100 px-2 text-zinc-600">{domain.used}</td>
              <td className="px-2 text-zinc-600">{domain.citations}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DonutPanel() {
  return (
    <div className="relative h-[194px] rounded-xl border border-zinc-200 bg-white">
      <div className="flex items-start justify-between px-3 pt-3">
        <div>
          <p className="text-[11px] font-semibold text-zinc-700">Domains by Type</p>
          <p className="mt-0.5 text-[9px] text-zinc-400">Most used domains categorized by type</p>
        </div>
        <span className="grid size-7 place-items-center rounded-md border border-zinc-200 text-zinc-600 shadow-sm">
          <ArrowUpRight size={13} />
        </span>
      </div>
      <div className="flex h-[130px] items-center justify-center gap-8">
        <div className="relative size-[88px]">
          <div
            className="size-full rounded-full"
            style={{
              background: "conic-gradient(#4c7ce5 0 22%, transparent 22% 24%, #765ad9 24% 42%, transparent 42% 44%, #b080df 44% 63%, transparent 63% 65%, #e4a2bc 65% 82%, transparent 82% 84%, #e5e5e5 84% 100%)",
            }}
          />
          <p className="absolute inset-[7px] grid place-items-center rounded-full bg-white text-center">
            <span>
              <span className="block text-[15px] text-zinc-500">12%</span>
              <span className="block text-[9px] text-blue-400">UGC</span>
            </span>
          </p>
        </div>
        <ul className="grid list-none grid-cols-3 gap-x-4 gap-y-3 text-[8px]">
          {domainTypeLegend.map(([label, color]) => (
            <li key={label} className="inline-flex items-center gap-1.5 text-zinc-500">
              <i className="size-2 rounded-[2px]" style={{ backgroundColor: color }} />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

type DemoProps = {
  variant?: "full" | "embed";
};

export default function Demo({ variant = "full" }: DemoProps) {
  const isEmbed = variant === "embed";

  return (
    <section
      aria-labelledby="product-demo-heading"
      className={cn(
        "mx-auto w-full",
        isEmbed
          ? "max-w-none px-0 pb-0"
          : "mt-0 max-w-[1200px] px-4 pb-10 md:pb-6 lg:pb-4",
      )}
    >
      <h2 id="product-demo-heading" className="sr-only">
        Product dashboard preview
      </h2>
      <figure
        className={cn(
          "overflow-x-auto overflow-y-hidden [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          isEmbed
            ? "rounded-none border-0"
            : "rounded-t-xl border border-b-0 border-zinc-200",
        )}
        style={
          isEmbed
            ? undefined
            : { maskImage: bottomFadeMask, WebkitMaskImage: bottomFadeMask }
        }
      >
        <figcaption className="sr-only">
          Dodox dashboard showing AI visibility trends, competitor comparison,
          cited domains, and domain types for Attio
        </figcaption>
        <div
          aria-hidden="true"
          className={cn(
            "relative bg-[#f8f8f8] text-zinc-700",
            isEmbed
              ? "w-full"
              : "min-h-[360px] w-[640px] md:aspect-[2/1] md:min-h-[500px] md:w-full",
          )}
        >
          <div className="absolute inset-y-0 left-0 hidden w-[145px] border-r border-zinc-200 bg-[#f7f7f7] p-3 md:block">
            <p className="flex h-7 items-center gap-2 text-[10px] font-semibold text-zinc-800">
              <BrandLogo src="/brand-logos/attio.svg" alt="" size={22} />
              Attio&apos;s Dashboard
            </p>
            <p className="mt-3 flex h-7 items-center gap-2 rounded-lg border border-zinc-200 bg-white px-2 text-[9px] text-zinc-400">
              <Search size={12} />
              Quick Actions
            </p>
            <p className="mb-1 mt-3 text-[8px] text-zinc-400">Pages</p>
            <ul className="space-y-0.5 text-[10px]">
              {sidebarPages.map(([Icon, label, active]) => (
                <li
                  key={label}
                  className={`flex h-7 items-center gap-2 rounded-md px-2 ${active ? "bg-[#e9e9e9] font-medium" : ""}`}
                >
                  <Icon size={13} strokeWidth={1.5} />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 md:ml-[145px]">
            <div className="flex h-10 items-center justify-between border-b border-zinc-200 px-2">
              <p className="flex gap-2">
                <Chip>
                  <BrandLogo src="/brand-logos/attio.svg" alt="" size={14} />{" "}
                  Attio
                </Chip>
                <Chip>
                  <CalendarDays size={12} /> Last 7 days
                </Chip>
                <Chip className="hidden sm:inline-flex">
                  <Tag size={12} /> All tags
                </Chip>
                <Chip className="hidden sm:inline-flex">
                  <Layers size={12} /> All Models
                </Chip>
              </p>
              <p className="flex gap-2">
                <span className="grid size-7 place-items-center rounded-full bg-[#f1f1f1] text-zinc-500">
                  <CircleHelp size={13} />
                </span>
                <span className="inline-flex h-7 items-center gap-2 rounded-md border border-zinc-200 bg-white px-2.5 text-[9px] text-zinc-500">
                  <Download size={12} /> Export
                </span>
              </p>
            </div>

            <p className="flex h-9 items-center justify-between gap-2 overflow-hidden border-b border-zinc-200 px-3 text-[9px]">
              <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                <House size={12} className="shrink-0" /> Overview • Attio&apos;s
                Visibility trending up by 5.2% this month
              </span>
              <span className="hidden shrink-0 items-center gap-2 text-zinc-400 md:flex">
                Visibility:{" "}
                <b className="font-medium text-zinc-600">3/14</b>{" "}
                <TrendingDown size={10} className="text-rose-400" />• Sentiment:{" "}
                <b className="font-medium text-zinc-600">2/14</b>{" "}
                <ChevronUp size={10} className="text-emerald-500" />
                Position: <b className="font-medium text-zinc-600">5/14</b>{" "}
                <ChevronUp size={10} className="text-emerald-500" />
              </span>
            </p>

            <div className={cn("p-1", isEmbed ? "" : "grid grid-cols-[1.4fr_1fr] gap-1")}>
              <div
                className={cn(
                  "overflow-hidden rounded-xl border border-zinc-200 bg-white",
                  isEmbed ? undefined : "h-[218px]",
                )}
              >
                <div className="flex h-[43px] items-center justify-between px-3">
                  <p className="flex items-center gap-3 text-[9px] text-zinc-500">
                    <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2 py-1 shadow-sm">
                      <Eye size={12} /> Visibility
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Smile size={12} /> Sentiment
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Scan size={12} /> Position
                    </span>
                  </p>
                  <p className="flex rounded-md bg-[#fafafa] p-1 text-zinc-500">
                    <span className="grid size-6 place-items-center rounded-md border border-zinc-200 bg-white shadow-sm">
                      <Waves size={12} />
                    </span>
                    <span className="grid size-6 place-items-center">
                      <BarChart3 size={12} />
                    </span>
                  </p>
                </div>
                <Chart />
              </div>
              {!isEmbed && (
                <>
                  <CompetitorTable />
                  <DomainTable />
                  <DonutPanel />
                </>
              )}
            </div>
          </div>
        </div>
      </figure>
    </section>
  );
}
