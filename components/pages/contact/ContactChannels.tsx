import Link from "next/link";

import { brand } from "@/components/Home/brand";

const channels = [
  { label: "General", email: "hello@dodoxhq.com" },
  { label: "Press", email: "press@dodoxhq.com" },
  { label: "Careers", email: "careers@dodoxhq.com" },
  { label: "Privacy", email: "privacy@dodoxhq.com" },
  { label: "Legal", email: "legal@dodoxhq.com" },
] as const;

export default function ContactChannels() {
  return (
    <aside className="flex h-full flex-col bg-[#f7f8f6] px-6 py-8 sm:px-8 sm:py-10">
      <h2
        className="text-sm font-semibold tracking-tight"
        style={{ color: brand.heading }}
      >
        Direct contacts
      </h2>
      <p className="mt-2 text-sm leading-6" style={{ color: brand.body }}>
        Use the inbox that matches your request.
      </p>

      <dl className="mt-8 space-y-5">
        {channels.map((channel) => (
          <div key={channel.email}>
            <dt className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
              {channel.label}
            </dt>
            <dd className="mt-1">
              <a
                href={`mailto:${channel.email}`}
                className="text-sm font-medium underline-offset-4 hover:underline"
                style={{ color: brand.heading }}
              >
                {channel.email}
              </a>
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-10 border-t border-zinc-200/90 pt-6">
        <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">
          Office
        </p>
        <p
          className="mt-2 text-sm leading-6"
          style={{ color: brand.bodyStrong }}
        >
          Assotech Business Cresterra
          <br />
          Sector 135, Noida 201304
          <br />
          Uttar Pradesh, India
        </p>
        <p className="mt-4 text-sm" style={{ color: brand.body }}>
          <Link
            href="/imprint"
            className="font-medium underline-offset-4 hover:underline"
            style={{ color: brand.heading }}
          >
            Imprint
          </Link>
          <span className="px-2 text-zinc-300">·</span>
          <Link
            href="/faq"
            className="font-medium underline-offset-4 hover:underline"
            style={{ color: brand.heading }}
          >
            FAQ
          </Link>
        </p>
      </div>
    </aside>
  );
}
