import Image from "next/image";
import Link from "next/link";

import { brand } from "@/components/Home/brand";
import { Button } from "@/components/ui/button";
import { productShots } from "@/lib/product-shots";

import chatgptLogo from "@/public/services/orbit/chatgpt.webp";
import geminiLogo from "@/public/services/orbit/gemini.webp";
import perplexityLogo from "@/public/services/orbit/perplexity.webp";
import copilotLogo from "@/public/services/orbit/copilot.webp";
import heroVisual from "@/public/partnership/agencies/ws-client-management.webp";

import AgencyPartnerCta from "./AgencyPartnerCta";

const LOGOS = [
  { name: "ChatGPT", src: chatgptLogo },
  { name: "Gemini", src: geminiLogo },
  { name: "Perplexity", src: perplexityLogo },
  { name: "Copilot", src: copilotLogo },
] as const;

const proof = [
  { value: "3 briefs", label: "Free co branded pitches every month" },
  { value: "18 prompts", label: "Live ChatGPT and Bing scorecards" },
  { value: "₹35k to ₹50k", label: "Wholesale DodoxHq per client" },
  { value: "50% to 70%", label: "Gross margin, no extra headcount" },
] as const;

export default function AgencyPartnerHero() {
  return (
    <header
      className="relative w-full overflow-hidden rounded-2xl bg-[#f6f7f4]"
      aria-labelledby="agency-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        aria-hidden
      >
        <div className="absolute top-[-18%] right-[-10%] h-100 w-120 rounded-full bg-[#c5f247]/16 blur-[140px]" />
        <div className="absolute bottom-[-24%] left-[-12%] h-90 w-110 rounded-full bg-[#45ab8d]/12 blur-[140px]" />
      </div>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pt-16 text-center sm:pt-20 lg:pt-24">
        <p
          className="text-sm font-semibold tracking-[0.08em] uppercase"
          style={{ color: brand.tertiary }}
        >
          Agency partner program
        </p>

        <h1
          id="agency-hero-heading"
          className="mt-3 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.25rem]"
          style={{ color: brand.tertiary }}
        >
          Sell AI visibility retainers without hiring an AEO team.
        </h1>

        <p
          className="mt-5 max-w-2xl text-base leading-relaxed font-medium sm:mt-6 sm:text-lg"
          style={{ color: brand.body }}
        >
          Dodox gives SEO, PR, and B2B growth agencies 3 free co branded client
          pitch briefs every month, plus wholesale execution and DodoxHq
          monitoring at ₹35,000 to ₹50,000/mo ($450 to $600/mo) per client.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <AgencyPartnerCta />
          <Button
            size="lg"
            variant="outline"
            className="h-12 rounded-lg border-zinc-900 px-6 text-base font-semibold hover:bg-zinc-900 hover:text-white"
            render={<Link href="#economics" />}
          >
            See the economics
          </Button>
        </div>

        <ul
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          aria-label="Works across AI platforms"
        >
          {LOGOS.map((logo) => (
            <li
              key={logo.name}
              className="flex size-9 items-center justify-center opacity-80"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={36}
                height={36}
                className="size-8 object-contain"
                sizes="32px"
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mx-auto mt-10 max-w-5xl px-4 pb-0 sm:mt-12 sm:px-6">
        <figure
          className="overflow-hidden rounded-t-2xl ring-1 ring-black/5"
          style={{ backgroundColor: brand.cream }}
        >
          <div className="relative aspect-16/9">
            <Image
              src={heroVisual}
              alt={productShots.clientManagement.alt}
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 64rem"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32"
              style={{
                background:
                  "linear-gradient(to top, #f6f7f4 0%, rgba(246,247,244,0.7) 45%, rgba(246,247,244,0) 100%)",
              }}
              aria-hidden
            />
          </div>
          <figcaption className="border-t border-black/5 bg-[#f7f3ec] px-4 py-3 text-left text-sm font-medium leading-snug text-zinc-700">
            Run every client workspace from one Dodox view: prompts, engines,
            and execution volume under your agency brand.
          </figcaption>
        </figure>
      </div>

      <div className="relative grid grid-cols-2 border-t border-zinc-900/10 md:grid-cols-4">
        {proof.map((item, index) => (
          <div
            key={item.label}
            className={`px-3 py-3.5 text-center sm:px-5 sm:py-6 md:px-6 ${
              index % 2 === 0 ? "border-r border-zinc-900/10" : ""
            } ${index < 2 ? "border-b border-zinc-900/10 md:border-b-0" : ""} ${
              index < proof.length - 1 ? "md:border-r md:border-zinc-900/10" : ""
            }`}
          >
            <p
              className="text-base font-bold tracking-tight tabular-nums sm:text-lg"
              style={{ color: brand.tertiary }}
            >
              {item.value}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-zinc-500 sm:mt-1 sm:text-xs">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </header>
  );
}
