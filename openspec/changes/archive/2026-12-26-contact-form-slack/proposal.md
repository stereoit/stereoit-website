# Proposal

## Why

The `#contact` Blueprints intake form is currently a client-side placeholder that displays `Blueprint Received` without sending submitted messages anywhere, so inquiries submitted through the site are silently lost. We need real delivery to Slack so the form becomes the primary way visitors can reach stereoIT while keeping hosting zero-ops on Cloudflare Pages.

## What Changes

- **New server-side contact endpoint**: Add a Cloudflare Pages Function (`functions/api/contact.ts`) handling `POST /api/contact`. It validates incoming JSON, checks a hidden honeypot field for spam, and forwards formatted submissions to a Slack Incoming Webhook using the `SLACK_WEBHOOK_URL` secret environment variable.
- **No email backend**: Do not add an email relay/provider for form delivery. The form + Slack is the primary contact channel.
- **Updated client form submission UX**: Update `#contact` in `src/routes/+page.svelte` to submit via `fetch('/api/contact', { method: 'POST', ... })` with a loading/disabled state, inline error handling (preserving user input on failure), and clearing form fields on success / reset.
- **Preserve direct contact links**: Keep the existing `mailto:info@stereoit.com` and `tel:+420776763478` links untouched for visitors who prefer direct contact.
- **Setup documentation**: Document the Slack Incoming Webhook setup and Cloudflare Pages secret configuration (`SLACK_WEBHOOK_URL` and local `.dev.vars`) in `SETUP.md`.
- **BREAKING (spec behavior)**: Replaces the current `contact-intake` requirement that form submission happen entirely client-side without issuing a network request.

## Capabilities

### New Capabilities

### Modified Capabilities
- `contact-intake`: Change submission behavior from client-side mock confirmation (no network request) to real `POST /api/contact` delivery via Slack Incoming Webhook, with loading state, error handling, honeypot spam protection, and clearing form fields on reset.

## Impact

- **New file**: `functions/api/contact.ts` (Cloudflare Pages Function; keeps `prerender = true` on all SvelteKit pages).
- **Modified files**:
  - `src/routes/+page.svelte` (contact form state, honeypot field, `fetch('/api/contact')`, loading/error UI, field reset).
  - `SETUP.md` (Slack app manifest/webhook instructions and exact Cloudflare Pages `Variables and Secrets` configuration steps).
- **Configuration / Secrets**: Requires `SLACK_WEBHOOK_URL` configured in Cloudflare Pages (`Workers & Pages` -> `stereoit-website` -> `Settings` -> `Variables and Secrets`). Never commit the webhook URL to git.
- **Dependencies**: No new npm packages required (uses native Web `fetch` and standard Cloudflare Pages Functions runtime).
