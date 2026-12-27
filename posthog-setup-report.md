# PostHog setup report

PostHog analytics is initialized for the Next.js App Router app across browser and server. Traffic is split across `www.dodoxhq.com` and `anny.dodoxhq.com`; tracing headers cover both (plus apex and the live `window` host).

## What was set up

- **Installed:** `posthog-js` and `posthog-node` (see `package.json` / `bun.lock`).
- **Browser initialization:** `instrumentation-client.ts` initializes the shared `posthog-js` client with `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN`. Client events post via `/ingest`. `tracing_headers` includes `www.dodoxhq.com`, `anny.dodoxhq.com`, `dodoxhq.com`, and `window.location.hostname`.
- **Server initialization:** `lib/posthog-server.ts` uses env-backed config, returns `null` when absent, and flushes before returning from handlers.
- **Privacy:** Product analytics may run on visit under legitimate interest. There is no CMP / consent-banner gate and no `opt_in_capturing` gate in code (see `/privacy` section 1).
- **Environment:** Documented in `.env.example` (`NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN`, `NEXT_PUBLIC_POSTHOG_HOST`, plus `DB_URI` / optional `DB_NAME`, `AHREF_API_KEY`).

## Events instrumented

| Event | What it measures | File |
|---|---|---|
| `sales_dialog_opened` | Visitor opens the sales-demo contact dialog from a tracked CTA. | `components/talk-to-sales.tsx` |
| `sales_demo_requested` | Validated sales lead is persisted through the primary server action. | `app/actions/contact.ts` |
| `contact_submission_failed` | Primary sales-lead submission fails after validation succeeds. | `app/actions/contact.ts` |
| `contact_api_submitted` | Validated sales lead is persisted through the programmatic contact API. | `app/api/v1/contact/route.tsx` |
| `pricing_tier_cta_clicked` | Visitor selects a pricing-tier call to action. | `components/pages/product/PricingTierMotion.tsx` |
| `register_cta_clicked` | Visitor clicks Register / Get started (Navbar, home, compare, AI Mode, blog post footer, agency OS features). | `components/register-cta-link.tsx` |
| `register_submitted` / `register_submission_failed` | `/register` signup persisted or failed. | `app/actions/register.ts` |
| `faq_item_expanded` | Visitor expands an FAQ answer while evaluating the product. | `components/faq.tsx` |
| `press_email_clicked` | Media visitor starts an email quote request. | `components/pages/partnership/media/QuoteRequest.tsx` |
| `ai_instructions_copied` | Visitor copies the AI-assistant brand instruction template. | `components/pages/ai-instructions/AiInstructionsBlock.tsx` |
| `audit_checkout_started` / `audit_checkout_paid` / `audit_checkout_*` | Audit checkout funnel (client start + webhook fulfill). | `AuditCheckoutButton.tsx`, `fulfill-audit-payment.ts` |
| Tool lookups (`ai_readiness_*`, `ai_crawlability_*`, `domain_rating_*`) | Tool page/API checks; personless UUID capture when tracing header missing. | `lib/*-analytics.ts` |

Removed / not instrumented: `agency_partner_email_clicked` (dead event from an earlier wizard pass).

## Identification and attribution

UTM and naming rules, plus the funnels to build, are in `docs/utm-conventions.md`.

- **Attribution:** `lib/attribution.ts` records first and last non-direct touch (UTMs, click IDs, referrer, landing page, channel) in the `dx_attr` cookie on `.dodoxhq.com`. It is shared with `app.dodoxhq.com`.
  - `instrumentation-client.ts` registers these as `first_*` / `last_*` super properties.
  - Server conversions add them via `lib/attribution-server.ts`, with `$set_once` for first touch and `$set` for last touch.
- **Register CTAs:** `RegisterCtaLink` and `PricingTierMotion` store the clicked CTA in `dx_attr.cta`. The product app reports it on `user_signed_up` as `signup_cta`.
- **Lead, report-unlock and paid-audit conversions** go through `captureMarketingConversion` (`lib/posthog-identity.ts`).
  - With a browser anonymous ID (`ph_distinct_id`), they capture on that ID with `$set` person properties and do **not** call `identify`. The product app's signup identify can then merge the journey; PostHog won't merge an already-identified person.
  - Without an anonymous ID, they fall back to identifying the record ID (lead, signup or payment).
- **Audit checkout:** `ph_distinct_id` and compact `attr_*` attribution keys travel through Dodo session metadata, so `audit_checkout_paid` is attributed in the webhook.
- **Tool API routes** capture even when `X-POSTHOG-DISTINCT-ID` is missing, using a generated UUID with `personlessProperties`. The AI-readiness report actions no longer fall back to a shared `"anonymous"` distinct ID.
- `ai_readiness_full_report_started` is captured client-side only. The server duplicate was removed.
- `/register` is redirected to the product app and is no longer in the sitemap.

## Error tracking

- `app/global-error.tsx` captures boundary errors with `captureException`.
- `instrumentation-client.ts` enables client exception capture.
- `lib/posthog-server.ts` enables `posthog-node` exception autocapture.

## Dashboard

[Analytics basics (wizard)](https://us.posthog.com/project/528755/dashboard/1924326)

## Hosts / ops notes

- Expect pageviews on both `www` and `anny` hosts; same-origin fetch tracing must list both.
- Zero-volume for some events is often traffic (e.g. Domain Rating / press pages), not a missing token. Register arrivals without `?plan=` usually come from Navbar/home CTAs — those now emit `register_cta_clicked`.
- After deploy: one prod click each for pricing tier CTA, Talk-to-sales submit, DR check; compare Mongo leads/signups/audit orders to PostHog if server events still look missing.
