# Thomas LLC — Claude Code Handoff

This document is the handoff brief for inspecting, finishing, and deploying the `thomasllc-app` project. Read it before changing code or server configuration.

## 1. Project identity

- Repository: `https://github.com/Catch-World-Designs/thomasllc-app.git`
- Branch: `main`
- Current known commit: `505d32b` — `Prepare Next.js app for GitHub and cPanel deployment`
- Local project root used during development: `C:\Users\dell\Downloads\thomasllc-app\thomasllc-app`
- Production domain: `https://thomaseverettejrllc.com`
- Hosting: Namecheap shared hosting, cPanel, CloudLinux Node.js Selector / Passenger
- Server account: `/home/oaklbdes`
- Current GitHub-cloned source directory on server: `/home/oaklbdes/thomasllc-app-github2-source`
- Previous live application directory: `/home/oaklbdes/thomasllc-app`

Do not delete the previous directory until the new deployment has been verified and the database, `.env`, uploads, and private storage have been backed up.

## 2. Technology stack

- Next.js `15.4.x`, App Router
- React `19.1.x`
- TypeScript `5.8.x`
- Node.js `20.x` required by `package.json`
- Prisma `6.x` with `@prisma/client`
- SQLite database, normally `prisma/dev.db`
- Custom Node HTTP entrypoint: `app.js`
- cPanel Passenger/CloudLinux deployment
- CSS Modules plus global CSS; no Tailwind dependency
- GSAP for selected motion effects
- Lucide React icons
- Zod validation
- `bcryptjs` password hashing and `jose` authentication/token utilities
- Resend integration for email when configured
- Google reCAPTCHA support when configured
- `sharp` for Next image optimization and local image tooling
- `@next/bundle-analyzer` available through `ANALYZE=true`

The application is not a traditional React SPA. Do not add Prerender.io, `react-helmet-async`, or blanket `React.lazy`. Use Next.js Metadata API, `sitemap.ts`, `robots.ts`, `next/image`, `next/dynamic`, and `next/font` where appropriate.

## 3. Important project files

### Application and routing

- `src/app/layout.tsx` — root layout, global metadata, CSP nonce handling, JSON-LD insertion, site frame
- `src/app/page.tsx` — homepage
- `src/app/[slug]/page.tsx` — content-driven public pages
- `src/app/news/page.tsx` — news index
- `src/app/news/[slug]/page.tsx` — article pages
- `src/app/thomas-everette-jr/page.tsx` — founder page
- `src/app/acquisitions/page.tsx`
- `src/app/affordable-workforce-housing/page.tsx`
- `src/app/investor-relations/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/privacy-policy/page.tsx`
- `src/app/terms-of-use/page.tsx`
- `src/app/not-found.tsx` — custom 404 page
- `src/app/admin/**` — admin UI; should never be in the sitemap
- `src/app/api/**` — API routes; should never be in the sitemap

### Content and site source of truth

- `src/lib/content.ts` — content page map and page slugs
- `src/lib/news-data.ts` — current news/article data and article slugs
- `src/lib/site.ts` — site URL, business description, offices, phone numbers, social links, navigation, image library, SEO keywords
- `prisma/schema.prisma` — database schema
- `src/lib/prisma.ts` — Prisma client setup

Current content-map slugs include:

`about`, `thomas-everette-jr`, `investment-portfolio`, `commercial-real-estate`, `multifamily-investments`, `development-projects`, `companies`, and `news`.

Those pages resolve through the dynamic `[slug]` route. Do not remove them from the sitemap merely because there is no separate physical folder for each one. Verify the dynamic route and `pageContent` lookup together.

### SEO and security

- `src/app/sitemap.ts` — sitemap generated from static routes, `pageContent`, and news data
- `src/app/robots.ts` — allows public content, disallows `/admin/`, `/api/`, and `/storage/`, references `/sitemap.xml`
- `src/components/site/json-ld.tsx` — reusable server JSON-LD component; serializes safely for HTML scripts
- `src/middleware.ts` — CSP nonce, security headers, mutation origin/size checks, legacy redirects, admin/API no-store and admin noindex
- `next.config.ts` — image formats/sizes, redirects, security headers, asset cache headers, bundle analyzer

## 4. Work already completed

The current commit prepared the project for GitHub and cPanel deployment and includes the following work:

### SEO

- Native Next.js Metadata API is used instead of React Helmet.
- Root metadata includes `metadataBase`, title template, description, Open Graph, Twitter metadata, canonical, and index/follow robots directives.
- `lang="en"` is set on the root `<html>` element.
- Sitemap is implemented as `src/app/sitemap.ts`.
- Sitemap uses the content map and news data rather than invented routes.
- Admin, API, login, and storage paths are excluded from crawlable sitemap/robots behavior.
- Robots is implemented as `src/app/robots.ts`.
- Custom `not-found.tsx` exists.
- Dynamic page/article routes use `notFound()` for missing content where implemented; verify this during the final audit.
- JSON-LD infrastructure exists for Organization, Person/office, and article-related structured data.
- WebSite and BreadcrumbList coverage should be audited page-by-page before final release.

### Rendering

- Public page content is server-rendered from local content/data sources.
- The root layout currently has `export const dynamic = "force-dynamic"` because it reads request headers for the CSP nonce and pathname:

  ```ts
  const requestHeaders = await headers();
  const nonce = requestHeaders.get("x-nonce") || undefined;
  const pathname = requestHeaders.get("x-pathname") || "/";
  ```

- This is intentional for the current per-request CSP nonce and root JSON-LD behavior. Do not remove it without redesigning CSP nonce propagation. A future optimization may isolate dynamic nonce handling from public content routes, but it must preserve security and server-rendered HTML.

### Images and performance

- `next/image` is used for meaningful image content in the main site components.
- WebP versions exist for many large PNG/JPEG assets.
- Image configuration requests AVIF and WebP output.
- `sizes` and above-the-fold priority handling were added in the image components; re-audit any newly added image.
- Cache headers are configured for `/images/:path*`.
- `next.config.ts` includes bundle analyzer support.
- Global motion behavior is isolated in site/client components rather than making the whole application a client component.

### Deployment and security

- `app.js` starts Next in production mode through a Node HTTP server and listens on the cPanel-provided `PORT`.
- `package.json` includes `cpanel:setup`, `cpanel:start`, Prisma, typecheck, lint, build, and security audit scripts.
- `.env.example` documents required environment variables without real secrets.
- `.gitignore` excludes `.env`, SQLite databases, storage, uploads, logs, `.next`, `node_modules`, and deployment ZIPs.
- Security headers, CSP, origin checks, request-size limits, no-store behavior for admin/API paths, and admin noindex behavior are present.

## 5. Environment and data rules

Secrets and production data are intentionally not in GitHub. The following must be supplied on the server, either as cPanel environment variables or a server-only `.env` file:

```text
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://thomaseverettejrllc.com
DATABASE_URL=file:./dev.db
AUTH_SECRET=<long random secret, minimum 32 characters>
ADMIN_SEED_EMAIL=<real admin email>
ADMIN_SEED_PASSWORD=<strong unique password>
RESEND_API_KEY=<real key if email is enabled>
EMAIL_FROM=<real verified sender>
ADMIN_NOTIFICATION_EMAIL=<real notification recipient(s)>
PUBLIC_MEDIA_DIR=./public/uploads
PRIVATE_UPLOAD_DIR=./storage/private-uploads
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=<real public key if enabled>
RECAPTCHA_SECRET_KEY=<real private key if enabled>
RECAPTCHA_MIN_SCORE=0.5
```

Never commit `.env`, real passwords, API keys, `prisma/dev.db`, private uploads, or the `storage` directory.

The old live app may contain important data not present in GitHub:

- `/home/oaklbdes/thomasllc-app/.env`
- `/home/oaklbdes/thomasllc-app/prisma/dev.db`
- `/home/oaklbdes/thomasllc-app/storage`
- `/home/oaklbdes/thomasllc-app/public/uploads`

Before switching production traffic, compare and back up these items. Do not run `prisma db push`, migrations, seed scripts, or delete storage without a verified backup and a clear database plan.

## 6. Namecheap deployment status and known failures

GitHub SSH authentication and cloning succeeded. The server clone used:

```text
/home/oaklbdes/thomasllc-app-github2-source
```

The old cPanel app entry originally pointed to:

```text
/home/oaklbdes/thomasllc-app
```

An attempted cPanel application-root relocation failed because the destination already contained files, including `next.config.backup.ts`:

```text
shutil.Error: Destination path '/home/oaklbdes/thomasllc-app-github2/next.config.backup.ts' already exists
```

After that, the old virtual environment was unavailable:

```text
No such application or it's broken.
Unable to find app venv folder by this path:
/home/oaklbdes/nodevenv/thomasllc-app
```

The correct current cPanel application configuration is:

- Node.js: `20.20.2` or another available Node 20.x release
- Mode: `Production`, not Development
- Application root: `thomasllc-app-github2-source`
- Application URL: `thomaseverettejrllc.com`
- Startup file: `app.js`

cPanel displayed this virtual-environment command for the new source directory:

```bash
source /home/oaklbdes/nodevenv/thomasllc-app-github2-source/20/bin/activate && cd /home/oaklbdes/thomasllc-app-github2-source
```

Do not use the old activation path under `nodevenv/thomasllc-app`.

## 7. Current npm installation failure

The failed install showed repeated missing-file warnings under the Node environment and then:

```text
npm error code EEXIST
npm error path /home/oaklbdes/.npm/_cacache/content-v2/sha512/b3/73
npm error ENOENT: no such file or directory, mkdir ...
npm error File exists ...
```

It also showed:

```text
Unknown system error -122
```

On shared hosting, `-122` commonly indicates disk quota or inode quota exhaustion. The user has cleaned storage on Namecheap. The failed dependency install may still be partial and must be rebuilt.

Run the following only after confirming the cPanel app is Node 20 and Production mode:

```bash
source /home/oaklbdes/nodevenv/thomasllc-app-github2-source/20/bin/activate
cd /home/oaklbdes/thomasllc-app-github2-source
node -v
npm -v
quota -s
df -h .
df -i .
```

If quota is available, remove only generated dependencies and npm cache, not application data:

```bash
rm -rf /home/oaklbdes/thomasllc-app-github2-source/node_modules
npm cache clean --force
npm ci --include=dev --no-audit --no-fund
npx prisma generate
npm run build
```

Do not run `npx prisma generate` before `npm ci` succeeds. `npx` previously asked to install Prisma because the incomplete install did not provide the local Prisma binary.

If `-122` returns, stop repeatedly reinstalling and ask Namecheap to check disk and inode quota. Do not delete the old application directory, database, uploads, or storage just to make npm fit.

## 8. Recommended verification sequence

Local/project checks:

```bash
npm ci
npm run typecheck
npm run lint
npm run build
```

The repository was previously validated locally for typecheck, lint, build, bundle analysis, and route/HTTP smoke tests. Re-run after any new changes.

Server checks after deployment:

```bash
curl -I https://thomaseverettejrllc.com/
curl -I https://thomaseverettejrllc.com/sitemap.xml
curl -I https://thomaseverettejrllc.com/robots.txt
curl -I https://thomaseverettejrllc.com/not-a-real-route
curl -s https://thomaseverettejrllc.com/ | grep -Ei '<title|canonical|og:|application/ld\+json'
```

Expected behavior:

- Homepage and public pages: HTTP 200
- Sitemap and robots: HTTP 200
- Made-up route: HTTP 404
- `/founder-story`: HTTP 301 to `/thomas-everette-jr`
- Server HTML contains title, canonical, Open Graph, and JSON-LD markup

Also test forms, admin login, news articles, mobile navigation, image uploads, private file access, and email/reCAPTCHA only after the relevant environment variables are configured.

## 9. Items for Claude Code to audit before claiming completion

1. Confirm every sitemap URL resolves to a real 200 page or an intentionally valid dynamic page.
2. Confirm every missing dynamic content/news slug calls `notFound()`.
3. Confirm each public page has unique metadata, canonical, OG image, and exactly one H1.
4. Confirm JSON-LD does not invent business facts. Use only values already present in `src/lib/site.ts` or verified project data.
5. Confirm WebSite schema is on the homepage and BreadcrumbList is on inner/article pages.
6. Confirm all meaningful images use `next/image`, have meaningful alt text, and have appropriate `sizes`.
7. Confirm the above-the-fold LCP image alone receives `priority` per page.
8. Confirm no client-only `useEffect` fetch hides public content from initial server HTML.
9. Confirm root `force-dynamic` is still required by CSP nonce/header handling before changing it.
10. Confirm main navigation, footer, and breadcrumbs use real Next `<Link>` or HTML anchors.
11. Run bundle analysis and identify heavy client dependencies before changing GSAP or motion behavior.
12. Check whether cPanel supports the Next image optimizer/sharp. If not, use the existing image preparation scripts and document any `unoptimized` decision.

## 10. Files that should not be changed casually

- `prisma/dev.db` and all server database copies
- `.env` and cPanel environment variables
- `storage/` and `public/uploads/`
- Existing public URLs, because URL changes may require 301 redirects
- `src/middleware.ts`, because it controls CSP, redirects, request limits, and security checks
- `app.js`, because Passenger depends on the startup filename
- `next.config.ts`, because image optimization and cache/security headers are configured there

Before deleting any image or changing any URL, grep every filename/path usage and confirm the asset has no database or admin-media reference.

## 11. Existing documentation

- `CPANEL_DEPLOYMENT_FINAL.md` — long cPanel deployment guide
- `CPANEL_DEPLOYMENT.md` — shorter deployment notes
- `CPANEL_QUICK_START.txt` — quick deployment commands
- `.env.example` — non-secret environment variable template
- `scripts/verify-routes.js` — route verification helper
- `scripts/optimize-images.mjs` — image optimization helper
- `scripts/init-local-db.mjs` — local SQLite initialization helper

This handoff file is the current operational summary. If an older deployment document conflicts with the actual cPanel virtual-environment command, use the command shown by cPanel for the active application.

## 12. Working rules

- Keep changes minimal and reviewable.
- Do not install SPA-only SEO tools.
- Do not invent business data, schema facts, phone numbers, addresses, or social profiles.
- Do not commit secrets or production data.
- Do not delete assets or server data without reference checks and backup confirmation.
- Do not claim production is complete until the build, cPanel restart, sitemap/robots checks, HTTP status checks, and server-rendered metadata checks pass.

## 13. Image positioning rules (read before touching any image)

Photos of people were cropped badly again and again (heads cut off, subject off-centre, different on phone vs desktop) because every image had its own hand-tuned `object-position`. That is replaced by one system:

- Every image that fills a box (what used to be `<Image fill />`) must use `<FocalImage />` from `src/components/ui/focal-image.tsx`. Do not use `next/image` with `fill` for page images, and do not write `object-position` in CSS for these images.
- Every such photo must have an entry in `src/lib/image-focus.json`: natural size `w`/`h`, the focal point `x`/`y` (a fraction of the image that should sit in the centre of its frame) and, for people, a `face` box `[x1, y1, x2, y2]`. Look at the actual photo (a 10% grid helps) before choosing values.
- The crop is computed in CSS (`img[data-focal]` in `src/app/globals.css`), so the subject stays centred in every frame size without JavaScript. If a layout needs the subject off-centre (for example text sits on the left), set `--ax` / `--ay` (0 to 1) on that image in CSS. Do not change `object-position`.
- Replacing or adding a photo: update `image-focus.json` first.
- Photos uploaded in the dashboard have no focal data; they use a safe default (`50% 30%`) and the checker skips `/uploads/`.

**Check (run before every deploy and after any layout, hero, card or image change):**

```bash
npm run build && npm run start      # terminal 1
npm run check:images                # terminal 2 (BASE_URL=http://localhost:3000 by default)
```

`scripts/check-images.mjs` opens every page in the sitemap at 9 screen widths (360 to 1920px), measures where each subject really lands, and fails if a face is cropped, a subject is not as centred as its frame allows, a cropped image is not registered or not using `FocalImage`, the registry size does not match the file, an image is broken, or a page scrolls sideways. Reports and screenshots of failures go to `tmp/image-check/`. Set `SHOTS=person` to also save screenshots of every person photo for a visual review, and `CHROME_PATH` if Chrome is installed somewhere unusual.

## 14. Maintenance mode (temporarily taking the site down)

`app.js` serves a "We will be back shortly" page (HTTP 503 with `Retry-After`, `noindex`) to every public request while the file `maintenance.on` exists next to it. Nothing else changes: database, uploads, code and `.env` are untouched, and no restart or rebuild is needed to switch it on or off. Google treats a 503 as a temporary outage, so pages stay in search results.

On the server (the `deploy` script installs the `maintenance` shortcut; open a new terminal after the first deploy):

```bash
maintenance on         # public site shows the maintenance page; /admin still works
maintenance lockdown   # same, but /admin and /api/admin are blocked too
maintenance off        # back to normal
maintenance status     # what the site is doing right now
```

Without the shortcut: `bash scripts/maintenance.sh on|off|status`, or create / delete `maintenance.on` by hand in the app folder. While it is on, website forms (contact, investor, property, newsletter) return a 503 JSON error. `maintenance.on` is git-ignored, so a deploy never switches it on or off by accident.

