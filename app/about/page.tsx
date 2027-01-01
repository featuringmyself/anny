import Link from "next/link";

import JsonLd from "@/components/JsonLd";
import { PageBreadcrumbs } from "@/components/pages/shared/PageBreadcrumbs";
import { FOUNDER_AUTHOR } from "@/lib/authors";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  pageMetadata,
  webpageJsonLd,
} from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const title = "About Dodox";
const description =
  "Dodox is an AI search visibility company operated from India. Founder and blog author: Rudra Narayan Ghosh. Contact: hello@dodoxhq.com.";
const DATE = "2026-12-29";

export const metadata = pageMetadata({
  path: "/about",
  title,
  description,
});

function withoutContext<T extends { "@context"?: string }>(node: T) {
  const rest = { ...node };
  delete rest["@context"];
  return rest;
}

export default function AboutPage() {
  return (
    <main className="flex flex-col gap-3 px-3 py-3 pb-3 sm:gap-4 sm:px-4 sm:pb-4">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            withoutContext(
              webpageJsonLd({
                path: "/about",
                title,
                description,
                datePublished: DATE,
                dateModified: DATE,
              }),
            ),
            withoutContext(
              breadcrumbJsonLd([
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
              ]),
            ),
            {
              "@type": "Organization",
              "@id": `${SITE_URL}#organization`,
              name: SITE_NAME,
              url: SITE_URL,
              email: "hello@dodoxhq.com",
              founder: {
                "@type": "Person",
                name: FOUNDER_AUTHOR.name,
                jobTitle: FOUNDER_AUTHOR.role,
                url: absoluteUrl(FOUNDER_AUTHOR.path),
                sameAs: [FOUNDER_AUTHOR.linkedIn],
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Assotech Business Cresterra, Sector 135",
                addressLocality: "Noida",
                postalCode: "201304",
                addressRegion: "Uttar Pradesh",
                addressCountry: "IN",
              },
            },
          ],
        }}
      />

      <article className="w-full rounded-2xl bg-white px-6 py-12 sm:px-10 sm:py-14">
        <PageBreadcrumbs
          className="mb-8"
          items={[{ name: "Home", href: "/" }, { name: "About" }]}
        />
        <h1 className="max-w-2xl text-[2rem] font-semibold tracking-tight text-balance sm:text-4xl">
          About Dodox
        </h1>
        <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-7 text-zinc-600 sm:text-base">
          <p>
            Dodox builds software and managed work for AI search visibility.
            Marketing teams use it to see how ChatGPT, Claude, Gemini, Grok, and
            Perplexity mention a brand, which sources those answers cite, and
            what to change next.
          </p>
          <p>
            The company is operated from India. The registered address is
            Assotech Business Cresterra, Sector 135, Noida 201304, Uttar Pradesh,
            India. The legal disclosure is on the{" "}
            <Link href="/imprint" className="underline underline-offset-2">
              imprint
            </Link>
            .
          </p>
          <p>
            {FOUNDER_AUTHOR.name} is the founder of Dodox and the author of the
            Dodox blog. His public profile is on{" "}
            <a
              href={FOUNDER_AUTHOR.linkedIn}
              className="underline underline-offset-2"
            >
              LinkedIn
            </a>
            .
          </p>
          <p>
            Product, partnership, and press questions go to{" "}
            <a href="mailto:hello@dodoxhq.com" className="underline underline-offset-2">
              hello@dodoxhq.com
            </a>{" "}
            or the{" "}
            <Link href="/contact" className="underline underline-offset-2">
              contact page
            </Link>
            . The published client result is the{" "}
            <Link
              href="/case-studies/zippserv"
              className="underline underline-offset-2"
            >
              ZippServ AI visibility case study
            </Link>
            .
          </p>
        </div>
      </article>
    </main>
  );
}
