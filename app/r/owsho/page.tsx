import type { Metadata } from "next";

import OwshoBrief from "@/components/pages/r/owsho/OwshoBrief";

const TITLE = "Dodox Private Brief for Owsho";
const DESCRIPTION =
  "Private brief for Yash Vyas at Owsho marketplace. AI can already find Owsho by its promise. It does not find Owsho in Gujarat.";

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

export default function OwshoPage() {
  return <OwshoBrief />;
}
