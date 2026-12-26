# design-storybook Specification

## Purpose

Defines the interactive Design Hub available at `/storybook`, enabling inspection and live comparison of color psychology presets, typography scales, and architectural UI components.

## Requirements

### Requirement: Global four-option canvas switcher
The `/storybook` header SHALL provide a segmented control switching the global active theme across all four presets (`option-a`, `option-b`, `option-c`, and `option-d`) while staying synchronized with `theme-changed` events from the layout.

#### Scenario: Switching canvas direction from storybook header
- **WHEN** a user selects option `A`, `B`, `C`, or `D` in the storybook header switcher
- **THEN** the storybook updates its local `globalTheme` state and invokes `window.setStereoitTheme` so the document root and components update together.

### Requirement: Tabbed Design Hub navigation
The `/storybook` page SHALL organize its content into three selectable tabs: `01 // COLOR PSYCHOLOGY ARCHETYPES`, `02 // TYPOGRAPHY COMPARISON`, and `03 // ARCHITECTURAL COMPONENTS`, defaulting to the colors tab.

#### Scenario: Switching between storybook tabs
- **WHEN** a user clicks one of the three tab headers
- **THEN** the active tab indicator moves to that tab and only the corresponding panel content is rendered.

### Requirement: Color psychology archetypes matrix
The colors tab SHALL render a side-by-side matrix for all four themes displaying each theme's badge, description, Material Design 3 token swatches with HEX labels, active ring highlight, and an activation button (`APPLY_THEME_CONTEXT` / `CURRENT_ACTIVE`).

#### Scenario: Applying a theme from a matrix card
- **WHEN** a user clicks `APPLY_THEME_CONTEXT` on a theme card
- **THEN** that theme becomes the active global canvas theme and its card displays the active ring and `CURRENT_ACTIVE` label.

### Requirement: Typography comparison sandbox
The typography tab SHALL provide a live toggle between `PLAYFAIR DISPLAY (SERIF)` and `GEIST SANS (SANS-SERIF)` that updates the display header preview style, alongside a token specification sheet covering `DISPLAY-XL`, `HEADLINE-LG`, `BODY-MD`, and `MONO-LABEL`.

#### Scenario: Toggling display typography preview
- **WHEN** a user toggles between the Serif and Sans-Serif buttons in the typography tab
- **THEN** the sample `DISPLAY HEADER XL` heading switches between serif italic styling and sans-serif wide-tracked styling.

### Requirement: Architectural components showcase
The components tab SHALL render four interactive demonstration blocks that inherit the active theme context: interactive button controls (with a stateful click counter and hover-simulation checkbox), an asymmetric structure panel, a 60px blueprint grid card, and a clean system blueprint architecture diagram.

#### Scenario: Incrementing sample action counter
- **WHEN** a user clicks the `Primary Action` button in the button controls block
- **THEN** the displayed counter inside the button label increments by 1.

#### Scenario: Enabling simulated hover state
- **WHEN** a user checks `Simulate Interactive State`
- **THEN** the `State: Tactile focus active` indicator appears in the controls panel.
