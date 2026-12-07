# Tanner Lancaster — Personal GitHub Page

A bright, airy, zero-build personal website & living portfolio designed to grow as you create more projects and accomplishments.

## Project Structure

- `data.json` — **The main file to edit** for your bio, "Right Now" status, accomplishments, projects, featured work showcase, timeline, and skills.
- `github-activity.json` — Auto-generated daily by `.github/workflows/sync-github.yml` with your latest public repos, commits, and recent GitHub activity.
- `scripts/sync-github.mjs` — Zero-dependency Node.js script that syncs GitHub repos & activity without overwriting your hand-curated project details.
- `.github/workflows/sync-github.yml` — Scheduled daily GitHub Action (plus manual `workflow_dispatch` trigger) that runs the sync and commits updates automatically.
- `assets/showcase/` — Screenshots for featured work, press articles, case studies, and demos.
- `index.html` — Page layout & semantic structure.
- `styles.css` — Bright, airy, responsive styling.
- `app.js` — Renders everything from `data.json` + handles category filters, copy-to-clipboard, and live GitHub repo lookup.
- `.nojekyll` — Tells GitHub Pages to serve files directly without running Jekyll.

## Preview Locally

Because browsers restrict `fetch('./data.json')` over `file://`, start a quick local server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## How to Grow Your Page

Open `data.json` and add new entries to any list:

### Add a New Project

Add an object to the `"projects"` array:

```json
{
  "name": "my-new-repo",
  "title": "My Awesome New Project",
  "category": "Automation",
  "status": "Active",
  "year": "2026",
  "featured": true,
  "accent": "coral",
  "description": "A short, human description of what it does and why you built it.",
  "tags": ["TypeScript", "Playwright"],
  "repoUrl": "https://github.com/saltillokid11/my-new-repo",
  "demoUrl": ""
}
```

- Available `accent` / `color` values: `"coral"`, `"sky"`, `"teal"`, `"amber"`, `"violet"`.
- Any new `"category"` automatically creates a new filter tab on the page!

### Add a New Accomplishment

Add an object to `"accomplishments"`:

```json
{
  "year": "2026",
  "badge": "Impact",
  "color": "teal",
  "icon": "trophy",
  "title": "Cut E2E Test Runtime in Half",
  "summary": "Parallelized Playwright suites and streamlined fixtures across CI.",
  "highlight": "Playwright • CI/CD"
}
```

- Available `icon` values: `"sparkles"`, `"compass"`, `"trophy"`, `"rocket"`, `"star"`.

### Update Your "Right Now" Box

Edit `about.now` in `data.json` whenever you start learning something new or shift focus.

## Publish to GitHub Pages

This site uses relative paths, so it works in **either** setup:

1. **Main user site (`https://saltillokid11.github.io`)**: Push these files to the root of your `saltillokid11.github.io` repository on `main` (or `master`).
2. **Project site (`https://saltillokid11.github.io/portfolio`)**: Push these files to the root of `saltillokid11/portfolio`, then enable **Settings → Pages → Deploy from a branch (`main` / root)**.
