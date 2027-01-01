import type { Metadata } from "next";

import PreventifyBrief from "@/components/pages/r/preventify/PreventifyBrief";

const TITLE = "Dodox Private Brief for SugarCARE Clinics (Preventify)";
const DESCRIPTION =
  "Private brief for Nirmal Nr at SugarCARE Clinics (Preventify). Your Gulf families already ask AI who will look after their parents. No clinic owns that answer yet.";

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
