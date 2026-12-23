# pigmint admin

The dashboard for the pigmint website, as its own Next.js + TypeScript project.

## Run it

Keep this folder next to the website folder:

```
pigmint-website/
pigmint-admin/
```

```bash
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD and AUTH_SECRET
npm run dev                  # http://localhost:3001
```

Sign in with the password from `.env.local`. Without one, the password is `pigmint-admin` and the dashboard shows a warning.

## What it edits

- **Work**: add, edit, reorder and delete projects; upload an image; set the name, industry, year, service, problem and solution; choose which show on the home page.
- **What we make**: the page heading and intro; add, edit, reorder and delete categories and their items; upload an image for each, plus an optional video and sound per category; the materials strip and closing message.
- **Home page**: tagline, hero line, showreel video and poster, the "Why packaging" paragraph, the legacy line and the three numbers.
- **About page**: intro, founder name, role, line and photo.
- **Site details**: WhatsApp number, email, location, social links, parent company and years.
- **Messages**: every message sent from the website's Contact page.

Press **Save changes** to publish. The website picks up the change on its next page load.

## How the two projects connect

There is no database yet. The dashboard writes straight into the website's `data` folder (`../pigmint-website/data` by default). If the website lives somewhere else, set `DATA_DIR` in `.env.local` to that folder's full path. Both projects must run on the same machine or server so they can reach the same folder.
