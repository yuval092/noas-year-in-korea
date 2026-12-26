# Publishing Noa's Year in Korea

## Replacing the version that is online now

1. Unzip the new version into a new folder.
2. In your project folder, delete everything **except** the hidden `.git` folder. If you have a `wrangler.toml` with your real Database ID, keep it too.
3. Copy everything from the new folder into it, including the hidden files `.gitignore` and `.node-version`.
4. In GitHub Desktop press **Commit**, then **Push**. Cloudflare publishes by itself in a few minutes.

The database, the build settings and the address stay as they are. Saved places, finished steps, trips and the letter all stay. Old links keep working: every place kept its address, and the pages that were removed lead to the closest new one.

## First time

You need a GitHub account and a Cloudflare account. Both free plans are enough.

### 1. Put the project on GitHub

1. Open GitHub Desktop, choose **File > Add local repository**, pick the unzipped folder, and accept **create a repository**.
2. Press **Publish repository**. Private is fine, the website will still be public.

Do not use GitHub's drag-and-drop upload page: it limits how many files you can add at once.

### 2. Connect Cloudflare Pages

In the Cloudflare dashboard open **Workers & Pages**, choose **Create**, then **Pages**, then **Connect to Git**, and pick the repository.

| Setting | Value |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `NODE_VERSION` = `22` |

Press **Save and Deploy**.

### 3. Connect the database

1. In **Storage & databases > D1** create a database. Any name works, and the site creates its own table.
2. Open your project, **Settings > Bindings > Add > D1 database**. Variable name: `DB`.
3. Open **Deployments** and choose **Retry deployment** on the newest one.
4. On the site open **Settings**. "Everything is saved and up to date" means it works.

If Cloudflare does not let you add a binding, your repository has a `wrangler.toml` and that file is in charge. Delete it and push, or put this in it with your own Database ID:

```toml
name = "noas-year-in-korea"
pages_build_output_dir = "dist"
compatibility_date = "2026-12-01"

[[d1_databases]]
binding = "DB"
database_name = "noas-year"
database_id = "YOUR-DATABASE-ID"
```

## Check once on a real iPhone

These are the things a computer cannot check for you.

1. Open the site in Safari, tap **Share**, then **Add to Home Screen**, and open it from there. If the old one is already on the Home Screen, remove it first to get the new icon.
2. Swipe from the left edge on a place page. It should go back one step.
3. On **Map**, pull the sheet up and down, and scroll the list inside it.
4. Tap **Directions** and **Photos** on a place. Google Maps should open on the right place.
5. Tap the round location button on the map and allow location.
6. Save a place, turn on flight mode, and open it from **Saved**.
7. On a region open **Getting there and around** and tap **Keep this region offline**. Then try the map in flight mode.
8. On **Calendar**, tap **Korea** under "In your phone's calendar" and see the dates arrive in the iPhone's own calendar.
9. In **Settings**, try a different colour theme and look at the map.
10. In **Settings**, choose **עברית**. Everything turns to Hebrew and to the right side. Swipe back and open the map once in Hebrew too.
11. In **Settings**, tap **Download everything in one file**. In Safari it goes to Downloads. In the installed app the share sheet opens, and you choose **Save to Files**.

Until Google finishes its launch in Korea, expected in early 2027, Google Maps shows trains and buses there but no walking route.

## A letter for Noa

Open `/link/`, write a few words, sign, and copy the link. Send it to her in a private message. When she opens it, an envelope is waiting. Links from the old version still open.

The language is kept on each device, so your phone can stay in English while hers is in Hebrew. The visa plan is always written in English, because it goes to the embassy.

## Changing things later

The site has two languages. English texts are in `src/data`, and the same files in Hebrew are in `src/data/he`. When you change a text, change it in both. Facts such as prices in numbers, dates and coordinates must be the same in both. The build stops if a Hebrew text is missing.

| What | Where |
| --- | --- |
| Words on buttons and headings in Hebrew | `src/i18n/he/*.json`. The English text is the key |
| The list of categories, their names and emoji | `src/data/cats.mjs`. The ones with their own button on the map are in `src/lib/cats.mjs` |
| Popularity number and categories of a place | `rank` and `cats` in `src/data/regions/<region>.json` and the same file in `he`. The first category is the main one |
| Colour of a month | worked out from `climate` in the region file. `adj` in `months` moves it one step up or down, and `text` says why |
| Long trips | `src/data/long.*.json`. The order in the file is the ranking. After adding one, run `node scripts/headers.mjs <its id>` for its map |
| The download file | made by `src/pages/export/noas-korea-guide.json.js` at every build |
| Themes, colours, corners, spacing | `src/styles/tokens.css` |
| Landing date | one line at the top of `src/lib/phase.mjs`, or Settings on the site |
| Places, routes, food, where to stay | `src/data/regions/<region>.json` |
| Countries, festivals, holidays | `src/data/country.*.json` |
| Guides | `src/data/guides/*.md` |
| The steps from visa to last day | `src/data/checklist.json` |
| Calendar dates | `src/data/calendar.json` (`ok: false` shows as Expected) |
| How the visa plan is written | `src/lib/itinerary.mjs` |
| Special days on Today | `src/data/today.json` |
| Emergency numbers and phrases | `src/data/emergency.json` |
| China | the same files as the other countries, with `cn`. Prices there are in yuan and written ¥ |
| Areas and which region is in which | `src/data/areas.mjs` |
| Width of the side bar and of the map beside a page | `--side` and `--pane` in `src/styles/main.css` |
| The 19 drawings | `src/lib/art.mjs` |
| Look of the map | `public/map/style.json` |
| Exchange rates | `src/data/rates.json` |

To add a theme, copy one block in `src/styles/tokens.css`, change its colours, and add its name to `src/lib/themes.mjs`. The page, the drawings and the map all follow it. The four month colours stay the same in every theme.

The map pictures at the top of country and region pages are made once and kept in `public/maps`. After moving many places or changing the map's look, delete the pictures you want redrawn and run `node scripts/headers.mjs` on a computer with Chrome (`CHROME_PATH` set to it).

The Hebrew originals are in `archive/hebrew-originals.zip`.

## Commands

- `npm install`, then `npm run dev` shows the site on your computer.
- `npm run build` checks the content, builds the site, prepares it for offline, and checks every link. It stops if something is wrong.
- `npm test` runs the logic tests. `npm run test:site` runs the browser tests on phone, iPad and computer sizes, after a build (first time: `npx playwright install chromium`).
