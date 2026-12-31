# Release report: version 2.0, December 2026

## Status

- **Staging:** built files are on `deploy/plesk-public` (`64021e9`). Plesk does not fetch that branch by itself: on 22 December 2026 `https://www.dev.faraios.com/b/team-edlick/` still showed an older design. Pull the branch in Plesk to finish.
- **GitHub Actions:** no job has run. GitHub refused to start them because the account is locked over a billing issue. The results below come from running the same steps by hand.
- **Production:** live at `https://teamedlick.co.za` since 22 December 2026, release 2.0.2 (`fbcf3a0`). All 65 pages checked on the live site. The version before 2.0 is `bf38bef`. Data is in `/var/www/vhosts/teamedlick.co.za/teamedlick-data`.

## Changed

- Every public page redesigned around one design system: navy, brick red, warm white, Archivo type.
- New: FAQ page, a page per project, project filter, quote form with location, budget and file upload.
- New staff dashboard: overview and 30-day report, enquiries, customers, quotations (print or email), projects with photos, testimonials, staff accounts, activity log.
- Phone numbers, address, page addresses and guides are unchanged.

## Owner's decisions, 22 December 2026

- **Brand:** Team Edlick. New logo, redrawn as a vector from the picture supplied. The site's red now matches it. The header leaves out the slogan because it is unreadable at that size.
- **Jobs:** the three adverts are confirmed open and shown. Remove them from `lib/careers.ts` when filled.
- **VAT:** not registered. Quotations, quotation emails and the terms say so.
- **Reviews:** only on Google, so the site links there. Ratings and quotes are not copied, because they go out of date.
- **Areas:** 25 area pages, up from 1, in `lib/locations.ts`, plus the Cape Town page. Each covers local ground, weather, housing and rules. Work in that area is claimed only where a project page records it. Old addresses are unchanged.
- **Terms rewritten**, not reviewed by a lawyer:
  - "maintains appropriate insurance coverage" removed, because nobody has confirmed it. Clients are told to ask for current details.
  - The three-month cover on parts and labour for repairs is stated (Consumer Protection Act, section 57).
  - The liability limit now applies only as far as the law allows.
  - New terms no longer apply to jobs already accepted, and prices change only with written agreement.
- **Project areas and years**, given on 31 December 2026 and kept in `lib/projects.ts`. The two roof photos are one Sea Point job, so they share a page and the old address redirects. Both house builds are filed under Construction. Renovations has no job of its own yet and uses the shelving photo.

## Design and SEO audit, 22 December 2026 (evening)

| Found | Fixed |
| --- | --- |
| Projects page jumped while loading (layout shift 0.196) because the font arrived late | Font is loaded early with a size-matched fallback |
| Nine guides were full of trade jargon, had no dates or photos, and some titles were 80 characters | Rewritten in plain words with a short answer, photo and dates. Addresses and price ranges unchanged |
| `/services`, `/locations/cape-town` and `/services/construction` used the same heading | Each has its own |
| "Renovations Services", thin project descriptions | Corrected and extended |
| Every page shared one picture on WhatsApp and Facebook | 10 job photos, matched to the service or project |
| Service pages did not link to area pages | Each lists the areas where that service matters most |
| No opening hours, map position, `favicon.ico` or proper Apple icon | Added. Hours and position come from the Google Business Profile |
| Phone: address and hours wrapped badly, pale strip under the footer, long breadcrumbs took two lines | Fixed |

Tests now fail if a title is over 65 characters, a description is outside 100 to 160, a heading repeats, a sharing image is missing, or a guide has a broken link.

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
| Unit and integration tests | 26 of 26 |
| Browser tests against the production build | 11 of 11 |
| Every public page at 7 widths, 320 to 1920 px | No sideways scrolling, broken links, broken images or console errors |
| Accessibility scan (axe, WCAG 2.2 A and AA) | No detectable problems on 16 public and 7 dashboard pages, phone and desktop |
| `server.cjs`, admin creation, backup, rollback, restore | Pass |

Checked on the live site on 22 December 2026: a quote request with a picture was saved, and the owner received both the notification and the customer receipt through Resend.

Not tested: Safari and Firefox, physical phones, and page speed on the live server. 

Do not host the full site on Vercel or similar serverless hosting: it has no permanent disk, so enquiries, uploads and accounts would not be kept.

Rollback and backup steps: [plesk-deployment.md](plesk-deployment.md).
