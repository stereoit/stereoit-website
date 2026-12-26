# Tasks

## 1. Visual Design with Stitch MCP

- [x] 1.1 Use Stitch MCP on project `projects/10079168420497535682` (`stereoIT Design System`) to generate desktop visual concepts for the upgraded Hero AI Engineering Pipeline preview and enlarged `INFOGRAPHIC_01` (AI Paradox Triangle), `INFOGRAPHIC_02` (Spec-Driven 4-Pillar Floorplan), and `INFOGRAPHIC_03` (Vibe Coding vs. Curated Spec-Driven ROI Graph), and verify the generated screens are saved in the Stitch project and reviewed for executive clarity and Option B aesthetic alignment.

## 2. AI-First Narrative & Metadata Updates

- [x] 2.1 Update `src/app.html` `<title>` and `src/routes/+page.svelte` sticky header, hero (`EST. 2010 // PRAGUE` heritage badge, AI-first C-level headline/copy, `Get in Touch` CTA, and Stitch-guided AI Engineering Pipeline preview), and footer subtitle so all legacy `2024` / `Craftsmen` / `Cohesive Teams` references are replaced; verify with `npm run check` and grep check for removed phrases.
- [x] 2.2 Update Section 01 (`#philosophy` — AI-era Fast/Good/Cheap narrative), Section 02 (`#capabilities` — 2 Greenfield & Brownfield AI-engineering capability cards), Section 03 (`#architecture` — Spec-Driven Development thesis retaining the Robert C. Martin quote and lasting software engineering foundations), and replace Section 04 (Team Chemistry) with Senior Leverage & ROI in `src/routes/+page.svelte`; verify `npm run check` passes cleanly.

## 3. Enlarged Desktop Infographics Implementation

- [x] 3.1 Implement the enlarged, Stitch-guided responsive `INFOGRAPHIC_01` (`Vibe-Coded Debt` / `The Myth` / `Curated AI Engineering`), `INFOGRAPHIC_02` (`Specification & Design`, `Context & Harness`, `Verification & Evals`, `Engineering Foundations`), and `INFOGRAPHIC_03` (`Vibe Coding (Unstructured AI)` vs. `Curated Spec-Driven Engineering`) in `src/routes/+page.svelte` using semantic theme tokens (`bg-card-bg`, `border-border-grid`, `text-text-main`, `text-text-body`, `primary` tokens), expanded desktop column widths, and >= `11px` primary labels; verify no horizontal overflow on mobile (`375px`) and crisp visual balance on desktop (`1280px+`) across `AUTO`, `DARK SAGE`, and `TERRACOTTA` themes.

## 4. "Get in Touch" Contact Intake & Slack Copy Alignment

- [x] 4.1 Update the `#contact` section and form states in `src/routes/+page.svelte` (`Get in Touch` CTA/submit label, open-ended message prompt, `Message Received`, `Send Another Message`, and general contact error messages) while keeping `name`, `email`, `description`, and honeypot `website` payload fields intact; verify form validation, error preservation, and confirmation/reset states in dev preview.
- [x] 4.2 Update `functions/api/contact.ts` Slack fallback text and Block Kit header from `New Blueprint Inquiry` to `New Contact Inquiry` without altering validation or status codes; verify TypeScript check (`npm run check`) passes cleanly.

## 5. End-to-End Verification

- [x] 5.1 Run `npm run check` and `npm run build` and verify the static build succeeds with zero errors and updated copy/infographics render properly via `npm run preview` on desktop and mobile viewports.

## Workflow follow-up

- Review the generated Stitch visuals and live preview before deploying.
- Archive the `ai-first-narrative-refresh` change once verified so delta specs merge into `openspec/specs/`.
- Plan Step 2 (`google-analytics-tracking`) as a separate OpenSpec change for GA4 measurement, conversion events, and consent handling.
