# Publishing "השנה של נועה בקוריאה"

## Already published an earlier version? Do this instead

1. Unzip the new version into a new folder.
2. In your old project folder, delete everything **except** the hidden `.git` folder. If your `wrangler.toml` already contains your real Database ID, keep that file too.
3. Copy everything from the new folder into it.
4. In GitHub Desktop press **Commit**, then **Push**. Cloudflare publishes by itself in a few minutes.
5. Connect the database once (step 3 below), unless your `wrangler.toml` already does it.

Old links keep working. What Noa already saved on her phone stays.

## First time

You need a GitHub account and a Cloudflare account. Both free plans are enough.

## 1. Put the project on GitHub

1. Unzip the project.
2. Open GitHub Desktop, choose **File > Add local repository**, pick the folder, and accept **create a repository**.
3. Press **Publish repository**. Private is fine, the website will still be public.

Do not use GitHub's drag-and-drop upload page: it limits how many files you can add at once.

## 2. Connect Cloudflare Pages

1. In the Cloudflare dashboard open **Workers & Pages**, choose **Create**, then **Pages**, then **Connect to Git**, and pick the repository. Name the project `noas-year-in-korea`.
2. Build settings:

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION` = `22` |

3. Press **Save and Deploy**. The site opens at `https://<project name>.pages.dev`.

The site already works at this point. Step 3 makes everything she saves appear on all her devices.

## 3. Connect the database

This happens once. After it, every tick, save, note, trip and expense shows up on every device by itself. There is nothing to press on the site.

1. No D1 database yet? In Cloudflare open **Storage & databases > D1** and create one. Any name works. There are no commands to run: the site creates its own table.
2. Open **Workers & Pages**, your project, **Settings > Bindings > Add > D1 database**. Variable name: `DB`. Choose your database and save.
3. Open **Deployments**, and on the newest one choose **Retry deployment**. A new binding only works after a new deployment.
4. On the site open **שלי** and scroll to **בכל המכשירים**. A green dot and **הכול שמור ומעודכן** means it works.

If Cloudflare does not let you add a binding there, your repository still has a `wrangler.toml`, and that file is in charge. Either delete it and push, or put this in it with your own Database ID, and push:

```toml
name = "noas-year-in-korea"
pages_build_output_dir = "dist"
compatibility_date = "2026-12-01"

[[d1_databases]]
binding = "DB"
database_name = "noas-year"
database_id = "YOUR-DATABASE-ID"
```

Good to know: the site has one shared list. Anyone who opens the link sees it and can change it.

## 4. Check once on an iPhone

1. The home page fits the screen and nothing is cut at the bottom.
2. Tick a task on the phone, then open the site on a computer: the tick is there.
3. Save a place, then see it under **שלי** on both.
4. The home page counts the days to 21 February 2027, and **משימות** shows dates.
5. Add an expense in won and see it in shekels.
6. Open **מפה** and tap a pin.
7. Tap **לפתוח ב-Naver Map** on a Korean place.
8. Copy a Korean address and paste it in Notes.
9. Add the site to the Home Screen and open it from there.
10. Turn on flight mode and open **חירום**.

## A letter for Noa

Open `/link/` on the site, write a few words, sign, and press **להעתיק את הקישור**. Send her that link in a private message. When she opens it, an envelope is waiting on the home page. Once she presses save, it is on all her devices.

## Changing things later

- Landing date: one line at the top of `src/lib/phase.mjs`. The countdown, the tasks and the year plan all follow it.
- The month-by-month year plan: `src/data/year.json`. Special days ("היום בקוריאה"): `src/data/today.json`.
- Which drawing a place gets: `src/lib/kinds.mjs`. The general drawings: `src/lib/art.mjs`. The one-of-a-kind drawings of famous places: `src/lib/landmarks.mjs`.
- The "real photos" button on every place opens Google Maps with the local name and the city. It is built in `src/lib/maps.mjs`.
- What was checked and when: `src/data/facts.json`. It drives the "checked against the official site" line on place pages. Change the date only after really checking.
- Region texts: `src/data/regions/<region>.json`. Guides: `src/data/guides/*.md`. Festivals: `src/data/country.*.json`. Tasks: `src/data/checklist.json`.
- Exchange rates: `src/data/rates.json`.
- `npm install`, then `npm run dev` shows the site on your computer.
- `node scripts/tidy.mjs --write` puts hours, prices and names in one style.
- `npm run check` finds missing sources, places outside their region, broken routes and more. A build stops if it fails.
- `npm test` runs the logic tests. `npm run test:site` runs the browser tests (first time: `npx playwright install chromium`).
