# Start here

## Local development

Use the Node version supported by the locked Next.js and ESLint toolchain. Node 24 LTS is the recommended starting point for this checkout. Install from the committed npm lockfile so the local versions match the project's declared dependencies.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Create a local `.env.local` only for the features you need. See [Environment variables](ENV_TEMPLATE.md). The homepage reads `public/data/portfolio.json`. The blog feed and some playground routes require additional configuration.

## Where to make changes

| Area | Entry point |
| --- | --- |
| Public homepage and sections | `src/app/page.tsx`, `src/components/layout/Homepage.tsx`, `src/components/sections/` |
| Site layout, root theme provider, and styles | `src/app/layout.tsx`, `src/components/providers/PortfolioThemeProvider.tsx`, `src/app/globals.css` |
| Portfolio data, store, and CV | `public/data/portfolio.json`, `public/data/cv.pdf`, `src/lib/portfolio.ts`, `src/lib/portfolio-store.ts` |
| Admin UI and writes | `src/app/admin/`, `src/app/api/admin/`, `src/lib/auth.ts` |
| Playground | `src/app/playground/`, `src/app/playground/components/PlaygroundShell.tsx`, `src/proxy.ts` for route restrictions |

Keep the homepage data loader on the server path. Add client boundaries where state, browser APIs or handlers require them. Keep public portfolio data separate from credentials. Check the proxy and route configuration before changing playground navigation or access rules.

## Verification

Run `npm run lint`, `npm run typecheck` and `npm run build`. The typecheck script generates Next.js route types and runs the TypeScript 7 compiler. ESLint 10 runs directly with the Next.js flat config. Its TypeScript parser uses the TypeScript 6 compatibility API supplied by the lockfile. See the [migration plan](DIL_UI_MIGRATION.md) for the current lint baseline.

For interface changes, check desktop and mobile in light and dark. For admin changes, verify validation and save behavior locally with disposable data. Vercel admin writes can commit to the configured GitHub repository. Use a test repository for end-to-end write checks.

## Working on shared UI

Start with the [dil-ui migration plan](DIL_UI_MIGRATION.md). Use existing app components until the package and coverage gates pass. Keep route-specific layout and workflows here. When a primitive is introduced into dil-ui, verify it in all six built-in theme and mode combinations before replacing the local implementation.
