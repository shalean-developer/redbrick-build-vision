# Release report: version 2.0, December 2026

## Status

- **Staging:** built files are on `deploy/plesk-public` (`64021e9`). Plesk does not fetch that branch by itself: on 22 December 2026 `https://www.dev.faraios.com/b/team-edlick/` still showed an older design. Pull the branch in Plesk to finish.
- **GitHub Actions:** no job has run. GitHub refused to start them because the account is locked over a billing issue. The results below come from running the same steps by hand.
- **Production:** not deployed. `teamedlick.co.za` expired on 24 October 2026 and does not resolve. The owner must renew or restore it with Absolute Hosting first.

## Changed

- Every public page redesigned around one design system: navy, brick red, warm white, Archivo type.
- New: FAQ page, a page per project, project filter, quote form with location, budget and file upload.
- New staff dashboard: overview and 30-day report, enquiries, customers, quotations (print or email), projects with photos, testimonials, staff accounts, activity log.
- Phone numbers, address, page addresses and guides are unchanged.

## Database

The site had no database. Migration 1 (`initial`) creates it. It was tested up, down to empty and up again, and a deliberately failing migration left nothing behind. No existing data was touched, because there was none.

## Security

Passwords hashed with scrypt; session tokens stored only as hashes in an HttpOnly cookie, 12 hours; six sign-in attempts per account per 15 minutes; every dashboard page and action checks the user itself; administrator-only deletion, export and accounts; uploads checked by content, stored privately under random names; eight form submissions per address per hour, a hidden spam field and an origin check; security headers including a content security policy; visitor addresses kept only as hashes.

## Search engines

Unique title, description and canonical address on every page; sitemap matches the crawlable pages exactly; business, service, article, FAQ and breadcrumb data; old addresses redirect once; staging and dashboard hidden from search.

## Test results

Run on 22 December 2026 after a clean `npm ci`.

| Check | Result |
| --- | --- |
| `npm audit` | 0 vulnerabilities |
| Lint, type check | Pass |
| Unit and integration tests | 23 of 23 |
| Browser tests against the production build | 11 of 11 |
| Every public page at 7 widths, 320 to 1920 px | No sideways scrolling, broken links, broken images or console errors |
| Accessibility scan (axe, WCAG 2.2 A and AA) | No detectable problems on 15 public and 7 dashboard pages, phone and desktop |
| `server.cjs`, admin creation, backup, rollback, restore | Pass |

Not tested: real email delivery (no Resend key), the full site on Plesk, Safari and Firefox, physical phones, and page speed on the real host.

Do not host the full site on Vercel or similar serverless hosting: it has no permanent disk, so enquiries, uploads and accounts would not be kept.

Rollback and backup steps: [plesk-deployment.md](plesk-deployment.md).
