# analytics Specification

## Purpose

Defines client-side Google Tag Manager (GTM) initialization, environment gating, and non-blocking `dataLayer` lead and contact conversion event tracking across the stereoIT website.

## Requirements

### Requirement: Production-only GTM initialization
The website SHALL initialize `window.dataLayer`, push the `gtm.start` event, and load `https://www.googletagmanager.com/gtm.js?id=<ID>` only in production builds when `PUBLIC_GTM_ID` is a non-empty string, without loading `gtag.js` directly or rendering a cookie/consent banner.

#### Scenario: Production build with GTM container ID configured
- **WHEN** the production site loads with a non-empty `PUBLIC_GTM_ID` (such as `GTM-KSCNNK`)
- **THEN** `window.dataLayer` receives `{ 'gtm.start': <timestamp>, event: 'gtm.js' }`, the document head includes `https://www.googletagmanager.com/gtm.js?id=<ID>`, no direct `gtag.js` script is loaded, and no consent banner is rendered.

#### Scenario: Development mode or missing GTM container ID
- **WHEN** the site runs in development mode or is built without `PUBLIC_GTM_ID`
- **THEN** no Google Tag Manager script tag is injected and the site renders and functions normally.

### Requirement: Non-blocking dataLayer event helper
Analytics event emission SHALL be a safe no-op in development mode or when `window.dataLayer` is unavailable or blocked by client extensions, ensuring tracking failures never interrupt navigation or form submission.

#### Scenario: Ad blocker or disabled analytics
- **WHEN** a visitor triggers a tracked interaction while analytics is disabled or blocked
- **THEN** no runtime error is thrown and the navigation or form submission proceeds normally.

### Requirement: Lead CTA click tracking
The landing page SHALL push a `cta_get_in_touch_click` event containing a `location` parameter (`header` or `hero`) to `window.dataLayer` when a visitor clicks a `Get in Touch` navigation button.

#### Scenario: Visitor clicks header Get in Touch CTA
- **WHEN** a visitor clicks the header `Get in Touch` link
- **THEN** the site pushes `{ event: "cta_get_in_touch_click", location: "header" }` to `window.dataLayer` and scrolls to `#contact`.

#### Scenario: Visitor clicks hero Get in Touch CTA
- **WHEN** a visitor clicks the hero `Get in Touch` link
- **THEN** the site pushes `{ event: "cta_get_in_touch_click", location: "hero" }` to `window.dataLayer` and scrolls to `#contact`.

### Requirement: Direct contact link tracking
The `#contact` section SHALL push `contact_email_click` to `window.dataLayer` when a visitor clicks `mailto:info@stereoit.com` and `contact_phone_click` when a visitor clicks `tel:+420776763478`.

#### Scenario: Visitor clicks direct email link
- **WHEN** a visitor clicks the email link in `#contact`
- **THEN** the site pushes `{ event: "contact_email_click" }` to `window.dataLayer` without preventing the `mailto:` navigation.

#### Scenario: Visitor clicks direct phone link
- **WHEN** a visitor clicks the phone link in `#contact`
- **THEN** the site pushes `{ event: "contact_phone_click" }` to `window.dataLayer` without preventing the `tel:` navigation.

### Requirement: Contact form outcome tracking
The `#contact` intake form SHALL push `contact_form_submit_success` to `window.dataLayer` when `POST /api/contact` returns HTTP 200 and `contact_form_submit_error` with a `reason` parameter (`http_error` or `network_error`) when submission fails, without including any form PII.

#### Scenario: Form submission succeeds
- **WHEN** a visitor submits valid contact details and `POST /api/contact` returns HTTP 200
- **THEN** the site pushes `{ event: "contact_form_submit_success" }` to `window.dataLayer` and transitions to `Message Received`.

#### Scenario: Form submission fails with HTTP error
- **WHEN** `POST /api/contact` returns a non-OK HTTP status
- **THEN** the site pushes `{ event: "contact_form_submit_error", reason: "http_error" }` to `window.dataLayer` and displays the inline error message.

#### Scenario: Form submission fails with network error
- **WHEN** the `fetch('/api/contact')` request rejects
- **THEN** the site pushes `{ event: "contact_form_submit_error", reason: "network_error" }` to `window.dataLayer` and displays the inline error message.
