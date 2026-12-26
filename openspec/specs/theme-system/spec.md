# theme-system Specification

## Purpose

Defines the CSS token palettes, runtime theme resolution, persistence, cross-component synchronization, and architectural blueprint grid atmosphere shared across the stereoIT website.

## Requirements

### Requirement: Named theme presets
The application SHALL provide four named theme presets mapped via CSS custom properties and `data-theme` attributes on the document root: `option-a` (Dark Sage & Graphite), `option-b` (Master Craftsman Terracotta & Alabaster), `option-c` (Prussian Blueprint Indigo & Alabaster), and `option-d` (Sustainable Haven Forest Sage & Alabaster).

#### Scenario: Applying a named preset
- **WHEN** the active theme is set to `option-a`, `option-b`, `option-c`, or `option-d`
- **THEN** the document root updates its `data-theme` attribute and theme class (`dark` for `option-a`, `light` for `option-b`, `option-c`, and `option-d`) so semantic color tokens reflect that preset.

### Requirement: System theme auto-detection
The application SHALL support a `system` theme mode that resolves to `option-a` when `prefers-color-scheme: dark` matches and to `option-b` otherwise, updating dynamically when the OS color scheme changes.

#### Scenario: OS prefers dark mode
- **WHEN** the active theme is `system` and the browser matches `prefers-color-scheme: dark`
- **THEN** the resolved theme applied to the document root is `option-a`.

#### Scenario: OS prefers light mode
- **WHEN** the active theme is `system` and the browser does not match `prefers-color-scheme: dark`
- **THEN** the resolved theme applied to the document root is `option-b`.

#### Scenario: OS color scheme changes at runtime
- **WHEN** the active theme is `system` and the user changes their operating system color scheme preference
- **THEN** the application automatically re-applies the newly matching resolved theme.

### Requirement: Theme persistence and landing fallback
The application SHALL persist the selected theme key in `localStorage` under `stereoit-theme`, and the landing page (`/`) SHALL default to `option-b` when no saved value is present.

#### Scenario: Landing page visited without saved preference
- **WHEN** a visitor loads `/` with no `stereoit-theme` entry in `localStorage`
- **THEN** the landing page selects and applies `option-b` and stores it as the active preference.

#### Scenario: Returning visitor with saved preference
- **WHEN** a visitor reloads the site with `stereoit-theme` set in `localStorage`
- **THEN** the application restores and applies that saved theme value.

### Requirement: Cross-component theme synchronization
The layout SHALL expose `window.setStereoitTheme` and `window.getStereoitTheme` and dispatch a `theme-changed` `CustomEvent` with `{ theme, resolvedTheme }` whenever the theme state updates.

#### Scenario: Child page changes the active theme
- **WHEN** a page calls `window.setStereoitTheme(nextTheme)`
- **THEN** the layout updates the document root theme, writes `stereoit-theme` to `localStorage`, and dispatches `theme-changed` with the updated `theme` and `resolvedTheme` details.

### Requirement: Blueprint drafting grid and ambient illumination
The landing page and storybook SHALL render a repeating 60px-by-60px blueprint drafting grid surface using `--color-border-grid` lines, and the landing page SHALL switch between pointer-tracking radial glows while the cursor is inside the viewport and static ambient glows otherwise.

#### Scenario: Pointer moves inside landing page
- **WHEN** the user moves the pointer inside the landing page container
- **THEN** the container updates `--x` and `--y` CSS variables and renders the pointer-tracking radial glow layers.

#### Scenario: Pointer leaves landing page
- **WHEN** the pointer leaves the landing page container
- **THEN** the pointer-tracking glow layers are removed and static ambient glow layers are shown.
