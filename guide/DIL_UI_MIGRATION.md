# Portfolio migration plan

The goal is to retain the portfolio's retro look and route behavior while replacing repeated UI with verified dil-ui primitives. The sibling dil-ui repo's `docs/production-readiness.md` contains the 19-pattern coverage inventory.

## M1. Establish the portfolio baseline

- [x] Inspect public, admin and playground component usage and identify the reusable patterns for the first rollout.
- [x] Establish a contributor guide and correct the main setup paths.
- [x] Reproduce the baseline from a clean install of the original lockfile and record the actual tool versions.
- [x] Align the lint command and ESLint config with Next.js. Verify the production build and generated route types with the updated toolchain.
- [x] Fix the homepage terminal initialization and the PDF viewer's render effect and types. The portfolio lint baseline decreased from 108 errors and 32 warnings to 101 errors and 31 warnings.
- [x] Share portfolio data types across the loader, dashboard, editors and public sections. Preserve legacy single-entry education and handle missing Bingo data. Lint improved to 90 errors and 30 warnings across 30 files.
- [x] Remove four React hook errors in the 404 page, clock, Bingo board setup, and VS Code clone editor. Verify the four routes against a local production build.
- [x] Use the verified session for AI playground chat. A local production build with a mock REST API verified sign-in, streaming, history, context after reload, logout, and pending and expired sessions.
- [x] Finish the React hook cleanup in Car Game, Easter Egg Game, Secret Generator, and Rickrolled. Verify keyboard scoring, copy feedback, client hydration, and driving and remounting in a local production build. Verify animation and listener cleanup with a test renderer.
- [x] Type the format converter and narrow errors at credential verification, image deletion, and the playground sign-in gate. All four files pass lint. Browser checks covered six conversions and malformed XML. The local credential endpoint passed with synthetic values.
- [x] Clear the remaining ESLint errors. Verify nested field, date, and file-size validation, Markdown rendering, chat history with malformed rows, and both auth scripts with synthetic values. TypeScript 7 and the production build passed.
- [x] Clear the remaining 23 unused-variable warnings. Strict lint, TypeScript 7, and the production build passed. Verify terminal history, themed Contact links, and the AI playground sign-in screen in a local browser.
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
- [x] Verify Contact and normal CV delivery on the hosted preview for commit 5e318f3.

### Terminal and navigation adapter evidence

The sibling showcase's **Portfolio patterns** example (`?example=portfolio`) verifies representative Terminal and NeoNavbar adapters in light and dark across all three presets. Browser evidence in packed Next.js fixtures covers 16 of 19 patterns, including both adapters, eight public patterns and six admin patterns. The first Contact migration uses the exact published prerelease. Repository-wide lint passes with a zero warning limit.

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

ESLint 10 passes with zero errors and zero warnings. The original usable lint baseline was 108 errors and 32 warnings. Use npm run lint for file and line details.

## Prerelease pilot

The exact dil-ui 0.2.0-rc.1 tarball passed npm ci, route type generation and the production build in a temporary copy of the portfolio. The pilot replaced the Contact card and action links under a local Retro Terminal provider. Chromium verified responsive layout, live system theme changes, tab focus, link destinations and local admin sign-in and sign-out at desktop and mobile widths in light and dark.

The desktop CV loaded in both modes on rerun. An intermittent PDF loading timeout also reproduced in the comparison build with no dil-ui dependency. The CV viewer now stops an inline load after 20 seconds and offers an Open PDF link throughout. Local browser checks verified the fallback in light and dark with a 503 response and a stalled request.

The verified Contact pilot and exact npm pin are now in the original portfolio checkout. Hosted verification results are listed below.

## Preview branch

The portfolio changes are on branch codex/portfolio-dil-ui-0.2.0-rc.1. A clean npm ci, the TypeScript 7 route check and the production build passed. Chromium verified Contact and local admin sign-in and sign-out at desktop and mobile widths in light and dark. CV rendering passed using the checked-in PDF fixture, and the 503 and timeout fallbacks passed.

The live homepage and public PDF at www.aidildev.space returned HTTP 200 during a read-only baseline check.

Vercel marked the Preview deployment for commit 5e318f3 Ready. In dark mode, desktop Contact links showed keyboard focus. At 390 px, the mobile menu scrolled to Contact, and the page fit without horizontal overflow. The desktop CV rendered and reopened, and its Open PDF link pointed to /data/cv.pdf. The 503 and stalled-request recovery checks ran locally. Production promotion remains pending. [Vercel preview](https://my-portofolio-nextjs-pd10g4cyc-aidilfitra08s-projects.vercel.app/)

## Handoff on this laptop

Use the main portfolio checkout on branch `codex/portfolio-dil-ui-0.2.0-rc.1` in Codex, Cursor, Antigravity, or GitHub Copilot. Let one agent edit the checkout at a time.

- Start with `git status --short --branch` and `git diff`. Read the current changes and keep any uncommitted or untracked work. The verified Vercel preview above corresponds to its listed commit.
- Before changing code, read the same local skill instructions from `C:/Users/Laptop/.codex/skills/`. Use `systematic-debugging/SKILL.md`, `test-driven-development/SKILL.md`, and `verification-before-completion/SKILL.md` for bug fixes. Use `writing-plans/SKILL.md` before planning a new multi-step milestone. The files can be opened directly in any local editor.
- Reproduce the finding, make a focused change, and run `npm run lint`, `npm run typecheck`, and `npm run build`. Check the affected UI or API when behavior changes. Before returning the checkout, record completed milestones, verification results, blockers, and the next unchecked item here and in the [Notion migration tracker](https://app.notion.com/p/42454d9e211581919c42cf830ed5c824?pvs=204). If the agent cannot access Notion, record the pending tracker update here with enough detail for the next agent to post it. Keep edits on the migration branch. Production promotion is a separate milestone.

### Current handoff checkpoint

- Workspace: `D:/Projekan New Phase/my-portofolio-nextjs`, branch `codex/portfolio-dil-ui-0.2.0-rc.1`, verified source checkpoint `23613df`. The cleanup is committed in four local changesets, and the documentation commit records this handoff. Run `git status --short --branch` and `git log -5 --oneline` before resuming.
- Verification: ESLint passed with zero errors and zero warnings. Native TypeScript 7 and the production build passed. Browser smoke checks covered terminal history with Up and Down, the three Contact links under the dil-ui theme provider, and the AI playground sign-in screen. The build still warns that `metadataBase` is unset. The local server also logged a refused connection to port 80 during smoke checks. Its source remains unconfirmed.
- Release baseline: `dil-ui@0.2.0-rc.1` is pinned. The Contact pilot is the integrated portfolio example. Hosted Vercel checks in this guide apply to commit `5e318f3`. The subsequent cleanup was verified locally.
- Next task: start M3 with one small public card or badge migration. Consider the Experience or Education section before the interactive project carousel. Read the sibling library's `docs/production-readiness.md` and the existing Contact provider before changing styles. Use the local `ui-ux-pro-max/SKILL.md` for visual work. Verify the chosen section in light and dark at desktop and mobile widths and update this guide and Notion with the results.
