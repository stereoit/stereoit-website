# static-delivery Specification

## Purpose

Defines the static site generation (SSG) prerendering contract and the automated CI/CD pipeline that builds and deploys the stereoIT website to Cloudflare Pages.

## Requirements

### Requirement: Full static site prerendering
The application SHALL configure SvelteKit with `prerender = true` in the root layout module (`src/routes/+layout.ts`) and build static HTML/CSS/JS output to the `build/` directory using `@sveltejs/adapter-static`.

#### Scenario: Production build generates static output
- **WHEN** `npm run build` executes
- **THEN** SvelteKit compiles and prerenders all routes (including `/` and `/storybook`) into static files under `build/`.

### Requirement: Automated CI build verification
The GitHub Actions workflow (`.github/workflows/deploy.yml`) SHALL run a `build-and-test` job on Node.js 22 for every push to `main` and every pull request targeting `main`, installing dependencies and running `npm run build`.

#### Scenario: Pull request targets main
- **WHEN** a pull request is opened or updated against `main`
- **THEN** the `build-and-test` job runs `npm run build` to verify static compilation without deploying.

### Requirement: Automated Cloudflare Pages deployment on main
The GitHub Actions workflow SHALL run the `deploy-to-cloudflare` job only after `build-and-test` succeeds on pushes to `main`, creating the `stereoit-website` Pages project if absent and deploying `build/` via Wrangler using `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

#### Scenario: Push merged to main passes build check
- **WHEN** a commit is pushed to `main` and `build-and-test` succeeds
- **THEN** the workflow builds the static site and publishes `build/` to the `stereoit-website` Cloudflare Pages project.

#### Scenario: Pull request check completes
- **WHEN** `build-and-test` succeeds for a pull request event
- **THEN** the `deploy-to-cloudflare` job is skipped.
