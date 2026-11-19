# Thomas Everette Jr., LLC — cPanel Deployment

This is a full-stack Next.js application with an admin dashboard, SQLite database,
forms, private uploads, Resend email delivery, and reCAPTCHA. It requires cPanel
Node.js App support. Do not publish this private ZIP directly inside `public_html`.

## Required cPanel support

- Setup Node.js App / Application Manager
- Node.js 20 or 22
- SSH or cPanel Terminal, or the ability to run package.json scripts
- HTTPS enabled for `thomasllc.cwdezigns.website`

## Installation

1. Upload and extract the ZIP into a private application directory such as:
   `/home/CPANEL_USER/thomasllc-app`
2. In **Setup Node.js App**, create an application with:
   - Node version: `20` or `22`
   - Application mode: `Production`
   - Application root: `thomasllc-app`
   - Application URL: `https://thomasllc.cwdezigns.website`
   - Application startup file: `app.js`
3. Open cPanel Terminal and install all build dependencies:

   ```bash
   cd ~/thomasllc-app
   npm install --include=dev
   npm run cpanel:setup
   ```

   A validated `.next` production build is included in the ZIP, but rebuilding on
   the Linux server is recommended so all generated files match the hosting system.

4. Make writable upload folders and protect private files:

   ```bash
   mkdir -p public/uploads storage/private-uploads
   chmod 700 storage storage/private-uploads
   chmod 755 public/uploads
   chmod 600 .env prisma/dev.db
   ```

5. Restart the Node.js application in cPanel.

## Included production configuration

- Production URL: `https://thomasllc.cwdezigns.website`
- Existing SQLite database and dashboard content
- Existing admin account
- Resend and reCAPTCHA configuration
- Startup file: `app.js`

## Important security note

The ZIP contains private credentials and the live database. Keep it outside
`public_html`, do not email it publicly, and delete the uploaded ZIP after
extraction. Rotate the admin password, Resend API key, and reCAPTCHA secret because
they were previously shared during development.

## Updating later

Upload the changed source files, then run:

```bash
npm install
npm run cpanel:setup
```

Restart the application afterward. Back up `prisma/dev.db`, `public/uploads`, and
`storage/private-uploads` before every update.
