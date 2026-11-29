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
- [x] Convert the Education section (`2a71397`) to dil-ui `Card` and `Badge` (`variant="secondary"` for GPA) under a scoped Retro Terminal `ThemeProvider`, keeping server-side `loadPortfolioData()` and legacy single-entry normalization in `education.tsx` behind `EducationCards.tsx`. Verified at 1280 px and 390 px in light and dark with live system-mode switching, 11.46:1 badge contrast, single-line badge rendering, and zero horizontal overflow.
- [x] Convert the Experience section (`de033be`) to dil-ui `Card` and `Badge` (`variant="outline"` for date ranges) under a scoped Retro Terminal `ThemeProvider`, keeping server-side `loadPortfolioData()` in `experience.tsx` behind `ExperienceCards.tsx`. Verified at 1280 px and 390 px in light and dark with live system-mode switching, 13.52:1 (light) / 17.4:1 (dark) badge contrast, single-line date badges, and zero horizontal overflow.
- [x] Convert the Skills section (`cc89007`) to dil-ui `Card` and `Badge` (`variant="outline"` for skill counts) under a scoped Retro Terminal `ThemeProvider`, keeping server-side `loadPortfolioData()` in `skill.tsx` behind `SkillCards.tsx` and restoring Tailwind v4 20% tinted icon containers. Verified at 1280 px and 390 px in light and dark with live system-mode switching, 13.52:1 (light) / 17.4:1 (dark) badge contrast, aligned card footers, and zero horizontal overflow.
- [x] Convert the Blog section (`462a063`) to dil-ui `Card` under Retro Terminal `ThemeProvider`, cleaning up RSS fetch error handling, heading hierarchy (`h3`), and decorative thumbnail alt text. Verified at 1280 px and 390 px in light and dark with mocked `/api/medium` articles, live system-mode switching, and zero horizontal overflow.
- [x] Convert the Projects section (`a122bb1`) to dil-ui `Card`, comma-split tech `Badge`s (`variant="outline"`), accessible `Button` (`as="a"`) external link actions with `aria-label` and `rel="noopener noreferrer"`, and `IconButton` carousel arrows while retaining app-owned carousel state and fixing Tailwind v4 20% tinted folder icons. Verified all 6 projects at 1280 px and 390 px in light and dark (13.52:1 light / 17.4:1 dark badge contrast, live system-mode switching, zero horizontal overflow) plus two-image carousel keyboard navigation (`Enter` and `ArrowLeft`) at 1280 px light and 390 px dark.
- [x] Reorganize portfolio folder structure (`8a27553`) so `src/app/` holds routes/layouts/API handlers and colocated route-private editors (`admin/components/`, `playground/*/components/`), while shared code lives cleanly under `src/components/{providers,layout,sections,shared,experimental}/` and `src/hooks/`. Introduced `src/components/providers/PortfolioThemeProvider.tsx` (`theme="retroterminal"`, `mode="system"`) used across all six migrated sections.
- [x] Migrate the interactive Hero (`f3daf2a`: `src/components/sections/HeroSection.tsx` + `src/components/shared/PDFViewer.tsx`) to dil-ui `Terminal` (`followOutput`, controlled command/history), `Typewriter` (with explicit `ch` width for smooth CSS step animation), `Card`, CV `Dialog` (Escape dismissal and focus restoration to terminal input), `Button`, `IconButton`, and `Spinner` while preserving PDF.js worker rendering and the 20-second timeout/503 fallback. Verified at 1280 px and 390 px in light and dark with real CV PDF canvas pixels, zoom (`100%` -> `125%`), Escape focus restoration, reopening, 503 alert fallback, and hidden mobile terminal.
- [x] Migrate `Navbar` (`7abcbee`: `src/components/layout/Navbar.tsx`) to dil-ui `NeoNavbar` under `PortfolioThemeProvider`, preserving fixed positioning, scroll styling, `AidilDev_` branding, active section scroll tracking, `/playground` link, and section `scroll-mt-20` offsets. Verified at 1280 px and 390 px in light and dark, including active `aria-current="location"`, anchor clearance below fixed header, `/playground` navigation, mobile drawer open/Escape focus restore/Contact scroll, and zero horizontal overflow.
- [x] Convert admin login, dashboard, and all six editors (`a5d2668`: `src/app/admin/login/page.tsx`, `src/app/admin/dashboard/page.tsx`, `src/app/admin/components/*`) to dil-ui `Card`, `Label`, `Input`, `TextArea`, `Select`, `FileInput`, `Accordion`, `Button`, `IconButton`, `Badge`, `Spinner`, and `Typewriter` while keeping admin auth and persistence logic untouched. Verified invalid/valid disposable login, all six tabs, legacy single-entry education + missing Bingo data, Accordion expand/collapse, `FileInput`, `Select`, mocked save payload, logout, and mobile non-overlapping sidebar at 1280 px and 390 px in light and dark.
- [x] Promote `PortfolioThemeProvider` (`636812a`: `src/components/providers/PortfolioThemeProvider.tsx`) into `src/app/layout.tsx` as a **project-wide ThemeProvider** (`theme="retroterminal"`, `mode="system"`), removing all 10 redundant section/page wrappers. Verified exactly one root `[data-dil-theme]` provider across `/`, `/playground`, `/admin/login`, and `/admin/dashboard` at 1280 px and 390 px in light and dark, with live system-mode switching, CV dialog portal rendering, zero console/hydration/page errors, and zero horizontal overflow.
- [x] Run lint (`0` errors, `0` warnings), native TypeScript 7 typecheck, production build, and desktop/mobile theme smoke checks across public homepage, admin, and playground index.
- [x] Configure `metadataBase` in `src/app/layout.tsx` (`cc05eb4`), clearing the Next.js production build warning, and push `codex/portfolio-dil-ui-0.2.0-rc.1` to `origin` (`c33b452..cc05eb4`) to trigger a fresh Vercel Preview deployment.
- [x] Verify the hosted Vercel preview for `codex/portfolio-dil-ui-0.2.0-rc.1` (`dpl_E5bm8P2Wh4n9YiDvwM91nHbYuBXF`, [commit preview](https://my-portofolio-nextjs-6q8ss6chx-aidilfitra08s-projects.vercel.app/) and [branch preview](https://my-portofolio-nextjs-git-codex-po-278745-aidilfitra08s-projects.vercel.app/)) at 1280 px and 390 px in light and dark: HTTP 200 on `/` and `/data/cv.pdf`, single root `[data-dil-theme]` provider across `/`, `/playground`, and `/admin/login`, live system-mode switching, interactive Terminal + real hosted CV PDF rendering/zoom/Escape focus return, desktop `/playground` navigation, mobile drawer open/Escape/Contact scroll, zero horizontal overflow, and zero page errors.
- [x] Sync portfolio content (`ba732fa`: `public/data/portfolio.json`, `public/data/cv.pdf`, `HeroSection.tsx` terminal skill summary) with the canonical LaTeX CV (`D:/Projekan New Phase/latex-cv/main.tex` and `aidil_fitra_cv_agent_context.md`), adding PT Bank CIMB Niaga Tbk, updating ASI Asia Pacific (Peepl) dates/metrics, adding Freelance Web Developer and the `dil-ui` project, and updating `cv.pdf` to the Nov 24, 2026 compiled build.
- [x] Add pluggable **Supabase / Custom Backend** portfolio data store (`src/lib/portfolio-store.ts`, `GET /api/portfolio`, updated `src/lib/portfolio.ts` and `POST /api/admin/save-data`, `supabase/migrations/001_portfolio_documents.sql`, `guide/ENV_TEMPLATE.md`) plus the **Migration CLI** (`scripts/migrate-portfolio-data.mjs`, `npm run migrate:data`, verified with 6/6 TDD unit tests in `scripts/migrate-portfolio-data.test.mjs`). Default remains `PORTFOLIO_DATA_SOURCE=json` with zero breaking changes.
- [x] Merge `codex/portfolio-dil-ui-0.2.0-rc.1` to `main` and verify live production at [www.aidildev.space](https://www.aidildev.space/) (`dpl_98prSvGd69Za8PThrQgXGkTM42G4`, Ready): public HTTP 200 on `/`, `/data/cv.pdf` (132 KB updated CV), and `/api/portfolio` (`X-Portfolio-Data-Source: json`), plus Chromium desktop (1280 px) and mobile (390 px) checks in light and dark (single root `[data-dil-theme]` provider, live system-mode switching, updated CV data & PDF canvas/zoom/Escape focus return, `/playground` navigation, mobile drawer open/Escape/Contact scroll, read-only `/admin/login`, zero overflow, zero page errors).
- [x] Start next phase on branch `feat/phase4-theme-richtext-polish` (off `origin/main` + synced `28b0f36` smoke-check doc note): completed **Batch 1 — Dynamic Theme & Typography Switching** (`9390a97` in portfolio; `ede27c7` in sibling `dil-ui` branch `feat/theme-tokens-v0.2.0-rc.2`, packed as `vendor/dil-ui-0.2.0-rc.2.tgz`). Upgraded `dil-ui` directly with WCAG AA (>=4.5:1) surface-safe `--dil-color-*-text` tokens, `--dil-color-surface-subtle`, multi-role typography tokens (`--dil-font-heading`, `--dil-font-mono`), `--dil-effect-backdrop-blur` / `--dil-effect-page-background` (with `Card` frosted backdrop support), and `data-dil-theme` / `data-dil-mode` attributes (`62/62` Vitest tests, lint, and `prepack` checks passing). Refactored all public sections, `Navbar`, `Footer`, `globals.css`, and Admin routes to consume `--dil-*` tokens directly with zero duplicated theme palettes, added `appearance` schema + server-side validation (`400` on invalid theme/mode) + `revalidatePath("/", "layout")`, and added the live-previewing **Appearance** tab in `/admin/dashboard`. Verified with `npm run lint` (0 errors/warnings), `npm run typecheck`, `npm test` (10/10), `npm run build` (0 warnings), and local production Chromium checks across `retroterminal`, `neobrutalism`, and `glassmorphism` in light & dark at `1280px` and `390px` (single root `[data-dil-theme]` provider, live font switching, zero overflow, zero errors).
- [ ] Continue Phase 4 on `feat/phase4-theme-richtext-polish`: **Batch 2** (injection-safe rich-text formatting in Admin editors & public rendering), **Batch 3** (editorial landing page UI/UX craft review), and **Batch 4** (`/playground/*` inventory & rollout plan).

## Post-production portfolio backlog (next phase after `main` merge)

1. ~~**Dynamic Theme & Typography Switching (Admin-configurable)**~~ *(Completed in Batch 1 — `9390a97`, backed by `dil-ui@0.2.0-rc.2` `ede27c7`)* — All public and admin surfaces now consume `--dil-*` tokens directly with an Admin **Appearance** tab (`retroterminal` / `neobrutalism` / `glassmorphism` × `system` / `light` / `dark`), live preview + revert, and persistence across JSON / Supabase / custom backend. (Follow-up: publish `dil-ui@0.2.0-rc.2` to npm and swap `file:./vendor/dil-ui-0.2.0-rc.2.tgz` back to the registry version when ready.)
2. **Safe Rich-Text / Typography Formatting in Admin Editors** — Add support for **bold**, *italic*, inline code, links, and lists in bio, experience, and project descriptions using a restricted, injection-safe format (Markdown or structured rich-text AST rendered without raw HTML execution, strict `http:`/`https:`/`mailto:` URL allowlist, and server-side validation/sanitization before writing to JSON, Supabase, or a custom backend so XSS/HTML/SQL injection cannot occur).
3. **Landing Page UI/UX Craft Review (Anti-"AI Slop" Polish)** — Run an editorial UI/UX design review of the public landing page (Hero, Skills, Experience, Education, Projects, Blog, Contact) to sharpen visual hierarchy, typography rhythm, spacing, and personal character so it reads as handcrafted rather than formulaic/template-generated. Keep portfolio-specific art direction and section layouts in this repository while keeping `dil-ui` general-purpose.

## Future dil-ui backlog (post-portfolio production readiness)

Focus first on making this portfolio production-ready using the verified primitives already shipped in `dil-ui@0.2.0-rc.1`, while keeping `dil-ui` generic and reusable across any project or public consumer. Patterns not yet supported natively by `dil-ui` stay portfolio-owned for now and are tracked here for future `dil-ui` library work:

- **Media Carousel** — keyboard-accessible multi-image carousel for project showcases (currently a gap; `IconButton` covers controls while carousel state remains portfolio-owned).
- **Persistent Inline Alert / Status Banner** — inline validation and status feedback with consistent ARIA live-region semantics (currently partial; `Toast` exists for transient notices).
- **Retro Page Surface & Decorative Chrome** — full-page CRT scanline / corner-frame helper with verified reduced-motion parity (currently partial via `PatternBackground` and tokens).
- **Typewriter width interpolation** — `Typewriter.css` currently animates `from { width: 0 }` against implicit `width: auto`, which stays at `0px` until the final frame unless the consumer supplies an explicit width (the portfolio passes `style={{ width: `${fullText.length}ch` }}` as a workaround); add explicit `ch`/intrinsic sizing in `dil-ui` later.
- **Distinct Multi-Theme Typography & Surface Tokens** — strengthen each `dil-ui` preset (`neobrutalism`, `glassmorphism`, `retroterminal`, plus future neutral/editorial presets) with complete heading/body font stacks, spacing rhythm, and clean non-gimmicky defaults so consumer apps get authentic, non-"AI slop" aesthetics simply by switching themes.
- **Reusable Safe Formatted-Text / Rich-Text Input (optional)** — evaluate adding a generic, sanitization-conscious formatted text editor primitive to `dil-ui` once the portfolio validates the exact authoring ergonomics and security boundaries.
- Append any newly discovered component gaps from Playground or post-production work here rather than blocking the portfolio's production rollout.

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

Vercel marked the Preview deployment for commit 5e318f3 Ready. In dark mode, desktop Contact links showed keyboard focus. At 390 px, the mobile menu scrolled to Contact, and the page fit without horizontal overflow. The desktop CV rendered and reopened, and its Open PDF link pointed to /data/cv.pdf. The 503 and stalled-request recovery checks ran locally. [Initial Contact pilot preview](https://my-portofolio-nextjs-pd10g4cyc-aidilfitra08s-projects.vercel.app/)

Vercel marked the full M3 Preview deployment (`dpl_E5bm8P2Wh4n9YiDvwM91nHbYuBXF`, branch `codex/portfolio-dil-ui-0.2.0-rc.1` through `96144bc`) Ready. Hosted Chromium verification at 1280 px and 390 px in light and dark passed across `/`, `/playground`, and `/admin/login`: HTTP 200 on `/` and `/data/cv.pdf` (`application/pdf`), single project-wide `[data-dil-theme]` root provider (`providerCount: 1`), live `mode="system"` light↔dark switching, all 7 homepage sections (`Hero`, `Skills` 5 cards, `Experience`, `Education` GPA badge, `Projects` 6 cards, `Blog`, `Contact` 3 links), Terminal `whoami` history recall, hosted real CV PDF canvas + zoom (`125%`) + Escape focus return to `terminal-input`, desktop `/playground` navigation, mobile drawer open/Escape/Contact scroll, zero horizontal overflow, and zero page errors. [Full M3 commit preview](https://my-portofolio-nextjs-6q8ss6chx-aidilfitra08s-projects.vercel.app/) · [Branch preview](https://my-portofolio-nextjs-git-codex-po-278745-aidilfitra08s-projects.vercel.app/) Production promotion remains pending.

## Handoff on this laptop

Use the main portfolio checkout on branch `codex/portfolio-dil-ui-0.2.0-rc.1` in Codex, Cursor, Antigravity, or GitHub Copilot. Let one agent edit the checkout at a time.

- Start with `git status --short --branch` and `git diff`. Read the current changes and keep any uncommitted or untracked work. The verified Vercel preview above corresponds to its listed commit.
- Before changing code, read the same local skill instructions from `C:/Users/Laptop/.codex/skills/`. Use `systematic-debugging/SKILL.md`, `test-driven-development/SKILL.md`, and `verification-before-completion/SKILL.md` for bug fixes. Use `writing-plans/SKILL.md` before planning a new multi-step milestone. The files can be opened directly in any local editor.
- Reproduce the finding, make a focused change, and run `npm run lint`, `npm run typecheck`, and `npm run build`. Check the affected UI or API when behavior changes. Before returning the checkout, record completed milestones, verification results, blockers, and the next unchecked item here and in the [Notion migration tracker](https://app.notion.com/p/42454d9e211581919c42cf830ed5c824?pvs=204). If the agent cannot access Notion, record the pending tracker update here with enough detail for the next agent to post it. Keep edits on the migration branch. Production promotion is a separate milestone.

### Current handoff checkpoint

- Workspace: `D:/Projekan New Phase/my-portofolio-nextjs`, branch `feat/phase4-theme-richtext-polish` (branched from `origin/main` `ea33162`, plus synced `ff4f4a7` smoke-check doc note, user's live-saved `neobrutalism` data commit `1c8b326`, and Batch 1 `9390a97`). Sibling `D:/Projekan New Phase/dil-ui` has branch `feat/theme-tokens-v0.2.0-rc.2` (`ede27c7`, packed as `vendor/dil-ui-0.2.0-rc.2.tgz`). Previous M3 commits merged into `main`:
  - `2a71397` — `feat: migrate education section to dil-ui card and badge`
  - `de033be` — `feat: migrate experience section to dil-ui card and badge`
  - `cc89007` — `feat: migrate skills section to dil-ui card and badge`
  - `d104dc4` — `docs: record education, experience, and skills dil-ui migration`
  - `462a063` — `feat: migrate blog section to dil-ui card`
  - `a122bb1` — `feat: migrate projects section to dil-ui cards, badges, and controls`
  - `8a27553` — `refactor: organize portfolio components, hooks, and shared theme provider under src`
  - `14207e7` — `docs: record blog, projects, and src folder refactor handoff`
  - `f3daf2a` — `feat: migrate hero terminal, typewriter, and cv dialog to dil-ui`
  - `7abcbee` — `feat: migrate navbar to dil-ui NeoNavbar adapter`
  - `996f1cd` — `docs: record hero, pdf viewer, and navbar dil-ui migration`
  - `a5d2668` — `feat: migrate admin login, dashboard, and editors to dil-ui primitives`
  - `636812a` — `refactor: promote PortfolioThemeProvider to project-wide root layout`
  - `4bda038` — `docs: record admin portal and project-wide theme provider completion`
  - `cc05eb4` — `chore: configure metadataBase in root layout metadata` (pushed to `origin/codex/portfolio-dil-ui-0.2.0-rc.1`, clearing the Next.js build warning)
  - `e41225a` — `docs: record hosted vercel preview verification for full m3 migration`
  - `ba732fa` — `feat: sync portfolio data and cv pdf with latest latex-cv`
  - `34e8abc` — `feat: add pluggable supabase/backend portfolio store and migration cli`
  - Followed by this documentation handoff commit (also pushed to `origin`). Run `git status --short --branch` and `git log -10 --oneline` before resuming.
- Migration status: **Core portfolio M3 migration is complete and pushed to `origin/codex/portfolio-dil-ui-0.2.0-rc.1`.**
  - **100% of public homepage surfaces** (`Navbar`, `HeroSection` + `PDFViewer`, `SkillsSection`, `ExperienceSection`, `EducationSection`, `ProjectsSection`, `BlogSection`, `ContactSection`) are migrated to `dil-ui@0.2.0-rc.1`.
  - **100% of admin routes and editors** (`/admin/login`, `/admin/dashboard`, `EditHeader`, `CVUpload`, `EditSkills`, `EditEducation`, `EditExperience`, `EditProjects`, `EditBingo`, `AccordionItem`) are migrated to `dil-ui@0.2.0-rc.1` with auth and persistence unchanged.
  - **Project-wide `ThemeProvider`**: `PortfolioThemeProvider` (`theme="retroterminal"`, `mode="system"`) now wraps the entire application once in `src/app/layout.tsx` (zero duplicate section/page providers).
  - **Clean `src/` architecture**: routes/API/colocated editors in `src/app/`, shared providers/layout/sections/shared/experimental in `src/components/`, hooks in `src/hooks/`, domain logic in `src/lib/`.
- Verification (run fresh through `cc05eb4`):
  - `npm run lint` — 0 errors, 0 warnings.
  - `npm run typecheck` (`next typegen && tsc --noEmit`) — passed.
  - `npm run build` (Next.js 16.4.6 production build) — passed with **0 warnings** (`metadataBase` configured).
  - Local production Chromium checks passed at `1280×800` and `390×844` in `light` and `dark`: confirmed single root `[data-dil-theme]` provider (`providerCount: 1`) across `/`, `/playground`, `/admin/login`, and `/admin/dashboard`, live `mode="system"` light↔dark switching, real CV PDF canvas + Escape dismissal under the root provider, full admin login/6-tab/save/logout flow (including legacy single-entry education + missing Bingo data), zero console/page errors, and zero horizontal overflow.
- Release baseline: `dil-ui@0.2.0-rc.1` is live in production on [www.aidildev.space](https://www.aidildev.space/) (`dpl_98prSvGd69Za8PThrQgXGkTM42G4`, Ready, verified at 1280 px and 390 px in light and dark with updated Nov 24 CV data & PDF, `/api/portfolio`, single root ThemeProvider, and zero errors).
- Commit discipline: commit per clean feature or cohesive refactor batch (`feat:` / `fix:` / `refactor:` separate from `docs:` handoff commits), and update both this guide and Notion after each verified batch so handoffs stay synchronized across agents.
- Next task (on branch `feat/phase4-theme-richtext-polish`):
  1. **Batch 2 — Injection-Safe Rich-Text / Formatted Content Editing in Admin**: restricted Markdown/safe AST parser & React renderer (bold, italic, inline code, links, lists; zero raw HTML execution, strict `http:`/`https:`/`mailto:` protocol allowlist, server-side validation) wired into Header bio, Experience responsibilities, and Project descriptions with TDD unit tests.
  2. **Batch 3 — Editorial Landing Page UI/UX Craft Review (Anti-"AI Slop" Polish)** across Hero, Skills, Experience, Education, Projects, Blog, and Contact.
  3. **Batch 4 — Playground Inventory & Rollout Plan** (`src/app/playground/*`) + publish `dil-ui@0.2.0-rc.2` to npm (swapping `vendor/dil-ui-0.2.0-rc.2.tgz` back to the registry version) and continue the Future `dil-ui` backlog.
