# Design

## Context

The stereoIT website is a statically prerendered SvelteKit 5 app deployed on Cloudflare Pages (`@sveltejs/adapter-static`). `src/routes/+layout.svelte` wraps all routes, and `src/routes/+page.svelte` hosts the public landing page CTAs, direct contact links, and Slack-backed `#contact` form. StereoIT already has Google Tag Manager container **`GTM-KSCNNK`** configured for `www.stereoit.com`. See `proposal.md` for motivation and selected scope (standard GTM without a consent banner, lead/contact events only).

## Goals / Non-Goals

**Goals:**
- Load GTM (`GTM-KSCNNK` via `PUBLIC_GTM_ID`) cleanly using the official `gtm.start` + `dataLayer` bootstrap without double-loading GA4 `gtag.js`.
- Never break local builds when `PUBLIC_GTM_ID` is unset.
- Isolate all `dataLayer` writes inside `src/lib/analytics.ts` with typed event names and parameters and zero form PII.
- Provide clear, actionable GTM setup instructions in `SETUP.md` so the user can wire Custom Event triggers to GA4 in the GTM dashboard.

**Non-Goals:**
- Direct `gtag.js` script loading (handled inside GTM).
- Cookie consent banner or Consent Mode v2 UI (user selected standard tracking without a banner).
- UTM parameter persistence or forwarding to `POST /api/contact` / Slack.
- Section-visibility, scroll-depth, or theme-toggle events.
- Modifying `functions/api/contact.ts` or backend API contracts.

## Decisions

### 1. Official GTM Bootstrap Instead of Mixed `gtag()` Snippet
- **Choice:** In `initAnalytics()`, initialize `window.dataLayer = window.dataLayer || []`, push `{ 'gtm.start': Date.now(), event: 'gtm.js' }`, and append `<script async src="https://www.googletagmanager.com/gtm.js?id=${gtmId}">` to `document.head` once (guarded against duplicate injection).
- **Alternative considered:** Loading `gtm.js` with `function gtag(){dataLayer.push(arguments);}` and `gtag('js', new Date())` (from the snippet pasted in chat) or loading `gtag.js` alongside GTM.
- **Rationale:** Mixing `gtm.js` with `gtag('js', ...)` omits the required `gtm.start` event, which breaks GTM's built-in Initialization / Page View triggers. Loading both `gtm.js` and `gtag.js` would double-count pageviews and events.

### 2. Safe Build-Time Container ID (`PUBLIC_GTM_ID`)
- **Choice:** Read `PUBLIC_GTM_ID` via `env` namespace import from `$env/static/public` (or `import.meta.env.PUBLIC_GTM_ID` with `envPrefix: ['VITE_', 'PUBLIC_']` in `vite.config.ts` if SvelteKit rejects an unset key). Trim and gate on `!dev`.
- **Alternative considered:** Hardcoding `GTM-KSCNNK` directly in source code.
- **Rationale:** Env-driven configuration keeps dev/staging previews separate from production analytics and lets the container ID be changed in Cloudflare Pages without a code edit.

### 3. Typed `dataLayer.push()` Event Wrapper (`src/lib/analytics.ts`)
- **Choice:** Define a typed map of the five events (`cta_get_in_touch_click`, `contact_email_click`, `contact_phone_click`, `contact_form_submit_success`, `contact_form_submit_error`) and export `trackEvent()`, guarding `typeof window !== 'undefined'`, `!dev`, and `Array.isArray(window.dataLayer)`.
- **Alternative considered:** Calling `window.dataLayer.push(...)` inline inside Svelte templates.
- **Rationale:** Prevents event-name typos, guarantees zero PII (`name`, `email`, `description`) ever reaches GTM, and keeps components clean.

### 4. Skip `<noscript>` GTM Iframe Fallback
- **Choice:** Rely on the async JS GTM bootstrap only.
- **Rationale:** This is a SvelteKit client-rendered/hydrated interactive landing page whose form submission already requires JavaScript; omitting a hardcoded iframe avoids leaking a static container ID in `src/app.html` when `PUBLIC_GTM_ID` is unset or in dev mode.

## Risks / Trade-offs

- **Ad blockers / privacy browsers blocking `gtm.js`:** Real-world lead counts in GA4 will be lower than Slack submissions. → **Mitigation:** Treat Slack as the source of truth for inquiries and GA4/GTM for channel and trend reporting; `trackEvent` degrades silently.
- **Missing GTM triggers inside the GTM UI:** Events pushed to `window.dataLayer` won't reach GA4 until corresponding Custom Event triggers and GA4 Event tags are configured and published in `GTM-KSCNNK`. → **Mitigation:** Document exact variable, trigger, and tag names step-by-step in `SETUP.md` (and verify via GTM Preview / Tag Assistant).
- **EU/GDPR compliance responsibility:** Standard GTM fires tags immediately without a consent banner. → **Mitigation:** Confirmed explicitly by the user during scoping; Consent Mode v2 defaults can be added inside `initAnalytics()` later if required.
