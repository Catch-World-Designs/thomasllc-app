# Blog Dashboard Playbook (React + Tailwind sites)

Reusable guide for adding an **SEO-focused blog dashboard** to another website, based on what was built and learned on the Thomas Everette Jr., LLC site (Next.js + Prisma + SQLite on cPanel).

**Roman Urdu note:** Is file ko dusre project ke folder mein copy karein, phir Claude Code mein section 1 wala prompt paste karein. Claude khud stack pehchan kar sahi tareeqe se dashboard banayega. Section 6 wo ghaltiyan hain jo is project mein hui thin, taake dobara na hon.

---

## 1. Master prompt (paste this into Claude Code in the new project)

```text
Read docs/blog-dashboard-playbook.md fully, then build a blog dashboard for this website
following it. Do NOT start coding until you have finished Phase 0 and Phase 1.

Goal: my SEO specialist logs in to a dashboard, writes blog posts, sets meta title,
meta description, image alt text and other SEO fields, and publishes. Published posts
must appear on the public website with correct SEO (server-rendered HTML, meta tags,
canonical, Open Graph, JSON-LD, sitemap).

Rules:
- Identify the tech stack yourself (Phase 0) and adapt the design to it. Tell me what
  you found and what it changes before building.
- Ask me at most 3 questions, only where the answer changes what you build.
- All dashboard text and error messages must be in English.
- Follow section 6 ("Mistakes to avoid") and section 7 (test plan). Test the production
  build, not just the dev server, and test against a COPY of any database.
- Never ask me to paste passwords, tokens or private keys. Never touch the real database
  or .env while testing.
- Commit in small steps. Push or deploy only when I say so.
```

---

## 2. Phase 0: Discover the stack (do this before designing anything)

Claude must inspect and report, in this order:

| Question | How to find out |
|---|---|
| Framework | `package.json` dependencies and scripts (`next`, `vite`, `react-scripts`, `@remix-run/*`, `astro`, `gatsby`) |
| Rendering model | Next: `app/` vs `pages/`; Vite/CRA: pure SPA (no server rendering) |
| Tailwind version | `tailwindcss` version, `tailwind.config.*` (v3) or `@import "tailwindcss"` (v4), existing design tokens |
| UI kit | `components/ui` (shadcn/ui), Headless UI, Radix, MUI. Reuse it |
| Routing | `react-router`, Next router, file routes |
| Existing backend / database | `prisma`, `drizzle`, `mongoose`, `supabase`, `firebase`, Express/PHP/Laravel API, headless CMS |
| Auth | Existing login? Roles? Session cookie or JWT? Reuse it. Do not build a second one |
| Hosting | cPanel/Passenger, Vercel, Netlify, VPS, static host, Docker. Check `app.js`, `vercel.json`, `netlify.toml`, deployment docs |
| Content today | Where do existing blog posts live (hardcoded array, markdown files, CMS)? |
| SEO today | Metadata API vs `react-helmet`, sitemap, robots, JSON-LD, title template |

### What the stack changes

| Stack | Plan |
|---|---|
| **Next.js (App Router) + Tailwind** | Closest to the original build. DB tables + `/admin` routes + route handlers. Use the Metadata API. Public blog pages are server-rendered. |
| **Next.js (Pages router)** | Same, using `getServerSideProps` / `getStaticProps` + `next/head` and API routes. |
| **Vite or CRA (client-side SPA) + Tailwind** | **This is the risky one.** A SPA sends an empty HTML shell, so blog SEO is weak. Do not just add a React admin page. Pick one: **(a)** add a small Node/Express API + DB that also serves blog HTML with meta tags injected server-side (or prerendered on publish); **(b)** move the blog to a server-rendered framework (Next/Astro) on `/blog`; **(c)** use a headless CMS/BaaS and render blog pages through a server/edge function. Ask the owner which hosting they have before choosing. `react-helmet` alone is **not** enough for Google/social previews. |
| **Remix / Astro** | Loaders/endpoints + server-rendered blog routes; same data model. |
| **Static host only (Netlify/GitHub Pages, no server)** | Needs a backend service (Supabase, Firebase, Sanity, Strapi). The dashboard talks to it; blog pages must still be generated at build/publish time (webhook rebuild) or served by a function. |
| **cPanel shared hosting** | Node via Passenger only, small disk/inode quota, no devDependencies on server. See section 8. |

---

## 3. Phase 1: Requirements (the contract)

Keep these unless the owner says otherwise.

**People and access**
- Dashboard login for the owner (admin) and the SEO specialist (limited role).
- The limited **EDITOR** role sees only Blog Posts and Media. Enforce this on the **server/API**, not just by hiding menu items.
- Admin can create users, approve registrations, change roles.
- Sign-in should be easy for a small team (see section 6, items 6 to 8).

**Writing**
- Title, auto-generated slug (editable), body editor with toolbar: H2, H3, bold, italic, bullet and numbered lists, quote, link, image upload. Write and Preview tabs. Pasting from Word/Google Docs must work.
- Body stored as Markdown (or sanitised structured data) and rendered **without** `dangerouslySetInnerHTML` of user input.
- Featured image upload with automatic size/format sanity (see section 6, item 13). Alt text is stored for the `alt` attribute only and is never displayed as a caption.

**SEO panel**
- Meta title (counter, target 30 to 60), meta description (counter, target 120 to 160).
- Focus keyword, meta keywords, canonical URL (optional), social/OG image (optional, falls back to featured image), **image alt text**, noindex toggle.
- Live Google-style search preview.
- SEO checklist: meta lengths, keyword in title/description/slug, 300+ words, featured image has alt, at least one internal link.
- Excerpt, category, author, publish date.

**Publishing**
- Draft, Published, Archived. Future publish date means **scheduled** (hidden until then).
- Published posts appear on the blog list, article page, sitemap (with `lastmod`), and noindex posts are left out of the sitemap.

**Public output (per post)**
- Server-rendered HTML containing: exact meta title (no extra suffix), meta description, canonical, Open Graph and Twitter tags, keywords, one H1, Article JSON-LD, BreadcrumbList, working internal and external links, alt text on every image.
- Old posts that already exist keep working. Plan a way to move them into the database (import script).

**Quality**
- All dashboard UI text in English (unless the owner names another language).
- Password rule: 8 or more characters with a letter and a number (do not demand symbols and 12 characters).
- Client-supplied articles get a copy-edit pass and a short list of what changed (see section 6, item 20).
- Import path from a Word/PDF post: `scripts/import-blog-post.*` that reads a Markdown file with front matter and upserts a post. It must be safe to run twice.

---

## 4. Data model (adapt names to the stack)

```text
Post:  id, title, slug (unique), excerpt, content, featuredImage, category, author,
       status (DRAFT|PUBLISHED|ARCHIVED), seoTitle, seoDescription, publishedAt, createdAt, updatedAt
SEO extras: focusKeyword, keywords, canonicalUrl, ogImage, imageAlt, noindex
Media: id, fileName, url, type, size, altText, createdAt
User:  id, name, email, passwordHash, role (ADMIN|EDITOR|VIEWER), active, approvalStatus
```

- On the original project the SEO extras were stored **inside the content JSON** to avoid changing a live SQLite schema. If you own migrations on the new project, **prefer real columns**. They are easier to query, validate and report on.
- Public queries must filter `status = PUBLISHED AND publishedAt <= now`.

---

## 5. Architecture blueprint

```text
Admin UI (React + Tailwind)  ->  API (auth + role checks + validation)  ->  DB
                                                                           |
Public blog list/article  <-  server-side render with meta  <-------------+
Sitemap / robots / JSON-LD  <-  built from DB posts + existing static pages
Media upload -> storage dir -> served by a route (not only the build-time public folder)
```

Suggested files (Next.js example; map to the stack you find):

```text
src/lib/blog-content.ts      types, parse, slugify, reading time
src/lib/blog.ts              getAllPosts()/getPostBySlug() merging DB + legacy posts
src/components/markdown      safe Markdown renderer (React elements only)
src/components/admin/blog-manager  list + editor + SEO panel
src/app/uploads/[file]/route runtime media serving
scripts/import-blog-post     markdown -> database
scripts/blog-posts/*.md      post files with front matter
```

**Tailwind specifics**
- Tailwind's preflight resets headings, lists and links to plain text. Article bodies need styling: use `@tailwindcss/typography` (`prose prose-lg`) or write explicit styles for `h2`, `h3`, `ul`, `ol`, `li`, `a`, `blockquote`, `figure`. **Check lists and h3 early.** On the original project they were missed until the end.
- Reuse the site's design tokens (colors, fonts, radius) and any shadcn/ui components. The dashboard should look native to the site.
- Do not mix a second styling system into the dashboard.

---

## 6. Mistakes to avoid (all happened on the first project)

1. **Hidden SEO tool trap.** The blog list and article pages read hardcoded data, so posts published in the dashboard never showed on the site. Wire the public pages to the database in the same task as the dashboard.
2. **Raw JSON editor.** The existing admin asked non-technical users to type JSON. Use a real editor.
3. **Double site name in the title.** A root `title.template` appended "| Site Name" to the SEO title, which broke the 60-character guidance. Blog posts must use an **absolute** title (`title: { absolute: ... }` in Next).
4. **Scheduling surprise.** A publish date a few hours in the future made the post disappear (it was "scheduled") and caused a confusing 404. Default publish time to **now**, show "Scheduled" clearly in the list, and watch for UTC vs local time.
5. **Production-only 413 "Request is too large".** The middleware rejected requests with no `Content-Length`, which is normal for `DELETE` and body-less `PATCH` (Approve, Delete). It only failed in production behind the proxy. A body is announced by `Content-Length` or `Transfer-Encoding`; neither means no body.
6. **Login lockout too strict.** Every attempt (even successful) counted, limit was 5 per IP. Count **failed** attempts only, reset on success, allow roughly 10 to 15 failures per 15 minutes, and say how long to wait.
7. **Password rules too heavy.** 12 characters with symbol and uppercase annoyed users. Use 8+ with a letter and a number.
8. **Approve sets the wrong role.** Approving a new account gave the lowest role, so the SEO user could not edit. Let the admin choose the role when approving.
9. **Redirect to `https://0.0.0.0:3000/...`.** A redirect was built from `request.url` behind a proxy. Always build absolute URLs from the configured site URL (`NEXT_PUBLIC_SITE_URL` or equivalent), never from the internal request host.
10. **Uploads that never served.** Files saved at runtime into `public/` are not served by a production Next server (only files present at build time are). Serve uploads through a route or a storage service, and test an actual upload on the live server.
11. **Hardcoded author bio.** The founder bio box showed under every author. Do not hardcode person-specific UI into a generic template.
12. **Mixed languages in the UI.** Roman Urdu text had crept into dashboard labels and errors. Decide the UI language at the start (default English) and grep for leftovers before finishing.
13. **Heavy images.** A 724 KB JPG became 104 KB WebP. Convert and resize images, and write alt text for every featured and inline image.
14. **Server-side edits cause deploy conflicts.** The live server had a hand-edited config, so `git pull` refused. Put server-specific behaviour behind **environment flags** (for example `SKIP_BUILD_CHECKS=1`) committed to the repo, never hand-edit tracked files on the server.
15. **Non-default SSH key name.** The deploy key was named `thomasllc_github` with no `~/.ssh/config`, so GitHub said "Permission denied (publickey)". Create `~/.ssh/config` pointing to the key, and test with `ssh -T git@github.com`.
16. **Stale builds.** The first server build ran on old code because `git pull` had failed. After deploy, check the build output for proof (a new route listed) and check the live site.
17. **Copy-paste hazards.** A long one-liner got mangled (`/dev/null 2>&1` lost its space). Ship a `scripts/deploy.sh` and give the owner one short command to run.
18. **Testing only in dev.** The dev server bypassed reCAPTCHA, origin and size checks. Test the **production build**, and test against a **copy** of the database.
19. **Alt text shown as a visible caption.** The featured image's alt text was printed under the picture, and the client read it as a leftover AI prompt. Alt text belongs only in the `alt` attribute. Show a caption only if the owner supplies a separate caption field, and never auto-print alt text.
20. **Client copy not proofread.** The supplied article opened with three run-on sentences, and the client sent them back. Before publishing client-supplied text, do a copy pass (run-ons, "his/her", odd characters, brand-name consistency), keep the meaning, and tell the owner what you changed. Never silently rewrite facts or numbers.
21. **Photos cropped differently on every screen.** Each image had its own hand-tuned `object-position`, so heads were cut off and people drifted off-centre on phones, tablets or wide screens. Never position photos by hand. Use one focal-point system (a registry of each photo's subject and face box, a single image component, crop computed in CSS) and a script that measures every image on every page at many widths. Run it before every deploy.
22. **Promising before verifying.** Say what was and was not verified (for example "admin screens are behind login, I could not check them live").

---

## 7. Test plan (run before saying "done")

**Local, on a copy of the database, using the production build**
1. Create users: one admin, one EDITOR (test credentials only).
2. Create a draft: it must be 404 publicly. Publish: it must appear on the list, article page and sitemap.
3. Future publish date: hidden. Archive: hidden.
4. Duplicate slug returns a clear error; invalid slug is rejected.
5. Look at the article page on a **phone-width screen**: nothing under images except what the owner asked for, readable text, no stray captions. Article HTML: exact title, description, canonical, OG image, keywords, one H1, JSON-LD, alt text, headings, lists and links styled.
6. Noindex post: `robots` noindex and not in the sitemap.
7. Role checks as EDITOR: blog and media allowed; everything else 403/404; admin home redirects to Blog Posts.
8. Unauthenticated API calls return 401. Body-less `PATCH`/`DELETE` are not 413. A 600 KB body is 413. Wrong origin is 403.
9. Upload an image: stored, served, alt text saved. Wrong file type rejected. Path traversal rejected.
10. Sign-in: 6 wrong attempts then the right password still works; 10+ wrong attempts locks with a clear message.
11. Password rule accepts `abc12345`, rejects `short1` and `12345678`.
12. Import script runs twice without duplicating.
13. Typecheck and production build pass. Look at the editor in a browser (title to slug, counters, search preview, Publish).

**After deploy (live)**
- Public pages 200; new post 200 with correct SEO; image 200 and small.
- Verification and password-reset links redirect to the real domain.
- Body-less `PATCH` returns 401, not 413.
- Log in as the SEO user; create a draft, upload an image, publish, delete the test post.

---

## 8. Deployment checklist

- Back up the database, `.env` and uploads **before** deploying. Do not delete or overwrite them.
- Confirm Node version and production mode in the hosting panel.
- Check disk and inode quota on shared hosting (`quota -s`, `df -i .`). Install failures like `-122` mean quota.
- Server pull, then build, then restart. On shared hosting, build with `SKIP_BUILD_CHECKS=1` when devDependencies are not installed, and run typecheck locally before pushing.
- Restart by the host's method (cPanel "Restart", or `touch tmp/restart.txt` for Passenger).
- Restarting also clears in-memory rate-limit lockouts.
- Import existing posts with the import script (idempotent).
- Submit the new URL in Google Search Console ("Request indexing").
- Share the login link and create the SEO user as role **EDITOR**. Tell the owner to change temporary passwords after first login.

---

## 9. Definition of done

- Stack identified and the plan matches it (especially SPA vs server-rendered).
- SEO specialist can write, set all SEO fields, upload images with alt text, schedule and publish without developer help.
- Published post is live with correct meta, canonical, Open Graph, JSON-LD, sitemap entry.
- EDITOR role is limited on the server.
- Production build tested on a database copy; live site verified after deploy.
- No Roman Urdu or mixed-language text, no leftover test data, no secrets in the repo.
- Owner has: the login URL, how to add a user, how to import a Word post, and the deploy command.
