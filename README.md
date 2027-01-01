# Team Edlick Construction

Website and staff dashboard for Team Edlick Construction, Bellville, Cape Town. Next.js, React and TypeScript, with a SQLite database built into Node.js. There is no separate database server.

The repository is called `redbrick-build-vision`; the business and the website are Team Edlick. The name is set in `lib/site.ts`.

## Run it

Node.js 22.13 or newer.

```sh
npm ci
cp .env.example .env.local
npm run admin:create   # asks for the first administrator's email and password
npm run dev            # website at http://localhost:3000, dashboard at /admin
```

## Check it

```sh
npm run lint && npm run typecheck && npm test
npm run build && npm run test:e2e
```

Browser tests use their own database in `test-results/` and a fake email service. They never touch real data or send real email.

## Where things are

| Path | What it holds |
| --- | --- |
| `app/(site)` | Public pages |
| `app/admin` | Staff dashboard |
| `app/api/contact` | Receives quote requests and job applications |
| `lib/services.ts`, `lib/projects.ts`, `lib/blog.ts` | Website content that changes rarely |
| `lib/server` | Database, sign-in, files and email. Never sent to the browser |
| `DATA_DIR` (default `data/`) | Private data: `site.db`, `uploads/`, `backups/`. Never committed |

Staff manage enquiries, customers, quotations, new projects with photos, testimonials, a plan of Google Business Profile posts, and accounts in the dashboard. The plan does not post to Google: staff copy each post there and record it. Service text, guides and page titles stay in the code, where each change is reviewed and can be undone.

## Two kinds of build

- `npm run build`: the full site. Needs a Node.js host.
- `npm run build:preview`: static files for staging in `out/`. No dashboard; forms open WhatsApp; hidden from search engines.

See [deployment and rollback](docs/plesk-deployment.md), [release report](docs/release-2.0.md) and [audit](docs/audit-2026.md).
