# Tasks

## 1. Contact Endpoint (`functions/api/contact.ts`)

- [x] 1.1 Create `functions/api/contact.ts` exporting `onRequestPost` that parses JSON, checks the `website` honeypot (silent HTTP 200 without calling Slack), validates required `name` (1..200 chars), `email` format (<= 320 chars), and optional `description` (<= 5000 chars), escapes Slack mrkdwn special chars, posts Block Kit payload + text fallback to `env.SLACK_WEBHOOK_URL`, and returns HTTP 200/400/500/502 without leaking secrets. Verify with `npm run check` / TypeScript compilation (and check handler behavior for invalid JSON, missing fields, honeypot, missing secret, and valid payload).
- [x] 1.2 Ensure `.dev.vars` is ignored in `.gitignore` (add it if missing) and verify with `git check-ignore .dev.vars`.

## 2. Contact Form UI (`src/routes/+page.svelte`)

- [x] 2.1 Update the `#contact` form in `src/routes/+page.svelte` to add `formSubmitting`, `formError`, and a visually hidden honeypot input (`formWebsite` with `tabindex="-1"`, `autocomplete="off"`, `aria-hidden="true"`), submit via `fetch('/api/contact', { method: 'POST', ... })`, disable the submit button while in flight, show an inline error preserving input values on failure, and clear all fields on success / `Submit Another Blueprint`. Keep `mailto:info@stereoit.com` and `tel:+420776763478` links untouched. Verify visually/interactively and via `npm run check`.

## 3. Documentation (`SETUP.md`)

- [x] 3.1 Update `SETUP.md` with a Contact Form (Slack + Cloudflare Pages) section containing the Slack app YAML manifest, webhook creation steps, exact Cloudflare Pages secret path (**Workers & Pages** -> `stereoit-website` -> **Settings** -> **Variables and Secrets** -> Secret `SLACK_WEBHOOK_URL`, noting redeploy is required), and local `.dev.vars` testing instructions. Verify no real webhook URL is included in `SETUP.md`.

## 4. Verification & Live Check

- [x] 4.1 Run `npm run check` and `npm run build` and verify both succeed with zero errors and static output under `build/` remains intact (`prerender = true`).
- [x] 4.2 After `SLACK_WEBHOOK_URL` is configured in Cloudflare Pages and deployed, submit a test message through the live `#contact` form and verify it arrives in the target Slack channel, while also verifying `mailto:` and `tel:` links still work.

## Workflow follow-up

- Archive `contact-form-slack` after live verification is complete.
