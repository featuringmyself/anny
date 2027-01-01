import type { Metadata } from "next";

import Engineers100xBrief from "@/components/pages/r/engineers100x/Engineers100xBrief";

const TITLE = "Dodox Private Brief for 100xEngineers";
const DESCRIPTION =
  "Private AI visibility brief for Siddhant Goswami at 100xEngineers. Live ChatGPT, Claude, Gemini and Perplexity diagnostic from 29 to 30 December 2026.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function Engineers100xPage() {
  return <Engineers100xBrief />;
}
