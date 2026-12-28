import Image from "next/image";
import Link from "next/link";

import { brand } from "@/components/Home/brand";
import CustomerLogos from "@/components/Home/customerLogos";
import Demo from "@/components/Home/demo";
import DemoReveal from "@/components/Home/demoReveal";
import HomeHeroHeadline from "@/components/Home/home-hero-headline";
import { RegisterCtaLink } from "@/components/register-cta-link";
import { Button } from "@/components/ui/button";

import chatgptLogo from "@/public/services/orbit/chatgpt.webp";
import claudeLogo from "@/public/ai-logo/claudeLogo.svg";
import geminiLogo from "@/public/services/orbit/gemini.webp";
import perplexityLogo from "@/public/services/orbit/perplexity.webp";
import copilotLogo from "@/public/services/orbit/copilot.webp";

const LOGOS = [
  { name: "ChatGPT", src: chatgptLogo },
  { name: "Gemini", src: geminiLogo },
  { name: "Perplexity", src: perplexityLogo },
  { name: "Claude", src: claudeLogo },
  { name: "Copilot", src: copilotLogo },
] as const;

/**
 * First viewport = one composition:
 * brand, one headline, one sentence, one CTA group, one dominant product visual.
 */
export default function Hero() {
  return (
    <header
      className="relative w-full overflow-hidden rounded-2xl bg-[#f6f7f4]"
      aria-labelledby="home-hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        aria-hidden
      >
        <div className="absolute top-[-18%] right-[-10%] h-100 w-120 rounded-full bg-[#c5f247]/16 blur-[140px]" />
        <div className="absolute bottom-[-24%] left-[-12%] h-90 w-110 rounded-full bg-[#45ab8d]/12 blur-[140px]" />
      </div>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 pt-16 text-center sm:pt-20 lg:pt-24">
        {/* <Image
          src={logoImg}
          alt="Dodox"
          width={logoImg.width}
          height={logoImg.height}
          priority
          className="h-9 w-auto object-contain sm:h-10"
          style={{ width: "auto" }}
        /> */}

        <HomeHeroHeadline />

        <p
          className="mt-5 max-w-2xl text-base leading- font-medium sm:mt-6 sm:text-lg text-balance"
          style={{ color: brand.body }}
        >
          {"Most AI citations aren't from your site. An agent that wins your Blogs, Reddit, and LinkedIn too."}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            size="lg"
            className="h-12 cursor-pointer rounded-lg border border-zinc-900 bg-brand px-6 text-base font-semibold text-white shadow-sm hover:bg-emerald-50 hover:text-black"
            render={
              <RegisterCtaLink source="home-hero" />
            }
          >
            Start tracking
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 cursor-pointer rounded-lg border-zinc-900 px-6 text-base font-semibold hover:bg-zinc-900 hover:text-white"
            render={<Link href="/aeo-audit" />}
          >
            Get the AI audit
          </Button>
        </div>

        <p
          className="mt-4 text-sm font-medium"
          style={{ color: brand.body }}
        >
          AI Monitoring is free for the first month. No credit card required.
        </p>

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

      <DemoReveal>
        <Demo />
        {/* Soft fade from the bottom-right of the demo into the hero ground */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 sm:h-36"
          style={{
            background:
              "radial-gradient(120% 100% at 100% 100%, #f6f7f4 0%, rgba(246,247,244,0.85) 35%, rgba(246,247,244,0) 70%), linear-gradient(to top, #f6f7f4 0%, rgba(246,247,244,0.55) 45%, rgba(246,247,244,0) 100%)",
          }}
          aria-hidden
        />
      </DemoReveal>

      <CustomerLogos />
    </header>
  );
}
