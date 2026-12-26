# Spec Delta

## ADDED Requirements

### Requirement: Senior leverage and lifecycle ROI section
The landing page SHALL present a Senior Leverage and ROI section demonstrating how a skilled AI-native engineer with a curated specification and harness outperforms traditional team headcount, paired with an SVG cost-versus-time chart contrasting the dashed exponential `Vibe Coding (Unstructured AI)` curve with the flat `Curated Spec-Driven Engineering` line.

#### Scenario: Visitor views senior leverage and ROI section
- **WHEN** a visitor scrolls to the Senior Leverage and ROI section
- **THEN** the executive leverage narrative and lifecycle cost chart comparing both cost curves and their labels are visible.

### Requirement: Desktop infographic scale and legibility
On desktop viewports (`lg` and above), the AI Paradox matrix, Spec-Driven Architecture floorplan, and Lifecycle Cost & Effort chart SHALL render at expanded card and graphic dimensions with legible label typography (at least `11px` for primary labels and annotations) so each diagram serves as a prominent visual anchor alongside its editorial copy without overflowing on smaller viewports.

#### Scenario: Desktop visitor views infographics
- **WHEN** the landing page is viewed on a desktop (`lg` or wider) viewport
- **THEN** each diagram occupies prominent visual real estate alongside its editorial copy and all labels remain clearly legible at normal reading distance.

#### Scenario: Mobile visitor views infographics
- **WHEN** the landing page is viewed below the `lg` breakpoint
- **THEN** each diagram stacks cleanly within the viewport width without horizontal overflow.

## MODIFIED Requirements

### Requirement: Sticky header navigation
The landing page SHALL render a sticky header containing the `stereoIT` brand link (`#home`), desktop navigation links (`#philosophy`, `#capabilities`, `#architecture`), a dev-only `/storybook` link shown exclusively when running in development mode, and a primary `Get in Touch` action link targeting `#contact`.

#### Scenario: Visitor uses header navigation
- **WHEN** a visitor clicks a section link in the header navigation bar on the production site
- **THEN** the page scrolls smoothly to the corresponding section anchor, `Storybook` is omitted from the production navigation, and clicking `Get in Touch` scrolls to `#contact`.

#### Scenario: Developer uses header navigation in dev mode
- **WHEN** the site is viewed in development mode
- **THEN** the `Storybook` link is rendered in the header and navigates to `/storybook`.

### Requirement: Hero entryway and structural preview
The landing page `#home` section SHALL display the `Est. 2010 · Prague` heritage badge, an AI-first engineering and digital architecture headline with executive supporting copy, primary/secondary anchor CTAs (`Get in Touch` targeting `#contact` and a secondary link targeting `#philosophy`), and a desktop-only AI engineering preview visual.

#### Scenario: Desktop viewport renders hero
- **WHEN** the landing page is viewed on a large (`lg`) viewport
- **THEN** both the hero headline/CTAs with the `Est. 2010 · Prague` badge and the right-hand AI engineering preview visual are visible side by side.

#### Scenario: Mobile viewport renders hero
- **WHEN** the landing page is viewed below the `lg` breakpoint
- **THEN** the hero headline, `Est. 2010 · Prague` badge, and CTAs remain visible while the decorative right-hand preview visual is hidden.

### Requirement: Compromise matrix philosophy section
The `#philosophy` section SHALL present the `Fast. Good. Cheap. You can only choose two.` editorial narrative reframed for the AI era alongside a project triangle comparing `Fast + Cheap` (`Vibe-Coded Debt`), `Good + Cheap` (`The Myth`), and the highlighted `Fast + Good` (`Curated AI Engineering`) path.

#### Scenario: Visitor views philosophy section
- **WHEN** a visitor navigates to `#philosophy`
- **THEN** the AI-era editorial copy and triangle diagram display all three vertices (`FAST`, `CHEAP`, `GOOD`) and highlight the `Fast + Good` curated AI engineering path.

### Requirement: Core dual-mastery capabilities section
The `#capabilities` section SHALL present two capability cards: a Greenfield card (`01`) focused on AI-native foundations, context architecture, and spec-driven delivery, and a Brownfield card (`02`) focused on safely integrating AI engineering, harnesses, and guardrails into existing enterprise systems.

#### Scenario: Visitor inspects core capabilities
- **WHEN** a visitor navigates to `#capabilities`
- **THEN** both Greenfield and Brownfield capability cards are displayed side by side on medium and larger viewports with their titles, executive descriptions, indices, and human-readable capability tags.

### Requirement: True architecture section and pillars floorplan
The `#architecture` section SHALL present the Robert C. Martin quote callout alongside a Spec-Driven Development narrative (emphasizing that implementation is cheap with the right harness while design and specification are the core ingredient, built on lasting software engineering foundations) and a 2x2 floorplan grid (`Specification & Design`, `Context & Harness`, `Verification & Evals`, `Engineering Foundations`) centered around a highlighted intersection badge.

#### Scenario: Visitor views true architecture section
- **WHEN** a visitor navigates to `#architecture`
- **THEN** the attributed quote, Spec-Driven Development copy, and 4-room `INFOGRAPHIC_02` floorplan with its central intersection badge are displayed.

### Requirement: Footer metadata and quick theme toggle
The landing page footer SHALL display the current calendar year copyright notice for `stereoIT s.r.o.`, an AI engineering and digital architecture Prague subtitle reflecting the company's 2010 heritage, section links (`#philosophy`, `#capabilities`, `#contact`), and a 3-way segmented theme toggle (`AUTO`, `DARK SAGE`, `TERRACOTTA`).

#### Scenario: Visitor toggles theme from footer
- **WHEN** a visitor clicks `AUTO`, `DARK SAGE`, or `TERRACOTTA` in the footer toggle
- **THEN** the application calls theme selection with `system`, `option-a`, or `option-b` respectively and highlights the active button.

## REMOVED Requirements

### Requirement: Team chemistry section and lifecycle graph
**Reason**: The "Cohesive Teams > Solo Geniuses" narrative is superseded by the AI-first thesis that a skilled AI-native engineer with the right specification and harness outperforms traditional headcount.
**Migration**: Replaced by the `Senior leverage and lifecycle ROI section` requirement, which retains and updates `INFOGRAPHIC_03` for the Vibe Coding versus Curated Spec-Driven Engineering comparison.
