# marketing-landing Specification

## Purpose

Defines the public landing page structure, sticky navigation, narrative sections, architectural infographics, and footer controls presented at the root route (`/`) of the stereoIT website.

## Requirements

### Requirement: Sticky header navigation
The landing page SHALL render a sticky header containing the `stereoIT` brand link (`#home`), desktop navigation links (`#philosophy`, `#capabilities`, `#architecture`, `/storybook`), and a primary `Book a Session` action link targeting `#contact`.

#### Scenario: Visitor uses header navigation
- **WHEN** a visitor clicks a section link in the header navigation bar
- **THEN** the page scrolls smoothly to the corresponding section anchor, and clicking `STORYBOOK` navigates to `/storybook`.

### Requirement: Hero entryway and structural preview
The landing page `#home` section SHALL display the `EST. 2024 // PRAGUE` and `[ ARCHITECTURAL_INTEGRITY ]` badges, the main headline `Architects of Enduring Digital Infrastructure.`, supporting body copy, primary/secondary anchor CTAs (`#contact` and `#philosophy`), and a desktop-only structural blueprint preview card.

#### Scenario: Desktop viewport renders hero
- **WHEN** the landing page is viewed on a large (`lg`) viewport
- **THEN** both the hero headline/CTAs and the right-hand `Structural Blueprint` wireframe preview card are visible side by side.

#### Scenario: Mobile viewport renders hero
- **WHEN** the landing page is viewed below the `lg` breakpoint
- **THEN** the hero headline and CTAs remain visible while the decorative blueprint preview card is hidden.

### Requirement: Compromise matrix philosophy section
The `#philosophy` section SHALL present the `Fast. Good. Cheap. You can only choose two.` editorial narrative alongside `INFOGRAPHIC_01`, an SVG project triangle comparing `FAST + CHEAP` (`Fragile Debt`), `GOOD + CHEAP` (`The Myth`), and the highlighted `FAST + GOOD` (`stereoIT Quality`) path.

#### Scenario: Visitor views philosophy section
- **WHEN** a visitor navigates to `#philosophy`
- **THEN** the editorial copy and `INFOGRAPHIC_01` triangle display all three vertices (`FAST`, `CHEAP`, `GOOD`) and highlight the `FAST + GOOD` stereoIT Quality path.

### Requirement: Core dual-mastery capabilities section
The `#capabilities` section SHALL present two capability cards: `Greenfield Architecture` (`[ CORE_CREATE ] //01`) tagged with `DOMAIN_DRIVEN_DDD`, `MICROSERVICES`, and `HIGH_THROUGHPUT_APIS`, and `Legacy Restoration` (`[ CORE_RESTORE ] //02`) tagged with `STRANGLER_FIG`, `TEST_INJECTION`, and `ZERO_DOWNTIME_EVOLUTION`.

#### Scenario: Visitor inspects core capabilities
- **WHEN** a visitor navigates to `#capabilities`
- **THEN** both capability cards are displayed side by side on medium and larger viewports with their titles, descriptions, indices, and technical tags.

### Requirement: True architecture section and pillars floorplan
The `#architecture` section SHALL present the Robert C. Martin quote callout, the four-pillars narrative (`Code, People, Organization, and Prioritization`), and `INFOGRAPHIC_02`, a 2x2 floorplan grid (`Code Quality`, `People Dynamics`, `Organization`, `Prioritization`) centered around a highlighted `DURABLE SYSTEM` intersection badge.

#### Scenario: Visitor views true architecture section
- **WHEN** a visitor navigates to `#architecture`
- **THEN** the attributed quote, explanatory copy, and 4-room `INFOGRAPHIC_02` floorplan with the central `DURABLE SYSTEM` badge are displayed.

### Requirement: Team chemistry section and lifecycle graph
The Team Chemistry section SHALL present the `Cohesive Teams > Solo Geniuses` heading, the `Servant Leadership` and `Psychological Safety` principles, and `INFOGRAPHIC_03`, an SVG cost-versus-time chart contrasting the dashed exponential `Hasty Path (No Architecture)` curve with the flat `stereoIT Crafted Path` line.

#### Scenario: Visitor views team chemistry section
- **WHEN** a visitor scrolls to the Team Chemistry section
- **THEN** the team principles and `INFOGRAPHIC_03` lifecycle chart comparing both cost curves and their labels are visible.

### Requirement: Footer metadata and quick theme toggle
The landing page footer SHALL display the current calendar year copyright notice for `stereoIT s.r.o.`, Prague craftsmen subtitle, section links (`#philosophy`, `#capabilities`, `#contact`), and a 3-way segmented theme toggle (`AUTO`, `DARK SAGE`, `TERRACOTTA`).

#### Scenario: Visitor toggles theme from footer
- **WHEN** a visitor clicks `AUTO`, `DARK SAGE`, or `TERRACOTTA` in the footer toggle
- **THEN** the application calls theme selection with `system`, `option-a`, or `option-b` respectively and highlights the active button.
