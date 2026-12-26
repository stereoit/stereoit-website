# Proposal

## Why

The current stereoIT landing page presents a pre-AI "software craftsmanship and cohesive teams" narrative that no longer reflects how modern software is built or what enterprise buyers (such as Big 4 firms and corporate leaders) seek today. In an era where AI makes raw code generation fast and inexpensive, organizations need AI-first engineering partners who bring senior architectural judgment, spec-driven development, context/harness engineering, and lasting software foundations—not hype or inflated headcount.

## What Changes

- **AI-First, C-Level Narrative Refresh:** Reframe the root landing page (`/`) and page `<title>` around **AI Engineering & Digital Architecture**, grounded in stereoIT's established software engineering heritage since **2010** (`EST. 2010 // PRAGUE`, correcting the current `EST. 2024` badge).
- **Section 01 — The AI Paradox (`Fast. Good. Cheap.`):** Reframe the compromise matrix around AI-era delivery—contrasting fragile vibe-coded debt (`FAST + CHEAP`) with curated AI engineering (`FAST + GOOD`).
- **Section 02 — Dual Capabilities (2 Cards):** Retain the balanced 2-card structure, reframed around **Greenfield AI-Native Systems** and **Brownfield Modernization & AI Integration** (context layers, agentic harnesses, guardrails, and zero-downtime enterprise evolution).
- **Section 03 — Spec-Driven Development:** Center the philosophy section on **Spec-Driven Development** (*"Implementation is cheap if you know how to build the harness; design and specification are the core ingredient"*), contrasting vibe coding against curated AI engineering while retaining Robert C. Martin's quote as the bridge to enduring engineering fundamentals and evolving the 4-pillar floorplan (`Specification & Design`, `Context & Harness`, `Verification & Evals`, `Engineering Foundations`).
- **Section 04 — Senior Leverage & ROI (Replaces Team Chemistry):** Remove the `"Cohesive Teams > Solo Geniuses"` / team chemistry section and replace it with an executive **Senior Leverage & ROI** narrative showing how one skilled AI-native engineer with the right harness outperforms traditional team headcount, paired with an updated lifecycle cost graph contrasting **Vibe Coding (Unstructured AI)** against **Curated Spec-Driven Engineering**.
- **Upgraded, Larger Desktop Infographics (with Stitch MCP Visual Design):** Significantly enlarge the desktop presentation and typography of `INFOGRAPHIC_01`, `INFOGRAPHIC_02`, `INFOGRAPHIC_03`, and the hero visual preview so diagrams are executive-grade and legible at desktop scale; include a Stitch MCP design task using the existing `stereoIT Design System` project (`projects/10079168420497535682`) to generate and refine the updated visuals prior to code implementation.
- **Open-Ended "Get in Touch" Intake:** Replace `Submit Blueprints` / blueprint-specific intake wording across the header CTA, hero CTA, contact section, confirmation/error states, and Slack notification message (`functions/api/contact.ts`) with approachable, open-ended **Get in Touch** wording.
- **Explicitly Out of Scope (Next Iteration):** Google Analytics (GA4), conversion event tracking, UTM attribution, and GDPR consent banner are deferred to a dedicated follow-up change.

## Capabilities

### New Capabilities
<!-- None; this change modifies existing public landing and contact-intake capabilities. -->

### Modified Capabilities
- `marketing-landing`: Updates the landing page narrative, establishment year (`EST. 2010`), header/hero CTAs, section 01–04 messaging (replacing Team Chemistry with Senior Leverage & ROI and centering section 03 on Spec-Driven Development), and desktop infographic sizing/readability requirements.
- `contact-intake`: Updates the contact form and Slack forwarding copy from blueprint-specific labels (`Submit Blueprints`, `Blueprint Received`, `Submit Another Blueprint`, `New Blueprint Inquiry`) to open-ended `Get in Touch` / `Message Received` wording while preserving validation, honeypot, and error-handling behavior.

## Impact

- **UI & Copy:** `src/routes/+page.svelte`, `src/app.html` (`<title>`).
- **Serverless Function:** `functions/api/contact.ts` (Slack notification header/summary copy only; request/response schema unchanged).
- **Design Tooling:** Stitch MCP project `projects/10079168420497535682` (`stereoIT Design System`) used to prototype/generate upgraded infographic and hero visual concepts before implementation.
- **Specs:** Delta specs for `marketing-landing` and `contact-intake`.
- **No breaking API changes:** `POST /api/contact` JSON payload (`name`, `email`, `description`, `website`) and HTTP status codes remain unchanged.
