import Image, { type StaticImageData } from "next/image";

import { brand } from "@/components/Home/brand";
import { cn } from "@/lib/utils";

import arrowsLogo from "@/public/customers/customer-arrows.png";
import asteriskLogo from "@/public/customers/customer-asterisk.png";
import gullakLogo from "@/public/customers/gullak.png";
import healthifyLogo from "@/public/customers/healthify.png";
import lifeproLogo from "@/public/customers/lifepro.png";
import msMonogramLogo from "@/public/customers/customer-ms-monogram.png";
import omniLogo from "@/public/customers/omni.png";
import uphireLogo from "@/public/customers/uphire.png";
import winnDixieLogo from "@/public/customers/winn-dixie.png";
import zipfreshLogo from "@/public/customers/zipfresh.png";
import zippservLogo from "@/public/customers/zippserv.png";

/** An empty `name` renders the mark as decorative (alt=""). */
type Logo = { name: string; src: StaticImageData; className: string };

/** Heights are tuned per mark so wordmarks and icons carry similar visual weight. */
const LOGOS: Logo[] = [
  { name: "Winn-Dixie", src: winnDixieLogo, className: "h-5 sm:h-6" },
  { name: "Healthify", src: healthifyLogo, className: "h-6 sm:h-7" },
  { name: "", src: arrowsLogo, className: "h-7 sm:h-8" },
  { name: "Zippserv", src: zippservLogo, className: "h-6 sm:h-7" },
  { name: "UpHire", src: uphireLogo, className: "h-6 sm:h-7" },
  { name: "Lifepro", src: lifeproLogo, className: "h-6 sm:h-7" },
  { name: "", src: asteriskLogo, className: "h-7 sm:h-8" },
  { name: "Omni", src: omniLogo, className: "h-5 sm:h-6" },
  { name: "", src: msMonogramLogo, className: "h-7 sm:h-8" },
  { name: "Gullak", src: gullakLogo, className: "h-6 sm:h-7" },
  { name: "Zipfresh", src: zipfreshLogo, className: "h-8 sm:h-9" },
];

function LogoMark({ logo, decorative }: { logo: Logo; decorative?: boolean }) {
  return (
    <Image
      src={logo.src}
      alt={decorative ? "" : logo.name}
      sizes="200px"
      className={cn(
        "w-auto shrink-0 object-contain opacity-45 brightness-0 transition duration-300 hover:opacity-100 hover:brightness-100",
        logo.className,
      )}
    />
  );
}

function LogoGroup({ hidden }: { hidden?: boolean }) {
  // Repeated so a single group is always wider than the viewport, keeping the loop seamless.
  const items = [...LOGOS, ...LOGOS];
  return (
    <ul
      className="flex shrink-0 items-center gap-x-14 pr-14 sm:gap-x-20 sm:pr-20"
      aria-hidden={hidden || undefined}
    >
      {items.map((logo, i) => (
        <li key={`${logo.src.src}-${i}`} className="flex items-center">
          <LogoMark logo={logo} decorative={hidden || i >= LOGOS.length} />
        </li>
      ))}
    </ul>
  );
}

export default function CustomerLogos() {
  return (
    <section
      className="relative z-20 px-6 pt-2 pb-12 sm:pb-16"
      aria-labelledby="home-customers-heading"
    >
      <h2
        id="home-customers-heading"
        className="flex items-center justify-center gap-4 text-center text-[11px] font-semibold tracking-[0.14em] uppercase sm:text-xs"
        style={{ color: brand.body }}
      >
        <span className="h-px w-10 bg-zinc-300 sm:w-16" aria-hidden />
        Trusted by teams who dominate their AI narrative
        <span className="h-px w-10 bg-zinc-300 sm:w-16" aria-hidden />
      </h2>

      <div className="group relative mx-auto mt-7 max-w-5xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] motion-reduce:hidden">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          <LogoGroup />
          <LogoGroup hidden />
        </div>
      </div>

      <ul className="mx-auto mt-7 hidden max-w-4xl flex-wrap items-center justify-center gap-x-12 gap-y-6 motion-reduce:flex">
        {LOGOS.map((logo) => (
          <li key={logo.src.src} className="flex items-center">
            <LogoMark logo={logo} />
          </li>
        ))}
      </ul>
    </section>
  );
}
