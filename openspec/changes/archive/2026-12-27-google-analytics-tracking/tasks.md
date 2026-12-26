# Tasks

## 1. GTM Helper & Layout Integration

- [x] 1.1 Create `src/lib/analytics.ts` with TypeScript declarations for `window.dataLayer`, `initAnalytics()` (gated by `!dev` and non-empty `PUBLIC_GTM_ID`, pushing `{ 'gtm.start': Date.now(), event: 'gtm.js' }`, guarding against duplicate script injection, and loading `https://www.googletagmanager.com/gtm.js?id=<ID>`), and typed `trackEvent()` pushing `cta_get_in_touch_click`, `contact_email_click`, `contact_phone_click`, `contact_form_submit_success`, and `contact_form_submit_error` to `window.dataLayer`; update `vite.config.ts` `envPrefix` only if needed for safe unset builds. Verify `npm run check` passes cleanly with `PUBLIC_GTM_ID` unset.
- [x] 1.2 Call `initAnalytics()` inside `onMount` in `src/routes/+layout.svelte` and verify via `npm run build` that no GTM script tag is injected when `PUBLIC_GTM_ID` is unset and that a build with `PUBLIC_GTM_ID=GTM-KSCNNK` injects `gtm.js?id=GTM-KSCNNK` and pushes `gtm.start` in production preview with zero console errors.

## 2. Lead & Contact Event Instrumentation

- [x] 2.1 Wire `trackEvent('cta_get_in_touch_click', { location: 'header' | 'hero' })` on the header and hero `Get in Touch` links, `contact_email_click` on `mailto:info@stereoit.com`, and `contact_phone_click` on `tel:+420776763478` in `src/routes/+page.svelte`; verify in browser preview that clicking each element pushes the expected object to `window.dataLayer` and preserves normal navigation.
- [x] 2.2 Wire `trackEvent('contact_form_submit_success')` on HTTP 200 and `trackEvent('contact_form_submit_error', { reason: 'http_error' | 'network_error' })` on failure paths inside `handleFormSubmit` in `src/routes/+page.svelte` without sending any form PII (`name`, `email`, `description`); verify error event emission in browser preview against the static preview server and confirm zero runtime errors when `window.dataLayer` is unset/blocked.

## 3. Environment & Step-by-Step GTM Documentation

- [x] 3.1 Document `PUBLIC_GTM_ID=GTM-KSCNNK` in `.env.example` and add a **Google Tag Manager (`GTM-KSCNNK`) & GA4 Setup** section to `SETUP.md` covering Cloudflare Pages env var setup, GA4 Google Tag check (avoid duplicate tags), Data Layer variables (`location`, `reason`), Custom Event triggers for all 5 events, GA4 Event tags, Tag Assistant preview testing, and publishing. Verify event and variable names match `src/lib/analytics.ts`.

## 4. End-to-End Verification

- [x] 4.1 Run `npm run check && npm run build` with `PUBLIC_GTM_ID` unset and verify a clean zero-error static build; then verify a production build with `PUBLIC_GTM_ID=GTM-KSCNNK` initializes `dataLayer`, loads `gtm.js`, and records events cleanly in `npm run preview`.

## Workflow follow-up

- Add `PUBLIC_GTM_ID` = `GTM-KSCNNK` in Cloudflare Pages -> Settings -> Variables and Secrets (Production) and redeploy.
- Complete the GTM dashboard setup (variables, Custom Event triggers, GA4 Event tags), verify in GTM Tag Assistant, and publish the container.
- Archive `google-analytics-tracking` once verified so `openspec/specs/analytics/spec.md` is created.
