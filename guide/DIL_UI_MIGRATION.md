# Portfolio migration plan

The goal is to retain the portfolio's retro look and route behavior while replacing repeated UI with verified dil-ui primitives. The sibling dil-ui repo's `docs/production-readiness.md` contains the 19-pattern coverage inventory.

## M1. Establish the portfolio baseline

- [x] Inspect public, admin and playground component usage and identify the reusable patterns for the first rollout.
- [x] Establish a contributor guide and correct the main setup paths.
- [x] Reproduce the baseline from a clean install of the original lockfile and record the actual tool versions.
- [x] Align the lint command and ESLint config with Next.js. Verify the production build and generated route types with the updated toolchain.
- [x] Fix the homepage terminal initialization and the PDF viewer's render effect and types. The portfolio lint baseline decreased from 108 errors and 32 warnings to 101 errors and 31 warnings.
- [x] Share portfolio data types across the loader, dashboard, editors and public sections. Preserve legacy single-entry education and handle missing Bingo data. Lint improved to 90 errors and 30 warnings across 30 files.
- [ ] Resolve the remaining lint backlog before expanding the UI rollout. Prioritize remaining hook correctness findings.
- [x] Capture the homepage, project section, admin login and dashboard at 1280 px and 390 px in light and dark. Verify local admin sign-in and sign-out with disposable credentials. The desktop CV shell opened by command and closed with Escape.
- [x] Verify the real CV PDF at desktop width in light and dark. The portfolio now ships a worker from its installed PDF.js package. Chromium verified rendered page pixels, zoom, Escape dismissal and reopening. The terminal and its CV command are hidden at mobile widths.
- [x] Verify the project carousel with two local fixture images. Chromium exercised next and previous by keyboard at 1280 px in light mode and 390 px in dark mode.
- [x] Verify the six admin tabs, legacy education and missing Bingo data, and the submitted save payload at both widths. The local app used disposable credentials and a mocked save response. Mobile section navigation stays in the page flow so the fixed header and editor content cannot cover its controls.

## M2. Qualify the package and coverage

- [x] Verify Next App Router server/client boundaries and CSS with the exact packed dil-ui artifact in a production consumer. Retest the package after changes to its CSS or theme-provider contract.
- [x] Verify eight public-facing patterns in the production consumer at 1024 px and 390 px across all six presets and modes. The checks cover buttons, links, icon controls, cards, badges, typed headings, a busy indicator and the CV dialog shell.
- [x] Confirm 16 of the 19 inventory rows in packed Next.js fixtures. The six admin patterns passed at 390 px and 1024 px in all three presets in light and dark.
- [x] Prepare and verify the 0.2.0-rc.1 tarball in fresh Vite and Next.js consumers.
- [x] Pin the published npm version dil-ui 0.2.0-rc.1 and its integrity in the portfolio lockfile. A clean install and production-mode preview passed in a copy of the portfolio.
- [ ] Verify the hosted deployment preview before promoting the portfolio change.

### Terminal and navigation adapter evidence

The sibling showcase's **Portfolio patterns** example (`?example=portfolio`) verifies representative Terminal and NeoNavbar adapters in light and dark across all three presets. Browser evidence in packed Next.js fixtures covers 16 of 19 patterns, including both adapters, eight public patterns and six admin patterns. The first Contact migration uses the exact published prerelease. Repository-wide lint and the hosted preview remain open for the wider rollout.

- The hero retains command parsing, history, typewriter focus state and PDF rendering. Pass controlled command state to `Terminal`, its keyboard handler and input ref through `inputProps`, and use `followOutput` for the existing scroll behavior. Verify the real CV PDF and focus return after integration.
- The navbar retains the portfolio's fixed header, branding, scroll styling and section IDs. Pass active state and native section hrefs to `NeoNavbar`. Check the actual `/playground` link, anchor offset and mobile layout in the portfolio route. The preview demonstrated these behaviors with sample sections and a sample CV dialog.

## M3. Migrate in small route batches

- [x] Introduce a scoped Retro Terminal provider for Contact. Keep the portfolio layout and verify system light and dark modes.
- [x] Convert the Contact card and action links to dil-ui. Verify original link destinations, keyboard focus and desktop/mobile layout.
- [ ] Convert the remaining public card surfaces and badges. Retest the CV viewer, terminal, project carousel and navbar before adopting their adapters.
- [ ] Convert admin forms, file inputs and accordion controls after verifying validation, save state and auth/navigation flows. Keep admin auth and persistence changes independent of UI work.
- [ ] Run lint, typecheck and a production build. Repeat mobile and desktop theme smoke checks. Retest the next most reused primitives in the playground before planning its own rollout.

## Baseline observed

The original lockfile installed Next.js 16.4.0, React 19.3.0, TypeScript 7.0.2 and ESLint 10.12.0. TypeScript passed. The build compiled and generated routes before Next.js stopped with `SecurityFatalError`. The `next lint` script could not run, and direct ESLint execution confirmed that the installed parser rejected TypeScript 7.

The portfolio uses Next.js and eslint-config-next 16.4.6, React 19.3.0 and ESLint 10.16.0. Next.js supplies native flat-config exports. The React, JSX accessibility and import plugins bundled by eslint-config-next still declare older peer ranges. The scoped npm overrides select ESLint 10 for those three plugins, and @eslint/compat adapts the available rule APIs while keeping the Next.js rule sets. Retest without the overrides and shim when the upstream plugins advertise ESLint 10 support.

The route typecheck runs TypeScript 7.0.2 through the native compiler alias. The TypeScript 6 compatibility package supplies the programmatic API required by the existing lint and Next.js tooling. This follows Microsoft's official side-by-side setup.

ESLint 10 runs against the full repository and reports 88 errors and 29 warnings across 29 files. The original usable lint baseline was 108 errors and 32 warnings. Use npm run lint for file and line details.

## Prerelease pilot

The exact dil-ui 0.2.0-rc.1 tarball passed npm ci, route type generation and the production build in a temporary copy of the portfolio. The pilot replaced the Contact card and action links under a local Retro Terminal provider. Chromium verified responsive layout, live system theme changes, tab focus, link destinations and local admin sign-in and sign-out at desktop and mobile widths in light and dark.

The desktop CV loaded in both modes on rerun. An intermittent PDF loading timeout also reproduced in the comparison build with no dil-ui dependency. The CV viewer now stops an inline load after 20 seconds and offers an Open PDF link throughout. Local browser checks verified the fallback in light and dark with a 503 response and a stalled request. Verify normal PDF delivery and the fallback on the hosted preview.

The verified Contact pilot and exact npm pin are now in the original portfolio checkout. Hosted preview verification remains open.

## Preview branch

The portfolio changes are on the local branch codex/portfolio-dil-ui-0.2.0-rc.1. A clean npm ci, the TypeScript 7 route check and the production build passed. Chromium verified Contact and local admin sign-in and sign-out at desktop and mobile widths in light and dark. CV rendering passed using the checked-in PDF fixture, and the 503 and timeout fallbacks passed.

The live homepage and public PDF at www.aidildev.space returned HTTP 200 during a read-only baseline check. Verify a hosted preview built from the migration branch before promoting it to production.
