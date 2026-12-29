"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { articlesInSection, docSections } from "@/lib/docs/articles";
import { cn } from "@/lib/utils";

export default function DocsNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation" className="flex flex-col gap-6">
      <Link
        href="/docs"
        className={cn(
          "text-sm font-medium",
          pathname === "/docs" ? "text-[#025864]" : "text-zinc-500 hover:text-zinc-900",
        )}
      >
        All docs
      </Link>
      {docSections.map((section) => (
        <div key={section.id}>
          <p className="text-xs font-semibold tracking-wide text-zinc-400 uppercase">
            {section.title}
          </p>
          <ul className="mt-2 flex flex-col gap-1">
            {articlesInSection(section.id).map((article) => {
              const href = `/docs/${article.slug}`;
              const active = pathname === href;

              return (
                <li key={article.slug}>
                  <Link
                    href={href}
                    className={cn(
                      "block rounded-lg px-2 py-1.5 text-sm",
                      active
                        ? "bg-[#f7f3ec] font-medium text-[#025864]"
                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900",
                    )}
                  >
                    {article.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
