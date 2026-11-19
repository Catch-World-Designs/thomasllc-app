# cPanel Deployment Guide

This project is a Next.js 15 application using React, TypeScript, Prisma, and SQLite. The deployment package is designed for cPanel's **Setup Node.js App** / Passenger hosting.

## Important security rule

The deployment ZIP intentionally does **not** include `.env`. Create `.env` on the server and enter the real secrets there. Never paste those secrets into a public repository or `public_html`.

The package includes the current `prisma/dev.db`. Back it up before replacing an existing installation because it may contain admin users, inquiries, news, and other application data.

## 1. Package contents

Included:

- `src/`
- `public/`
- `prisma/` including the current SQLite database
- `scripts/`
- `app.js`
- `next.config.ts`
- `package.json` and `package-lock.json`
- `.env.example`
- `.eslintrc.json`

Excluded:

- `.env` and `.env.before-email-update`
- `node_modules/`
- `.next/`
- temporary files and local logs

## 2. Upload and extract

Upload `thomas-everette-jr-cpanel-deployment.zip` through cPanel File Manager into your home directory, not into `public_html`.

Open cPanel Terminal and run:

```bash
cd ~
mkdir -p thomasllc-app
unzip -o thomas-everette-jr-cpanel-deployment.zip -d thomasllc-app
cd ~/thomasllc-app
ls -la
```

You should see `package.json`, `app.js`, `src`, `public`, and `prisma`.

If the ZIP was uploaded inside `~/thomasllc-app` instead of `~`, use its actual path:

```bash
find ~ -maxdepth 3 -type f -name 'thomas-everette-jr-cpanel-deployment.zip' -print
unzip -o ~/thomasllc-app/thomas-everette-jr-cpanel-deployment.zip -d ~/thomasllc-app
```

If `npm ci` says that `package-lock.json` is missing, you are in the wrong or empty directory. Find the real extracted project root:

```bash
find ~/thomasllc-app -maxdepth 4 -type f \( -name package.json -o -name package-lock.json -o -name schema.prisma \) -print
```

Change directory to the folder that contains **both** `package.json` and `package-lock.json`. Do not run build or Prisma commands from an empty parent folder.

## 3. Configure Setup Node.js App

In cPanel, open **Software → Setup Node.js App → Create Application**:

```text
Node.js version: 20.x or 22.x LTS
Application mode: Production
Application root: thomasllc-app
Application URL: your production domain
Application startup file: app.js
```

Use the exact domain assigned to this cPanel account. Do not put the application root inside `public_html`.

After saving the Node.js app, cPanel shows an **Enter to the virtual environment** command. Run that exact command. For the usual Node 20 setup it is:

```bash
source ~/nodevenv/thomasllc-app/20/bin/activate
```

Confirm that the virtual environment is active before running npm:

```bash
cd ~/thomasllc-app
which node
which npm
node -v
npm -v
```

If `which npm` is empty or npm is not found, do not continue. Return to Setup Node.js App and copy the activation command shown there.

## 4. Create production environment variables

In the Node.js App environment-variable section, add these values. Replace every placeholder with the real value:

```text
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://thomaseverettejrllc.com
DATABASE_URL=file:./dev.db
AUTH_SECRET=generate-a-long-random-secret
ADMIN_SEED_EMAIL=your-admin-email@example.com
ADMIN_SEED_PASSWORD=use-a-long-unique-password
RESEND_API_KEY=your-resend-api-key
EMAIL_FROM=Thomas Everette Jr., LLC <website@thomaseverettejrllc.com>
ADMIN_NOTIFICATION_EMAIL=your-notification-email@example.com
PUBLIC_MEDIA_DIR=./public/uploads
PRIVATE_UPLOAD_DIR=./storage/private-uploads
NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your-recaptcha-site-key
RECAPTCHA_SECRET_KEY=your-recaptcha-secret-key
RECAPTCHA_MIN_SCORE=0.5
```

Generate a strong `AUTH_SECRET` in Terminal with:

```bash
openssl rand -base64 48
```

Do not use the example secret or reuse a password from another service.

## 5. Install dependencies and build

Run these commands from the application root:

```bash
cd ~/thomasllc-app
source ~/nodevenv/thomasllc-app/20/bin/activate
npm ci --include=dev
./node_modules/.bin/prisma generate --schema=prisma/schema.prisma
mkdir -p public/uploads storage/private-uploads
npm run lint
npm run typecheck
npm run build
```

The build must finish successfully before restarting the Node.js application.

If this is a brand-new database and no `prisma/dev.db` should be retained, use a backup first, then initialize the schema:

```bash
cp prisma/dev.db prisma/dev.db.backup-$(date +%Y%m%d-%H%M%S)
./node_modules/.bin/prisma db push --schema=prisma/schema.prisma
```

Do not run `db push` on an existing production database unless you have a verified backup and understand the schema change.

## 6. Permissions

From `~/thomasllc-app`:

```bash
find . -type d -exec chmod 755 {} \;
find . -type f -exec chmod 644 {} \;
chmod 700 storage storage/private-uploads
chmod 755 public public/images public/uploads
chmod 600 prisma/dev.db
```

If `.env` is created as a file instead of cPanel environment variables, also run:

```bash
chmod 600 .env
```

The private upload directory must not be exposed through `public_html`.

## 7. Restart the application

Return to **Setup Node.js App**, click **Save**, then **Restart**. If cPanel provides a restart button or Passenger restart option, use that after every new build.

## 8. Verify deployment

From cPanel Terminal:

```bash
curl -I https://thomaseverettejrllc.com/
curl -I https://thomaseverettejrllc.com/about
curl -I https://thomaseverettejrllc.com/news
curl -I https://thomaseverettejrllc.com/robots.txt
curl -I https://thomaseverettejrllc.com/sitemap.xml
curl -I https://thomaseverettejrllc.com/founder-story
```

Expected results:

- Main pages: `200`
- `robots.txt`: `200`
- `sitemap.xml`: `200`
- `/founder-story`: `301` redirect to `/thomas-everette-jr`

Then manually test:

- Homepage, About, Founder Story, Portfolio, Commercial, Multifamily, Development
- Acquisitions and Investor Relations forms
- Companies, News, Chicago article, and Contact
- Admin login at `/admin/login`
- Mobile menu and pages at mobile width
- Image uploads and private file downloads after authentication

## 9. Domain and HTTPS notes

Make sure the primary domain has a valid SSL certificate in cPanel. The application already handles the approved legacy founder route and configured alternate-domain redirects at the application layer.

Do not add a second copy of the app inside `public_html`. The Node.js App URL should proxy requests to `app.js`.

## 10. Updating the site later

Back up the database and uploads first:

```bash
cd ~
tar -czf thomasllc-backup-$(date +%Y%m%d-%H%M%S).tar.gz thomasllc-app
```

After uploading a new package:

```bash
cd ~/thomasllc-app
npm ci --include=dev
./node_modules/.bin/prisma generate --schema=prisma/schema.prisma
npm run lint
npm run typecheck
npm run build
```

Restart the Node.js app in cPanel and repeat the verification commands.

## Deployment checklist

- [ ] ZIP extracted outside `public_html`
- [ ] Node.js 20 or 22 selected
- [ ] Startup file is `app.js`
- [ ] Production environment variables configured
- [ ] Strong `AUTH_SECRET` configured
- [ ] `npm ci --include=dev` completed
- [ ] Prisma client generated
- [ ] Lint passed
- [ ] Typecheck passed
- [ ] Production build passed
- [ ] Storage permissions applied
- [ ] Node.js app restarted
- [ ] Main routes, forms, sitemap, robots, and redirect tested
