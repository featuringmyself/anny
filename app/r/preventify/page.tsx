import type { Metadata } from "next";

import PreventifyBrief from "@/components/pages/r/preventify/PreventifyBrief";

const TITLE = "Dodox Private Brief for SugarCARE Clinics (Preventify)";
const DESCRIPTION =
  "Private AI visibility brief for Nirmal Nr at SugarCARE Clinics (Preventify). Live ChatGPT, Gemini and Perplexity diagnostic from 1 January 2027.";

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

export default function PreventifyPage() {
  return <PreventifyBrief />;
}
