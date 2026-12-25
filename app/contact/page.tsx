import ContactChannels from "@/components/pages/contact/ContactChannels";
import ContactForm from "@/components/pages/contact/ContactForm";
import { PageBreadcrumbs } from "@/components/pages/shared/PageBreadcrumbs";
import JsonLd from "@/components/JsonLd";
import { brand } from "@/components/Home/brand";
import {
  absoluteUrl,
  breadcrumbJsonLd,
  pageMetadata,
  webpageJsonLd,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const title = "Contact · Dodox";
const description =
  "Contact Dodox for product questions, demos, partnerships, press, privacy, or legal. Email hello@dodoxhq.com or send a message. We reply within one business day.";

export const metadata = pageMetadata({
  path: "/contact",
  title,
  description,
});

function withoutContext<T extends { "@context"?: string }>(node: T) {
  const rest = { ...node };
  delete rest["@context"];
  return rest;
}

function contactJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...withoutContext(
          webpageJsonLd({
            path: "/contact",
            title,
            description,
          }),
        ),
        "@type": ["WebPage", "ContactPage"],
      },
      withoutContext(
        breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]),
      ),
      {
        "@type": "Organization",
        "@id": `${SITE_URL}#organization`,
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: "hello@dodoxhq.com",
            url: absoluteUrl("/contact"),
            areaServed: "Worldwide",
            availableLanguage: ["en"],
          },
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: "hello@dodoxhq.com",
            url: absoluteUrl("/contact"),
            areaServed: "Worldwide",
            availableLanguage: ["en"],
          },
          {
            "@type": "ContactPoint",
            contactType: "press",
            email: "press@dodoxhq.com",
            availableLanguage: ["en"],
          },
        ],
      },
    ],
  };
}

export default function ContactPage() {
  return (
    <main className="flex flex-col gap-3 px-3 py-3 pb-3 sm:gap-4 sm:px-4 sm:pb-4">
      <JsonLd data={contactJsonLd()} />

      <section
        className="w-full rounded-2xl bg-white px-6 py-12 sm:px-10 sm:py-14"
        aria-labelledby="contact-heading"
      >
        <PageBreadcrumbs
          className="mb-8"
          items={[
            { name: "Home", href: "/" },
            { name: "Contact" },
          ]}
        />
        <p
          className="text-[11px] font-semibold tracking-[0.14em] uppercase"
          style={{ color: brand.tertiary }}
        >
          Contact
        </p>
        <h1
          id="contact-heading"
          className="mt-3 max-w-2xl text-[2rem] font-semibold tracking-tight text-balance sm:text-4xl"
          style={{ color: brand.heading }}
        >
          Contact the Dodox team
        </h1>
        <p
          className="mt-4 max-w-xl text-[15px] leading-7 sm:text-base"
          style={{ color: brand.body }}
        >
          For product questions, demos, partnerships, press, privacy, or legal
          requests. We respond within one business day.
        </p>
      </section>

      <section className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white lg:grid lg:grid-cols-[minmax(17rem,0.78fr)_minmax(0,1.22fr)]">
        <div className="order-2 border-t border-zinc-200/80 lg:order-1 lg:border-t-0 lg:border-r">
          <ContactChannels />
        </div>
        <div className="order-1 lg:order-2">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
