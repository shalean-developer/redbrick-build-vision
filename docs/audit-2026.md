# Repository audit, December 2026

Audited: `main` at `406261f`, plus the three Plesk deployment branches.

## What was there

A Next.js 16 marketing site with Tailwind and 48 generated interface components. It had one server feature, `/api/contact`, which emailed enquiries through Resend. There was no database, sign-in, dashboard, file upload or automated test.

## Problems found and what was done

| Area | Finding | Result |
| --- | --- | --- |
| Build | `npm ci` failed because the lockfile did not match `package.json` | Lockfile rebuilt |
| Security | 9 known vulnerabilities in production packages, one critical (Next.js) | Updated; `npm audit` reports 0 |
| Security | The contact endpoint had no rate limit, spam protection or origin check | All added |
| Workflow | Enquiries were emailed only. If email failed, the enquiry was lost | Stored first, then emailed |
| Workflow | The careers form said "Application Submitted!" but sent nothing | Now stored and emailed |
| Trust | Unsupported claims such as "Get a Quote in 24 Hours" and "certified professionals" | Removed; a test keeps them out |
| Trust | An invented testimonial and invented suburb captions in unused code | Deleted |
| Trust | Three undated job adverts nobody has confirmed | Kept in `lib/careers.ts`, hidden |
| Trust | Legal pages gave an old Waterfront address | Corrected to 17 Postma St, Bellville |
| Content | 25 gallery files were only 10 different photos; two were described as the wrong trade | 10 kept and described by what is visible |
| Content | Search-engine jargon was shown to visitors; articles had no text styling | Rewritten and styled |
| SEO | Internal links pointed at redirects; most city pages only redirected | Links go straight to the page |
| Quality | Most generated components were unused | Removed |

## Removed on purpose

- Tailwind and the generated component library: replaced by one stylesheet, `app/globals.css`.
- `services/[service]/[city]` and `locations/[city]`: these addresses still work and redirect as before.
- Vercel Speed Insights: the site is moving to Plesk, where it cannot run.
- Placeholder images and the unused testimonial and "authority" sections.

## Asked for but not built, and why

- Home Improvements and Property Development pages: nothing in the repository shows the business offers these separately from Construction and Renovations.
- A testimonials page: there are no verified testimonials. Published ones appear on the homepage.
- Editing service text, SEO and guides in the dashboard: these change rarely and stay under version control.

## Known limits

- SQLite suits one server process. Do not run several copies of the app against one `DATA_DIR`.
- Node.js still labels its built-in SQLite module experimental on version 22 and prints a warning.
- React 18 works but Next.js 17 will require React 19.
- Uploaded files are checked by type, not scanned for viruses. Staff download them; they never open on the site.
- Dashboard sign-in uses a password only. There is no second factor.
