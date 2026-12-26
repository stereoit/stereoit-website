# Proposal

## Why

With the AI-first narrative refresh live, stereoIT needs visibility into who visits the website and which calls to action convert into inquiries before investing in marketing campaigns. Because stereoIT already has a Google Tag Manager container (`GTM-KSCNNK`) set up for `www.stereoit.com`, routing tracking through GTM avoids duplicate tags with GA4 and lets future marketing pixels (e.g., Google Ads, LinkedIn) be managed in GTM without code changes.

## What Changes

- **Google Tag Manager Integration (No Consent Banner):** Load GTM (`gtm.js`) using the standard `gtm.start` + `dataLayer` bootstrap in production builds when `PUBLIC_GTM_ID` is configured (e.g., `GTM-KSCNNK`), with no cookie/consent banner UI as selected. Do not load `gtag.js` directly to avoid double-counting.
- **Safe Local & Unconfigured Behavior:** Skip loading `gtm.js` and turn event helpers into safe no-ops during development (`dev`) or when `PUBLIC_GTM_ID` is unset/empty, so local previews and builds without an ID never fail or pollute production analytics.
- **Typed `dataLayer` Helper Module:** Add a small client-side helper (`src/lib/analytics.ts`) exposing `initAnalytics()` and typed `trackEvent()` that pushes structured events to `window.dataLayer` and fails silently if blocked or unavailable.
- **Lead & Contact Conversion Events:** Push the following custom events to `window.dataLayer`:
  - `cta_get_in_touch_click` (`{ event: 'cta_get_in_touch_click', location: 'header' | 'hero' }`)
  - `contact_email_click` (`{ event: 'contact_email_click' }`)
  - `contact_phone_click` (`{ event: 'contact_phone_click' }`)
  - `contact_form_submit_success` (`{ event: 'contact_form_submit_success' }`)
  - `contact_form_submit_error` (`{ event: 'contact_form_submit_error', reason: 'http_error' | 'network_error' }`)
- **Env Template & Step-by-Step GTM Setup Guide:** Document `PUBLIC_GTM_ID` (`GTM-KSCNNK`) in `.env.example` and add a complete GTM setup guide in `SETUP.md` (Cloudflare Pages variable setup, Data Layer variables `location` and `reason`, Custom Event triggers, GA4 tag forwarding, Tag Assistant verification, and publishing).
- **Out of Scope:** Direct `gtag.js` loading, cookie consent banners / Consent Mode v2 UI, UTM capture/forwarding to Slack, section-scroll or theme-toggle events.

## Capabilities

### New Capabilities
- `analytics`: Client-side Google Tag Manager (`gtm.js`) initialization gated by build-time configuration and production mode, plus non-blocking `dataLayer` lead and contact conversion event tracking.

### Modified Capabilities
<!-- None; existing marketing-landing and contact-intake behaviors remain unchanged aside from pushing optional dataLayer events. -->

## Impact

- **App Layout:** `src/routes/+layout.svelte` (call `initAnalytics()` on mount).
- **New Helper:** `src/lib/analytics.ts` (typed `dataLayer.push` wrapper, `gtm.js` bootstrap, and `Window.dataLayer` declaration).
- **Event Instrumentation:** `src/routes/+page.svelte` (click handlers on header/hero `Get in Touch` CTAs, `mailto:`/`tel:` links, and `#contact` form success/error paths).
- **Docs & Config:** `.env.example`, `SETUP.md`.
- **No backend or API changes:** `functions/api/contact.ts` and `POST /api/contact` remain untouched.
