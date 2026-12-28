# UTM conventions and attribution

How we tag inbound links, how attribution is captured, and how to read it in PostHog.

## Rules

1. **Tag links we place outside our own sites** — social posts, newsletters, partner and creator placements, ads, PDFs and decks we send out, QR codes.
2. **Never tag links between `www.dodoxhq.com` and `app.dodoxhq.com`** (navbar, pricing CTAs, the app's "Visit dodoxhq.com" link). A UTM there overwrites the visitor's real last touch. Internal CTAs use a `source` prop instead (`RegisterCtaLink source="home-hero"`), and that value lands on `user_signed_up` as `signup_cta`.
3. **All values are lowercase `snake_case`.** `withUtm()` in `lib/utm.ts` normalises for you. Hand-built links must follow the same format, or PostHog splits `LinkedIn` and `linkedin` into two rows.
4. Always set `utm_source`, `utm_medium` and `utm_campaign`. `utm_content` and `utm_term` are optional.

## Vocabulary

| Placement | `utm_source` | `utm_medium` |
|---|---|---|
| Google Ads | `google` | `cpc` |
| Bing Ads | `bing` | `cpc` |
| LinkedIn ads | `linkedin` | `paid_social` |
| LinkedIn organic post | `linkedin` | `social` |
| X organic post | `x` | `social` |
| Reddit / HN / Product Hunt | `reddit` / `hackernews` / `producthunt` | `community` |
| YouTube description | `youtube` | `video` |
| Our newsletter | `newsletter` | `email` |
| Product / lifecycle email | `lifecycle_email` | `email` |
| Cold outreach email | `outreach` | `email` |
| Partner or agency placement | `partner_<name>` | `partner` |
| Creator program | `creator_<handle>` | `affiliate` |
| AI visibility report PDF | `audit_report` | `pdf` |
| AI readiness report PDF | `readiness_report` | `pdf` |
| Printed QR code | `<event_or_asset>` | `qr` |

Add new sources and mediums to `UtmSource` / `UtmMedium` in `lib/utm.ts` before you use them.

## Campaign naming

- Time-boxed pushes use `yyyy_mm_topic`, for example `2026_12_ai_mode_launch` or `2027_01_agency_webinar`.
- Evergreen assets use the asset id. Audit report PDFs use the report slug.
- `utm_content` distinguishes the creative or placement within a campaign, for example `hero_cta`, `carousel_v2` or `cta_page`.

## Building a link

```ts
import { withUtm } from "@/lib/utm";

withUtm("https://www.dodoxhq.com/aeo-audit", {
  source: "linkedin",
  medium: "paid_social",
  campaign: "2027_01_aeo_audit",
  content: "carousel_v2",
});
// https://www.dodoxhq.com/aeo-audit?utm_source=linkedin&utm_medium=paid_social&utm_campaign=2027_01_aeo_audit&utm_content=carousel_v2
```

`withUtmIfOwnSite()` leaves third-party URLs (for example cal.com) untouched.

## How attribution is captured

`lib/attribution.ts` is kept identical in `frontend/` and `anny-app/`. On every page load it records a touch in the `dx_attr` cookie on `.dodoxhq.com`, so www and app share the data.

- **First touch** (`first_*`) is written once and never overwritten.
- **Last touch** (`last_*`) is replaced only by a visit that has UTMs, a click ID (`gclid`, `gbraid`, `wbraid`, `msclkid`, `fbclid`, `li_fat_id`, `ttclid`, `twclid`), `?ref=` / `?via=`, or an external referrer. Direct visits keep the previous last touch.
- Our own hosts, Google sign-in and Dodo checkout are never counted as referrers.
- **Channel** is derived per touch: `paid_search`, `paid_social`, `organic_search`, `organic_social`, `ai_assistant` (ChatGPT, Perplexity, Gemini, Claude, Copilot and similar), `email`, `referral` or `direct`.
- **CTA:** the last marketing register CTA clicked (`source`, `plan`, `page`).

Where it shows up in PostHog:

- **Every client event** carries `first_*` / `last_*` as super properties: `first_utm_source`, `first_channel`, `first_referring_domain`, `first_landing_page`, `last_utm_campaign`, `last_click_id_type` and so on.
- **Person properties:** conversions set `first_*` with `$set_once` and `last_*` with `$set`.
- **`user_signed_up`** adds `method`, `intended_plan`, `signup_cta`, `signup_cta_plan` and `signup_cta_page`.
- **`audit_checkout_paid`** gets attribution through compact `attr_*` keys in the Dodo checkout metadata, because webhooks have no cookies.

PostHog's built-in `utm_*` event properties and `$initial_*` person properties still work. Use them for the current page view, and the `first_*` / `last_*` properties for cross-domain journeys.

## Funnels to build in PostHog

Break each funnel down by `first_channel`, `first_utm_source` or `last_utm_campaign`.

1. **Self-serve acquisition:**
   1. `$pageview` on www
   2. `register_cta_clicked`
   3. `$pageview` with `$pathname = /register` on app
   4. `user_signed_up`
   5. `onboarding_workspace_created`
   6. `onboarding_completed`
   7. `first_results_viewed`
   8. `upgrade_clicked`
2. **Sales:** `sales_dialog_opened`, then `sales_demo_requested`.
3. **Audit:** `audit_checkout_started`, then `audit_checkout_paid`.
4. **Free tool to lead:** `ai_readiness_checked`, then `ai_readiness_full_report_started`, then `ai_readiness_full_report_unlocked`.

## Identity

- Marketing conversions (leads, report unlocks, paid audits) are captured on the **browser's anonymous ID** with `$set` person properties. They do not call `identify`.
- The product app's `identify` at signup (with `$anon_distinct_id`) can then merge the whole pre-signup journey into the user. PostHog refuses to merge into an already-identified person, so identifying earlier would orphan that history.
- Google sign-in carries the anonymous ID through the OAuth round-trip in the short-lived `dodox_oauth_ctx` cookie.
