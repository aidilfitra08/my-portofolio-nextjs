# AidilDev — Personal Portfolio (Next.js)

Personal portfolio, admin CMS, and interactive developer playground for **Aidil Fitra** ([www.aidildev.space](https://www.aidildev.space)), built with Next.js 16 App Router, React 19, TypeScript 7, Tailwind CSS v4, and the [`dil-ui`](https://www.npmjs.com/package/dil-ui) component library.

## Highlights

- **Dynamic `dil-ui` Themes & Typography:** Switch site-wide between `Retro Terminal` (JetBrains Mono), `Neo-Brutalism` (Lexend), and `Glassmorphism` (Source Serif 4 + Geist Sans) in `system`, `light`, or `dark` mode from the Admin dashboard—complete with theme-authentic section framing and a live browser-tab favicon driven directly by `dil-ui` tokens.
- **Admin Dashboard (`/admin`):** Manage Appearance, Header & Hero Snapshot (including CV PDF upload), Skills, Education, Experience, Projects (with multi-image uploads & visibility toggles), and Playground Bingo.
- **Injection-Safe Rich-Text Authoring:** Restricted Markdown formatting (**bold**, *italic*, `` `code` ``, allowlisted `http:`/`https:`/`mailto:` links, bullet & numbered lists) rendered via pure React AST (zero `dangerouslySetInnerHTML`) with server-side validation and full SSR crawlability.
- **Pluggable Portfolio Storage + Migration CLI:** Defaults to local/GitHub JSON (`public/data/portfolio.json`), with first-class support for Supabase (`PORTFOLIO_DATA_SOURCE=supabase`) or a custom REST backend (`PORTFOLIO_DATA_SOURCE=backend`), plus `npm run migrate:data` for push/pull/SQL seed exports.
- **Interactive CV Viewer:** In-browser PDF.js viewer accessible on both desktop (and via the interactive hero terminal `cv` command) and mobile, with direct PDF download fallback.
- **Interactive Playground (`/playground`):** 17 developer utilities, interactive demos, and mini-games—including Format Converter (CSV/JSON/YAML/XML/TSV/TOON), Secret Generator, LLM Token Counter, IP Checker, HTML Viewer, Monaco Code Test Sandbox, AI Assistant, WebSocket Chat Room, Realtime Clock, Bingo, Easter Egg Hunt, and more.

## Tech Stack

- **Framework:** Next.js 16.4 (App Router, Turbopack), React 19.3
- **Language & Tooling:** TypeScript 7 (`@typescript/native`), ESLint 10 (Next.js flat config)
- **Design System & Styling:** [`dil-ui`](https://github.com/aidilfitra08/dil-ui), Tailwind CSS v4, FontAwesome 7
- **Fonts:** JetBrains Mono, Lexend, Source Serif 4, Geist (self-hosted via `next/font/google`)
- **Storage & Integrations:** JSON / GitHub Contents API (Vercel), Supabase PostgREST, Custom REST API, Medium RSS (`/api/medium`), PDF.js (`pdfjs-dist`)

## Getting Started

Install from the committed lockfile and run the local dev server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create `.env.local` only for the integrations you want to test locally—see [Environment variables](guide/ENV_TEMPLATE.md) and [Start here](guide/START_HERE.md).

## Scripts & Verification

```bash
npm run dev            # Start Next.js dev server (Turbopack)
npm run lint           # ESLint 10 (zero errors/warnings)
npm run typecheck      # next typegen && tsc --noEmit (TypeScript 7)
npm test               # Node unit tests (theme, safe rich-text, dynamic favicon, migration CLI)
npm run build          # Production build
npm run start          # Serve production build locally
npm run migrate:data   # Push/pull portfolio data between JSON, Supabase, SQL, or custom backend
npm run generate-hash  # Generate bcrypt ADMIN_PASSWORD_HASH
```

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx                 # Root layout, Google Fonts, SEO/icon metadata, PortfolioThemeProvider
│   ├── globals.css                # Tailwind v4 + dil-ui token surface/typography utilities
│   ├── page.tsx                   # Public portfolio homepage
│   ├── admin/                     # Admin login, dashboard, and section editors
│   ├── api/                       # /api/portfolio, /api/admin/*, /api/medium, /api/simple-ai-agent
│   └── playground/                # 17 interactive utilities, demos, and games
├── components/
│   ├── providers/                 # Project-wide PortfolioThemeProvider + live dynamic favicon sync
│   ├── layout/                    # Homepage, Navbar (NeoNavbar), Footer
│   ├── sections/                  # Hero, Skills, Experience, Education, Projects, Blog, Contact
│   └── shared/                    # SafeRichText, PDFViewer, AuthGate, FaviconTester, etc.
├── hooks/                         # Shared client hooks
└── lib/                           # Portfolio store, theme validation, safe rich-text, dynamic favicon, auth
public/
├── data/                          # portfolio.json, cv.pdf, assets
└── favicon*.{ico,svg}, icon-192.png, apple-touch-icon.png
scripts/                           # Portfolio migration CLI & unit tests, auth hash helpers
guide/                             # START_HERE.md, ENV_TEMPLATE.md
supabase/migrations/               # 001_portfolio_documents.sql
```

## Documentation

- [Start here (`guide/START_HERE.md`)](guide/START_HERE.md) — local setup, architecture entry points, and verification workflow
- [Environment variables (`guide/ENV_TEMPLATE.md`)](guide/ENV_TEMPLATE.md) — Admin auth, GitHub, Supabase, custom backend, and Playground config
- [Contributing (`CONTRIBUTING.md`)](CONTRIBUTING.md)
- [`dil-ui` rollout & consumer history](https://github.com/aidilfitra08/dil-ui/blob/main/docs/consumer-migration-history.md) — archived in the `dil-ui` repository after `dil-ui@1.0.0` shipped

## Author

**Aidil Fitra**

- Website: [www.aidildev.space](https://www.aidildev.space)
- GitHub: [@aidilfitra08](https://github.com/aidilfitra08)
- LinkedIn: [aidil-fitra](https://www.linkedin.com/in/aidil-fitra)
- Email: [aidil.fitra.work@gmail.com](mailto:aidil.fitra.work@gmail.com)

## License

MIT — see [LICENSE](LICENSE).
