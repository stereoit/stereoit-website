# Design

## Context

See `proposal.md` for motivation and scope.

The site is a SvelteKit static app (`@sveltejs/adapter-static`, `export const prerender = true` in `src/routes/+layout.ts`) deployed to **Cloudflare Pages** (`stereoit-website`) via GitHub Actions (`.github/workflows/deploy.yml`). Currently, `#contact` in `src/routes/+page.svelte` handles submission purely client-side and discards the message.

Cloudflare Pages automatically compiles and serves files placed in `functions/` as edge endpoints alongside the static `build/` output, allowing us to add `POST /api/contact` without changing the static prerendering setup or introducing a separate server.

## Goals / Non-Goals

**Goals:**
- Deliver `#contact` form submissions to a Slack channel using an Incoming Webhook.
- Keep `SLACK_WEBHOOK_URL` strictly server-side (never bundled into client JS or committed to git).
- Keep all SvelteKit routes fully prerendered (`prerender = true`).
- Provide basic bot protection (hidden honeypot field) and clear user feedback (loading, success with cleared fields, inline error preserving input).
- Document exact Slack + Cloudflare Pages secret setup steps in `SETUP.md`.

**Non-Goals:**
- No email relay/backend for form submissions (direct `mailto:` and `tel:` links remain unchanged).
- No database or persistent inquiry storage beyond the Slack channel.
- No Signal or Telegram integration in this change (can be added later as additional targets in `functions/api/contact.ts`).
- No Cloudflare Turnstile in this initial iteration (deferred unless spam appears).

## Decisions

### 1. Cloudflare Pages Function (`functions/api/contact.ts`) instead of SvelteKit server routes or a separate Worker
- **Why**: Keeps `prerender = true` and `@sveltejs/adapter-static` intact. Zero extra deployment pipeline—Wrangler deploys `functions/` automatically together with `build/`.
- **Alternative considered**: Switching to `@sveltejs/adapter-cloudflare` would change the existing build output and CI/CD contract (`static-delivery`). A standalone Worker adds a second deployment, CORS config, and separate routing.

### 2. Slack Incoming Webhook over Bot Token API
- **Why**: Only requires a single secret (`SLACK_WEBHOOK_URL`) and a single `POST` request with native `fetch`—no extra SDK, no OAuth token management at runtime.
- **Alternative considered**: `chat.postMessage` with a bot token (`xoxb-...`) requires managing both token and channel ID with no benefit for one-way lead notifications.

### 3. Request contract & validation
- `POST /api/contact` expects JSON:
  ```json
  {
    "name": "string (required, trimmed, 1..200 chars)",
    "email": "string (required, trimmed, basic email check, <= 320 chars)",
    "description": "string (optional, trimmed, <= 5000 chars)",
    "website": "string (optional honeypot; must be empty)"
  }
  ```
- Non-POST methods: handled by exporting `onRequestPost` (Cloudflare Pages automatically returns 405 for other methods).
- Honeypot triggered (`website` non-empty): return `200 { ok: true }` silently without calling Slack.
- Validation error: return `400 { error: "..." }`.
- Missing `env.SLACK_WEBHOOK_URL`: return `500 { error: "Contact service is not configured." }`.
- Slack webhook non-OK or fetch error: return `502 { error: "Failed to deliver message." }`.
- Success: return `200 { ok: true }`.

### 4. Secret configuration in Cloudflare Pages (and local dev)
- **Production / Preview (Cloudflare Dashboard):**
  1. Go to `dash.cloudflare.com` -> **Workers & Pages** -> select **`stereoit-website`**.
  2. Open **Settings** -> **Variables and Secrets**.
  3. Under **Production** (and optionally **Preview**), click **+ Add**:
     - **Type**: **Secret** (encrypted, never shown again in plain text)
     - **Variable name**: `SLACK_WEBHOOK_URL`
     - **Value**: your regenerated `https://hooks.slack.com/services/...` URL
  4. Click **Deploy** / **Save** (Cloudflare Pages applies new secrets on the next deployment—trigger a redeploy or push to `main` after saving).
- **Local testing (optional):** Create a gitignored `.dev.vars` file in the repo root with `SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...` and run `npx wrangler pages dev build`.

### 5. Slack payload format
- Use simple Slack Block Kit (`blocks` with header + fields for Name/Email + section for Description) plus a plain-text `text` fallback so notifications look good on mobile/desktop.
- Escape Slack mrkdwn special chars (`&`, `<`, `>`) in user-supplied text to prevent unintended links/mentions/formatting injection.

### 6. Client UX (`src/routes/+page.svelte`)
- Track `formSubmitting` (`$state(false)`) and `formError` (`$state('')`), plus honeypot `formWebsite` (`$state('')`) bound to a visually hidden, `tabindex="-1"`, `autocomplete="off"`, `aria-hidden="true"` input.
- On submit: prevent default, clear `formError`, set `formSubmitting = true`, `POST /api/contact`.
- On 200 OK: set `formSubmitted = true`, clear `formName`, `formEmail`, `formDesc`, `formWebsite`.
- On error: set a helpful `formError` message (mentioning they can retry or use `info@stereoit.com`) and keep entered values intact.
- Always reset `formSubmitting = false` in `finally`.

## Risks / Trade-offs

- **[Risk] Public endpoint spam/abuse** → Mitigation: Hidden honeypot field stops basic bots. If spam appears later, add Cloudflare Turnstile verification in `functions/api/contact.ts` and the form.
- **[Risk] Missing secret in Cloudflare Pages after deploy** → Mitigation: Endpoint fails safely with HTTP 500 (never leaks details) and client displays a clear fallback message pointing to `info@stereoit.com`. `SETUP.md` documents the exact dashboard path and reminds to redeploy after adding the secret.
- **[Risk] Slack outage drops an inquiry** → Mitigation: Non-OK Slack response returns HTTP 502 so the visitor sees an error, keeps their text, and can retry or use the published email/phone links.
- **[Risk] Previously pasted webhook URL** → Mitigation: User has already regenerated the URL; code and docs only reference the `SLACK_WEBHOOK_URL` env var name.

## Migration Plan

1. Add `functions/api/contact.ts`, update `src/routes/+page.svelte`, and update `SETUP.md`.
2. Ensure `.dev.vars` is covered by `.gitignore`.
3. Add `SLACK_WEBHOOK_URL` as a Secret in Cloudflare Pages (`Workers & Pages` -> `stereoit-website` -> `Settings` -> `Variables and Secrets`).
4. Push to `main` (GitHub Actions deploys `build/` and Cloudflare Pages bundles `functions/`).
5. Submit a test inquiry on the live site and verify the Slack message arrives.
6. **Rollback**: Revert the commit and push to `main` (or delete the `SLACK_WEBHOOK_URL` secret).
