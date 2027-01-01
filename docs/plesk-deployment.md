# Plesk deployment and rollback

## Staging

`https://www.dev.faraios.com/b/team-edlick/` is the static preview. Pushing to `deploy/plesk-static` runs `.github/workflows/plesk-preview.yml`, which builds it and commits the files to `deploy/plesk-public`. Then pull that branch in Plesk under Git; it does not update by itself.

To undo a staging release, revert the last commit on `deploy/plesk-public`, push, and pull it in Plesk.

## Production

On 22 December 2026 `teamedlick.co.za` was registered, resolving and served over HTTPS again, still with the design from before 2.0. The release is on `deploy/plesk-20261112`. The last version before it is `ce813d8`.

1. **Files:** Domains, teamedlick.co.za, Git. Pull and deploy `deploy/plesk-20261112` to `/teamedlick-app`.
2. **Node.js:** version 22.13 or newer (24 was selected), production mode, document root `/teamedlick-app/public`, startup file `server.cjs`.
3. **Environment variables**, before the first build:
   - `DATA_DIR`: a private folder outside `/teamedlick-app` and every document root, for example `/var/www/vhosts/teamedlick.co.za/teamedlick-data`. Use the full path.
   - `RESEND_API_KEY` and `CONTACT_FROM` (an address on a domain verified in Resend). Without them enquiries are saved but nobody is emailed.
   - `CONTACT_TO`, or set the address in the dashboard.
On this server **Deploy now** also installs, builds and restarts by itself (about a minute), so steps 4 and 6 are only needed if that fails. Keep folders in `public` from sharing a name with a page: LiteSpeed adds a slash to them.

4. Click **NPM install**. Then **Run script**: `build`. It creates the database. The build does not need the development packages.
5. **Run script**: `admin:create -- you@example.com Your Name`. It shows a temporary password once. Change it under Settings.
6. **Restart App**.
7. Check every page, `/sitemap.xml`, one test enquiry with a photo, the dashboard and the notification. Delete the test enquiry. Then submit the sitemap in Google Search Console.

Expect a few minutes of errors between steps 1 and 6. The proxy must send `X-Real-IP` or `X-Forwarded-For` and accept 45 MB requests.

## Backups

A Plesk scheduled task runs `scripts/db.mjs nightly` at 02:00 with `DATA_DIR` set. It writes `DATA_DIR/backups/nightly-<date>/` with a checked copy of the database and the uploads, and keeps the newest 14. Uploads are linked, not copied, so they take no extra space.

These backups are on the same server. Download one regularly: File Manager, `teamedlick-data/backups`, select a folder, Archive, then download. Someone who asks to be deleted disappears from the backups after 14 days. Delete downloaded copies too.

```sh
npm run db -- nightly           # the same backup by hand
npm run db -- backup            # database only, kept until you delete it
```

**Restore:** stop the app. Rename `site.db`, `site.db-wal`, `site.db-shm` and `uploads` in `teamedlick-data`. Copy `site.db` and `uploads` from the backup folder in their place. Start the app.

## Rollback

- **Code:** stop the app, check out the previous revision, `npm ci --include=dev && npm run build`, start. Versions before 2.0 do not use the database, so leave `DATA_DIR` alone.
- **Data:** stop the app, move `site.db`, `site.db-wal` and `site.db-shm` aside, copy the backup in as `site.db`, start.
- **Database version:** `npm run db -- rollback <version>` backs up first. Rolling back to 0 removes every table. The app migrates forward again when it starts, so change the code first.

---

The notes below were made in November 2026.
## Migration checkpoint — 12 November 2026

- Existing Plesk Git repository points to `shalean-developer/faraios`, master,
  deploying automatically into `/httpdocs`. It was not modified.
- Added the correct public HTTPS repository with manual deployment to
  `/teamedlick-app`, branch `deploy/plesk-20261112`.
- Deployed application revision `bf38bef46f0b8b8c3136aa1897259984867ba35a`.
- Selected Node.js 24.22.2, production, application root `/teamedlick-app`,
  document root `/teamedlick-app/public`, startup file `server.cjs`.
- Plesk clean install succeeded (355 packages). Initial build failed with EAGAIN
  after requesting 19 workers; the two-worker configuration then built all 46
  pages successfully. Node.js enabled, idle pending first request.
- Certificate named `Lets Encrypt teamedlick.co.za` expired 26 September 2026;
  apex and www reported Not Secured. Renewal has not been performed.
- Original apex A record: `216.198.79.1`, TTL 3600, record ID 95214. Existing www
  CNAME points to `teamedlick.co.za`. No website AAAA record was shown.
- Edited apex A record to `104.238.222.122` and submitted OK; the DNS zone then
  required Update. Clicked Update, but browser connection stalled before a
  post-save observation. CHECK WHETHER APPLIED before making further changes.
- Mail and verification DNS records were not edited. Vercel was not removed.
- Outstanding: confirm applied/public DNS and authoritative nameservers, renew
  SSL, verify Passenger origin/public HTTPS, configure RESEND_API_KEY securely,
  and verify contact delivery with an authorized test. The Allanux client-area
  session redirected to login when opening Domains.

## Public DNS and registry blocker confirmed

On 12 November 2026:

- Verified the saved Plesk apex A record is `104.238.222.122`, with www CNAME
  pointing to apex. The previous Update completed.
- Local hosting resolver sees those records, but independent Cloudflare
  (1.1.1.1) and Google (8.8.8.8) resolvers return ENOTFOUND for public A and NS.
- With owner consent to Let's Encrypt terms, attempted apex + www HTTP-01 SSL
  issuance. It failed with ACME DNS NXDOMAIN, not an application build error.
- Queried the official CO.ZA registry WHOIS server
  `coza-whois.registry.net.za:43` for `teamedlick.co.za`:
  registrar Absolute Hosting (`https://absolutehosting.co.za/`), registry expiry
  `2026-10-24T19:04:30Z`, updated `2026-11-03T19:15:12Z`;
  statuses inactive, pendingDelete, serverHold, clientTransferProhibited and
  serverTransferProhibited. Registered nameservers are ns1/ns2.allanuxweb.co.za.
- Root blocker is domain registration expiry/hold. Owner must arrange renewal
  or restoration with Absolute Hosting; no purchase or payment was made.
- Once registrar restores the domain and public delegation resolves, retry SSL,
  verify Passenger and public HTTPS, and configure/verify contact email.
