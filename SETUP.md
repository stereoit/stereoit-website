# stereoIT s.r.o. — Infrastructure & Deployment Setup Guide

Follow these steps to configure your deployment pipelines and developer environments.

## 1. GitHub Repository Connection
Every commit on `main` will trigger an automated build. To connect your local environment to GitHub:
```bash
# 1. Initialize local repository
git init

# 2. Add files
git add .
git commit -m "chore: initial project blueprints"

# 3. Create GitHub repo (ensure GitHub CLI 'gh' is authenticated)
gh repo create stereoit-website --private --source=. --remote=origin --push
```

## 2. Cloudflare Pages & CDN Deployment
Cloudflare Pages hosts our static site globally. To link your GitHub repo:

1. **Sign in** to your [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Navigate to **Workers & Pages** -> **Create application** -> **Pages** -> **Connect to Git**.
3. Authorize your GitHub account and select the `stereoit-website` repository.
4. Set up the **Build configuration**:
   - **Framework preset**: `SvelteKit`
   - **Build command**: `npm run build` or `bun run build`
   - **Build output directory**: `.svelte-kit/cloudflare` (or `build` if using `@sveltejs/adapter-static`)
5. Click **Save and Deploy**. Every subsequent push to GitHub will automatically compile and publish the site.

### CDN Image Optimization & Edge Caching
To serve graphics and screenshots dynamically:
- Store visual assets in the `/static` folder (e.g. `/static/images/hero-grid.svg`).
- Cloudflare globally caches these assets at the edge. To maximize speed:
  - Turn on **Cloudflare Polish** (under speed settings) to automatically compress and convert images to AVIF or WebP on the fly.
  - For advanced programmatic delivery, use **Cloudflare Images** mapped to your custom domain.

## 3. Google Stitch MCP Config in Opencode
To enable your AI agent to utilize Google Stitch to create designs and screens directly inside the CLI:

### Step A: Obtain Your Google Stitch API Key
1. Sign in to your account at [stitch.withgoogle.com](https://stitch.withgoogle.com).
2. Go to [stitch.withgoogle.com/settings](https://stitch.withgoogle.com/settings) and generate an API key.

### Step B: Configure Opencode
Add the Stitch MCP server to your global config file `~/.opencode/opencode.json` (inside the `"mcp"` block):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "stitch": {
      "type": "remote",
      "url": "https://stitch.googleapis.com/mcp",
      "enabled": true,
      "headers": {
        "X-Goog-Api-Key": "YOUR_GOOGLE_STITCH_API_KEY"
      }
    }
  }
}
```
Replace `YOUR_GOOGLE_STITCH_API_KEY` with your actual Stitch API key.

### Stitch Project Resource Info
*   **Project Title**: stereoIT
*   **Project ID**: `12396157723984667173`
*   **Resource Format**: `projects/12396157723984667173`

### Step C: Optional Stitch Kit Setup
To install 35 specialized design-to-code skills (including Svelte 5 and shadcn converters):
```bash
npx @booplex/stitch-kit
```

## 4. Contact Form Delivery (Slack + Cloudflare Pages)

The `#contact` form submits to `POST /api/contact` (`functions/api/contact.ts`), a Cloudflare Pages Function that forwards validated submissions to a Slack Incoming Webhook. No email backend is used; existing `mailto:info@stereoit.com` and `tel:+420776763478` links remain available for direct contact.

### A. Create the Slack App & Incoming Webhook
1. Go to [api.slack.com/apps](https://api.slack.com/apps) and click **Create New App** -> **From a manifest**.
2. Select your Slack workspace, switch to the **YAML** tab, and paste:
   ```yaml
   display_information:
     name: stereoIT Website
     description: Delivers website contact form submissions to Slack.
     background_color: "#0f172a"
   features:
     bot_user:
       display_name: stereoIT Website
       always_online: false
   oauth_config:
     scopes:
       bot:
         - incoming-webhook
   settings:
     org_deploy_enabled: false
     socket_mode_enabled: false
     token_rotation_enabled: false
   ```
3. After clicking **Create**, open **Incoming Webhooks** in the left sidebar.
4. Click **Add New Webhook to Workspace**, pick the target channel, and click **Allow**.
5. Copy the generated webhook URL (`https://hooks.slack.com/services/...`). Never commit it to git.

### B. Configure `SLACK_WEBHOOK_URL` in Cloudflare Pages
1. Open [dash.cloudflare.com](https://dash.cloudflare.com/) -> **Workers & Pages** -> **`stereoit-website`**.
2. Go to **Settings** -> **Variables and Secrets**.
3. Under **Production** (and optionally **Preview**), click **+ Add**:
   - **Type**: `Secret`
   - **Variable name**: `SLACK_WEBHOOK_URL`
   - **Value**: your Slack Incoming Webhook URL
4. Click **Save**.
5. Trigger a **redeploy** (or push to `main`) so Cloudflare Pages applies the new secret to the live deployment.

### C. Local Testing on Your Laptop
`npx wrangler pages dev` reads **`.dev.vars`** (not `.env`). Create a gitignored `.dev.vars` file in the repository root:
```env
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...
```
Then build and run the local Cloudflare Pages runtime:
```bash
npm run build
npx wrangler pages dev build
```
Open `http://localhost:8788/#contact` to test the form end-to-end against Slack. (Alternatively, pass `--env-file .env` to `npx wrangler pages dev build` if you store the secret in `.env`.)

## 5. Google Tag Manager (`GTM-KSCNNK`) & GA4 Setup

Tracking runs through Google Tag Manager (**`GTM-KSCNNK`**) using the official `gtm.start` + `dataLayer` bootstrap in `src/lib/analytics.ts`. Do **not** add a direct GA4 `gtag.js` script to the website—GTM loads GA4 so pageviews and events are never double-counted.

### A. Configure `PUBLIC_GTM_ID` in Cloudflare Pages
1. Open [dash.cloudflare.com](https://dash.cloudflare.com/) -> **Workers & Pages** -> **`stereoit-website`**.
2. Go to **Settings** -> **Variables and Secrets**.
3. Under **Production** (leave **Preview** unset if you don't want staging traffic in GA4), click **+ Add**:
   - **Type**: `Plaintext` (GTM container IDs are public)
   - **Variable name**: `PUBLIC_GTM_ID`
   - **Value**: `GTM-KSCNNK`
4. Click **Save** and trigger a **redeploy** (or push to `main`). Because `PUBLIC_GTM_ID` is read at build time, changes only apply after a fresh build.

Local development (`npm run dev`) and builds without `PUBLIC_GTM_ID` automatically skip loading GTM and treat `trackEvent(...)` calls as safe no-ops.

### B. Verify Your GA4 Google Tag Inside GTM
1. Open [tagmanager.google.com](https://tagmanager.google.com/) and select container **`GTM-KSCNNK`**.
2. Under **Tags**, confirm you have a **Google Tag** pointing to your GA4 Measurement ID (`G-XXXXXXXXXX`) with trigger **Initialization - All Pages** (or **All Pages**).
3. Ensure there is only **one** GA4 configuration / Google Tag firing per page load.

### C. Create Data Layer Variables
Under **Variables** -> **User-Defined Variables** -> **New** -> **Data Layer Variable** (Version 2), create:
| Variable Name | Data Layer Variable Name | Used By |
| --- | --- | --- |
| `DLV - location` | `location` | `cta_get_in_touch_click` (`header` or `hero`) |
| `DLV - reason` | `reason` | `contact_form_submit_error` (`http_error` or `network_error`) |

### D. Create Custom Event Triggers
Under **Triggers** -> **New** -> **Custom Event**, create one trigger per event pushed by `src/lib/analytics.ts`:
| Trigger Name | Event Name (exact) |
| --- | --- |
| `CE - cta_get_in_touch_click` | `cta_get_in_touch_click` |
| `CE - contact_email_click` | `contact_email_click` |
| `CE - contact_phone_click` | `contact_phone_click` |
| `CE - contact_form_submit_success` | `contact_form_submit_success` |
| `CE - contact_form_submit_error` | `contact_form_submit_error` |

### E. Create GA4 Event Tags
Under **Tags** -> **New** -> **Google Analytics: GA4 Event**, link each tag to your GA4 Measurement ID (`G-XXXXXXXXXX`):
| Tag Name | Event Name | Event Parameters | Trigger |
| --- | --- | --- | --- |
| `GA4 - CTA Get in Touch` | `cta_get_in_touch_click` | `location` = `{{DLV - location}}` | `CE - cta_get_in_touch_click` |
| `GA4 - Contact Email Click` | `contact_email_click` | _(none)_ | `CE - contact_email_click` |
| `GA4 - Contact Phone Click` | `contact_phone_click` | _(none)_ | `CE - contact_phone_click` |
| `GA4 - Contact Form Success` | `contact_form_submit_success` | _(none)_ | `CE - contact_form_submit_success` |
| `GA4 - Contact Form Error` | `contact_form_submit_error` | `reason` = `{{DLV - reason}}` | `CE - contact_form_submit_error` |

*(No personal data such as `name`, `email`, or message text is ever sent to `dataLayer` or GA4.)*

### F. Test with Tag Assistant & Publish
1. Click **Preview** in GTM, enter `https://www.stereoit.com` (after deploying with `PUBLIC_GTM_ID=GTM-KSCNNK`), and click **Connect**.
2. Click the header & hero **Get in Touch** buttons, hover/click the email & phone links, and submit the contact form.
3. Confirm each custom event appears in Tag Assistant's left timeline and fires its matching GA4 Event tag (and appears in GA4 **Admin -> DebugView**).
4. Once verified, click **Submit** -> **Publish** in GTM so changes go live for all visitors.
5. *(Recommended in GA4)* Under **Admin -> Events**, toggle **Mark as key event** on `contact_form_submit_success` (and optionally `contact_email_click` / `contact_phone_click`) so conversions show up in reports and Google Ads imports.
