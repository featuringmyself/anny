import type { ReactNode } from "react";

import DocsNav from "@/components/pages/docs/DocsNav";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-col gap-3 px-3 py-3 pb-3 sm:gap-4 sm:px-4 sm:pb-4">
      <div className="grid overflow-hidden rounded-2xl bg-white lg:grid-cols-[16.5rem_1fr]">
        <aside className="border-b border-zinc-100 px-5 py-6 lg:border-r lg:border-b-0 lg:px-6 lg:py-8">
          <details className="lg:hidden">
            <summary className="cursor-pointer text-sm font-medium text-[#025864]">
              Browse docs
            </summary>
            <div className="mt-4">
              <DocsNav />
            </div>
          </details>
          <div className="sticky top-24 hidden lg:block">
            <DocsNav />
          </div>
        </aside>
        <div className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-10">{children}</div>
      </div>
    </main>
  );
}
