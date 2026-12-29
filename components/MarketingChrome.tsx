"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Hides public marketing chrome on private / focused routes. */
export function MarketingChrome({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  if (
    pathname.startsWith("/audits/") ||
    pathname.startsWith("/r/") ||
    pathname.startsWith("/index/") ||
    pathname === "/agencies" ||
    pathname === "/register"
  ) {
    return null;
  }
  return children;
}
