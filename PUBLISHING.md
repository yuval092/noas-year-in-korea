# Publishing "השנה של נועה בקוריאה"

## Already published version 1? Do this instead

1. Unzip version 2 into a new folder.
2. In your old project folder, delete everything **except** the hidden `.git` folder and your `wrangler.toml` (if you already pasted a Database ID there).
3. Copy everything from the new folder into it. Keep your own `wrangler.toml`.
4. In GitHub Desktop press **Commit**, then **Push**. Cloudflare publishes by itself in a few minutes.

Old links keep working. What Noa already saved on her phone stays.

## First time

You need a GitHub account and a Cloudflare account. Both free plans are enough.

## 1. Put the project on GitHub

1. Unzip the project.
2. Open GitHub Desktop, choose **File > Add local repository**, pick the folder, and accept **create a repository**.
3. Press **Publish repository**. Private is fine, the website will still be public.

Do not use GitHub's drag-and-drop upload page: it limits how many files you can add at once.

## 2. Connect Cloudflare Pages

1. In the Cloudflare dashboard open **Workers & Pages**, choose **Create**, then **Pages**, then **Connect to Git**, and pick the repository. Name the project `noas-year-in-korea`, the same name as in `wrangler.toml`.
2. Build settings:

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION` = `22` |

3. Press **Save and Deploy**. The site opens at `https://<project name>.pages.dev`.

The site already works at this point. Everything she saves stays on her device. Sync is the only part that is off until you do step 3.

## 3. Turn on sync between devices

1. In Cloudflare open **Storage & databases > D1**, create a database named `noas-year`, and copy its **Database ID**.
2. Open the database's **Console** and run the one line in `schema.sql`:

```sql
CREATE TABLE IF NOT EXISTS saves(id TEXT PRIMARY KEY, blob TEXT NOT NULL, rev INTEGER NOT NULL, day TEXT NOT NULL);
```

3. In the project, open `wrangler.toml`, remove the `# ` at the start of the last four lines, and paste your Database ID.
4. In GitHub Desktop, commit and push. Cloudflare publishes again by itself.
5. On the site open **שלי**, press **להפעיל סנכרון**. It should say **מסונכרן**.

What is stored: an encrypted text and a random-looking id. No names, emails or addresses. Only the private code on her device opens it. The function refuses new entries after 500, so strangers cannot fill your database.

## 4. Check once on an iPhone

1. The home page fits the screen and nothing is cut at the bottom.
2. Tick a task, close Safari, open again: the tick is still there.
3. Save a place, then see it under **שלי**.
4. The home page counts the days to 21 February 2027, and **משימות** shows dates.
5. Add an expense in won and see it in shekels.
6. Open **מפה** and tap a pin.
7. Tap **לפתוח ב-Naver Map** on a Korean place.
8. Copy a Korean address and paste it in Notes.
9. Add the site to the Home Screen and open it from there.
10. Turn on flight mode and open **חירום**.

## A letter for Noa

Open `/link/` on the site, write a few words, sign, and press **להעתיק את הקישור**. Send her that link in a private message. When she opens it, an envelope is waiting on the home page. The letter travels inside the link and is saved only on her phone.

## Changing things later

- Landing date: one line at the top of `src/lib/phase.mjs`. The countdown, the tasks and the year plan all follow it.
- The month-by-month year plan: `src/data/year.json`. Special days ("היום בקוריאה"): `src/data/today.json`.
- Which drawing a place gets: `src/lib/kinds.mjs`. The drawings themselves: `src/lib/art.mjs`.

- Region texts: `src/data/regions/<region>.json`. Guides: `src/data/guides/*.md`. Festivals: `src/data/country.*.json`. Tasks: `src/data/checklist.json`.
- Exchange rates: `src/data/rates.json`.
- `npm install`, then `npm run dev` shows the site on your computer.
- `node scripts/tidy.mjs --write` puts hours, prices and names in one style.
- `npm run check` finds missing sources, places outside their region, broken routes and more. A build stops if it fails.
- `npm test` runs the logic tests. `npm run test:site` runs the browser tests (first time: `npx playwright install chromium`).
