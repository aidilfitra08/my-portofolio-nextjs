# Environment variables

Create `.env.local` manually at the repository root for local development. Configure deployed values through the hosting platform. List new variables here when adding an integration.

| Variable | Used by |
| --- | --- |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` | Server-side admin credential verification. Use the bcrypt hash produced by `npm run generate-hash`. |
| `GITHUB_TOKEN`, `GITHUB_OWNER`, `GITHUB_REPO` | Vercel admin writes for portfolio data, CVs and project images. |
| `MEDIUM_URL` | The server-side Medium RSS route. |
| `AI_BACKEND_URL` | The server-side AI agent route. |
| `NEXT_PUBLIC_REST_API_URL` | Client-side playground authentication and AI chat requests. |
| `NEXT_PUBLIC_WEB_SOCKET_URL` | Client-side chat room WebSocket base URL. |
| `VERCEL` | Hosting platform flag used by the admin routes to choose GitHub storage. |
| `PORTFOLIO_DATA_SOURCE` | Optional portfolio data backend: `json` (default), `supabase`, or `backend`. |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_ANON_KEY` | Server-side Supabase REST storage when `PORTFOLIO_DATA_SOURCE=supabase` and for `npm run migrate:data -- --target supabase`. |
| `PORTFOLIO_SUPABASE_TABLE`, `PORTFOLIO_DATA_KEY` | Optional Supabase table name (default `portfolio_documents`) and document slug (default `default`). |
| `PORTFOLIO_BACKEND_URL`, `PORTFOLIO_BACKEND_API_KEY`, `PORTFOLIO_BACKEND_SAVE_METHOD` | Custom REST backend endpoint, optional Bearer/API key, and save HTTP method (`PUT` default or `POST`) when `PORTFOLIO_DATA_SOURCE=backend`. |

### Migrating `public/data/portfolio.json` to Supabase or a custom backend

1. For Supabase, run `supabase/migrations/001_portfolio_documents.sql` once in the Supabase SQL Editor.
2. Validate and preview locally without writing remotely:
   - `npm run migrate:data -- --target supabase --dry-run`
   - `npm run migrate:data -- --target backend --dry-run`
3. Push `public/data/portfolio.json` to your target store:
   - Supabase: `npm run migrate:data -- --target supabase`
   - SQL upsert file: `npm run migrate:data -- --target sql --out supabase/seed-portfolio.sql`
   - Custom backend: `npm run migrate:data -- --target backend --url https://your-api.example.com/v1/portfolio`
4. Pull remote data back into JSON anytime:
   - `npm run migrate:data -- --pull --source supabase --out public/data/portfolio.json`
   - `npm run migrate:data -- --pull --source backend --out public/data/portfolio.json`

Keep admin credentials and the GitHub token on the server. Values with the `NEXT_PUBLIC_` prefix are included in client bundles. Local admin edits can update files under `public/`; inspect the working tree after verification.

See [Start here](START_HERE.md) for the contributor workflow.
