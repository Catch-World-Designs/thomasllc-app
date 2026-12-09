# Thomas Everette Jr., LLC website

Marketing site and admin dashboard for Thomas Everette Jr., LLC, a real estate investment and acquisitions company. Live at https://thomaseverettejrllc.com.

## What it does

**Public site**
- Company, leadership, acquisitions, affordable workforce housing and investor relations pages.
- News and blog with per-article SEO: meta title and description, canonical URL, Open Graph image, image alt text, `noindex`, sitemap and robots.
- Forms for contact, investor inquiries, property submissions and newsletter signup, with optional reCAPTCHA and email notifications through Resend.

**Admin dashboard** (`/admin`)
- Email and password login with email verification, admin approval of new users, and rate limiting on failed logins.
- Two roles: ADMIN manages everything; EDITOR (for an SEO specialist) can only write blog posts and upload media.
- Blog editor with a Markdown toolbar, Google result preview, character counters, an SEO checklist, image upload, and publish or schedule (a future date keeps the post hidden until then).
- Management of pages, projects, form submissions, admin users and notification recipients.

## Tech stack

Next.js 15 (App Router), React 19, TypeScript, Prisma 6 with SQLite, CSS Modules, GSAP, zod, jose and bcryptjs for auth. Hosted on cPanel with Node 20 (Passenger), started through `app.js`.

## Getting started

```bash
npm install
cp .env.example .env     # then fill in the values
npm run db:push
npm run db:seed          # creates the first admin from ADMIN_SEED_EMAIL / ADMIN_SEED_PASSWORD
npm run dev
```

Open http://localhost:3000. The dashboard is at http://localhost:3000/admin/login.

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | SQLite file, for example `file:./dev.db` |
| `AUTH_SECRET` | Long random string used to sign sessions |
| `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD` | First admin account |
| `NEXT_PUBLIC_SITE_URL` | Public site URL, used for redirects, canonical URLs and origin checks |
| `RESEND_API_KEY`, `EMAIL_FROM`, `ADMIN_NOTIFICATION_EMAIL` | Email delivery |
| `PUBLIC_MEDIA_DIR`, `PRIVATE_UPLOAD_DIR` | Upload locations |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY`, `RECAPTCHA_MIN_SCORE` | Optional spam protection |

## Useful scripts

| Command | What it does |
| --- | --- |
| `npm run typecheck` / `npm run lint` | Type and lint checks |
| `npm run check:images` | Measures every image at several widths and fails if a subject drifts out of frame |
| `node scripts/import-blog-post.mjs <file.md>` | Imports a Markdown post with front matter as a blog post |
| `bash scripts/deploy.sh` | One-command deploy on the cPanel server: pull, install, build, restart |
| `bash scripts/maintenance.sh on\|lockdown\|off\|status` | Takes the public site down with a 503 page and brings it back; `/admin` stays reachable unless `lockdown` |

## Project layout

- `src/app`: pages and API routes
- `src/components`: site, admin and UI components
- `src/lib`: auth, security, blog and image-focus helpers
- `prisma`: schema and seed
- `scripts`: deploy, maintenance, import and checks
- `docs`: the [blog dashboard playbook](docs/blog-dashboard-playbook.md) for building the same dashboard on another site

Images use a focal-point system (`src/lib/image-focus.json`, `FocalImage`) so the main subject stays in frame at every screen width. Add new photos to that registry and run `npm run check:images`.

More detail: [CLAUDE_CODE_HANDOFF.md](CLAUDE_CODE_HANDOFF.md) and [CPANEL_DEPLOYMENT.md](CPANEL_DEPLOYMENT.md).

## License

Proprietary. All rights reserved, Thomas Everette Jr., LLC.
