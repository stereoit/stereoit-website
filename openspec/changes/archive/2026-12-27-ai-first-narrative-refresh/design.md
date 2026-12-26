# Design

## Context

The stereoIT landing page (`src/routes/+page.svelte`) is a statically prerendered SvelteKit 5 page styled with Tailwind CSS and semantic theme CSS custom properties (`option-b` Terracotta light default, `option-a` Dark Sage dark, plus `system` auto). See `proposal.md` for narrative motivation.

Currently, all three narrative infographics (`INFOGRAPHIC_01`, `INFOGRAPHIC_02`, `INFOGRAPHIC_03`) are constrained inside `lg:col-span-5` with `max-w-md` (`448px`), fixed compact dimensions (`w-64 h-64`, `h-28` tiles, `h-56` chart), and sub-10px micro-labels (`text-[7px]`–`text-[9px]`), making them look undersized and hard to read on desktop displays. The contact form posts `{ name, email, description, website }` to Cloudflare Pages Function `functions/api/contact.ts`, which forwards a Block Kit message to `SLACK_WEBHOOK_URL`.

An existing Stitch project (`projects/10079168420497535682`, **"stereoIT Design System"**) already holds the Option B palette (`#FAF9F6` Alabaster, `#A76D53` Terracotta, Playfair Display / Space Grotesk / Inter / JetBrains Mono).

## Goals / Non-Goals

**Goals:**
- Use Stitch MCP (`projects/10079168420497535682`) to design and iterate upgraded, executive-scale visuals for the hero preview and `INFOGRAPHIC_01`–`INFOGRAPHIC_03` before translating them into Svelte/Tailwind/SVG.
- Expand desktop infographic real estate and legibility so every visual reads cleanly at desktop distance while staying responsive on mobile.
- Preserve full multi-theme compatibility (`AUTO`, `DARK SAGE`, `TERRACOTTA`) using existing CSS tokens (`bg-card-bg`, `border-border-grid`, `text-text-main`, `text-text-body`, `bg-primary`, `text-on-primary`, `var(--token-color-primary)`).
- Keep `POST /api/contact` JSON payload fields (`name`, `email`, `description`, `website`) backward-compatible while updating UI and Slack copy to `Get in Touch` / `New Contact Inquiry`.

**Non-Goals:**
- Introducing Google Analytics (GA4), event tracking, UTM capture, or cookie consent banners (deferred to a dedicated follow-up change).
- Changing the theme system, `/storybook` route architecture, or Cloudflare Pages static delivery setup.
- Adding a third capability card or altering the `POST /api/contact` API contract.

## Decisions

### 1. Visual Design via Stitch MCP First, Tokenized Svelte/SVG Implementation Second
- **Choice:** Generate upgraded desktop visual concepts in the existing Stitch project `projects/10079168420497535682` (`generate_screen_from_text` / `generate_variants`) for the hero AI engineering pipeline card and the three enlarged infographics, review the generated layout/hierarchy, and implement the final visuals as native Svelte + Tailwind + inline SVG using stereoIT's semantic theme tokens.
- **Alternative considered:** Embedding static raster screenshots exported from Stitch.
- **Rationale:** Native SVG + semantic CSS tokens stay razor-sharp at any DPI, adapt automatically across Terracotta (`option-b`) and Dark Sage (`option-a`) themes, and add zero external asset weight.

### 2. Desktop Grid Rebalance & Typography Floor for Infographics
- **Choice:** Rebalance infographic sections on `lg` viewports from `7 / 5` (`max-w-md`) to `6 / 6` (or `5 / 7` where the diagram benefits from extra width) with `max-w-xl` / `w-full` cards, larger SVG viewBoxes and container heights (`~360–384px` triangle for `INFOGRAPHIC_01`, `h-40` rooms + `w-24 h-24` center badge for `INFOGRAPHIC_02`, `h-72`/`h-80` chart for `INFOGRAPHIC_03`), and a minimum `11px`–`12px` (`text-[11px]`/`text-xs`) floor for primary diagram labels and callouts.
- **Alternative considered:** Scaling existing diagrams via CSS `transform: scale(...)`.
- **Rationale:** CSS scaling causes blurry borders, awkward layout spacing, and mobile overflow. Native responsive sizing preserves crisp 1px architectural lines and clean stacking below `lg`.

### 3. Preserve `POST /api/contact` Field Names While Updating Copy
- **Choice:** Keep JSON payload keys (`name`, `email`, `description`, `website`) unchanged and update only user-facing labels/messages in `src/routes/+page.svelte` and the Slack header/fallback text in `functions/api/contact.ts` (`New Contact Inquiry`).
- **Alternative considered:** Renaming `description` to `message` across frontend and backend.
- **Rationale:** Zero risk of client/server mismatch during deployment and keeps the change tightly scoped to narrative and copy.

### 4. Section 03 & 04 Narrative Anchors
- **Choice:** Keep `#architecture` anchor for Section 03 (Spec-Driven Development) so existing bookmarks and nav links keep working cleanly; replace Section 04 (Team Chemistry) in place with Senior Leverage & ROI (retaining `INFOGRAPHIC_03` with updated Vibe Coding vs. Curated Spec-Driven Engineering curves). Update `<title>` in `src/app.html` to remove `Cohesive Teams`.
- **Alternative considered:** Removing Section 04 entirely and dropping `INFOGRAPHIC_03`.
- **Rationale:** The cost-vs-time ROI chart is one of the strongest executive persuasion tools on the page once reframed around Vibe Coding vs. Curated AI Engineering.

## Risks / Trade-offs

- **Stitch visual drift from dark theme (`option-a`):** Stitch screens are generated against the light Option B design system, so hardcoded light colors could break contrast in Dark Sage mode. → **Mitigation:** Translate Stitch layout/geometry using only semantic CSS theme classes and `var(--token-color-*)` tokens, then verify all three footer theme modes (`AUTO`, `DARK SAGE`, `TERRACOTTA`).
- **Larger desktop infographics overflowing narrow viewports:** Enlarged SVG/positioned labels can clip on 320px–390px mobile screens. → **Mitigation:** Use responsive SVG `viewBox` + percentage/flex positioning and breakpoint-scoped heights (`h-64 sm:h-72 lg:h-80`) rather than fixed pixel offsets that assume desktop width.
- **Editorial tone balance (AI-first vs. enterprise trust):** Overly aggressive AI buzzwords can alienate Big 4 / C-level evaluators. → **Mitigation:** Anchor every AI claim in concrete engineering mechanisms (specification, context, harness, verification) and 2010+ architectural heritage.
