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

Keep admin credentials and the GitHub token on the server. Values with the `NEXT_PUBLIC_` prefix are included in client bundles. Local admin edits can update files under `public/`; inspect the working tree after verification.

See [Start here](START_HERE.md) for the contributor workflow.
