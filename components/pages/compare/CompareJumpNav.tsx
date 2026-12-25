"use client";

import { brand } from "@/components/Home/brand";

const jumps = [
  { id: "compare-products", label: "The products" },
  { id: "compare-capabilities", label: "Capabilities" },
  { id: "compare-prices", label: "Prices" },
  { id: "compare-verdict", label: "Who should pick" },
] as const;

export default function CompareJumpNav() {
  return (
    <nav
      aria-label="On this page"
      className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-semibold"
    >
      {jumps.map((jump) => (
        <a
          key={jump.id}
          href={`#${jump.id}`}
          className="underline-offset-4 hover:underline"
          style={{ color: brand.tertiary }}
          onClick={(event) => {
            const target = document.getElementById(jump.id);
            if (!target) return;
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth", block: "start" });
            window.history.replaceState(null, "", `#${jump.id}`);
          }}
        >
          {jump.label}
        </a>
      ))}
    </nav>
  );
}
