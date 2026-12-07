# Tanner Lancaster — Personal GitHub Page

A bright, airy, zero-build personal website & living portfolio designed to grow with every project, breakdown, and accomplishment.

Live site: [https://saltillokid11.github.io](https://saltillokid11.github.io)

## Project Structure

- `data.json` — **The main file to edit** for bio, "Right Now" status, accomplishments, projects (with `hand-coded` vs. `ai-assisted` separation), featured work showcase, timeline, and skills.
- `projects/` — Dedicated deep-dive breakdown & case-study pages:
  - `projects/exago-seleniumbdd.html` — Exago BI C#/Selenium/SpecFlow/NUnit architecture, Linux/Mono port, AWS MySQL telemetry DB, `RESTFn.cs`, and `.RunSettings` XML config breakdown.
  - `projects/blippar-ar-dev.html` — Git-verified Blippar Mobile AR dev portfolio (9 coded projects across BlippJS & BlippBasic, strictly separated from QA-only campaigns).
  - `projects/ariana-grande-ar.html` — Ariana Grande "ARI" Perfume AR case study, demo video, and BlippBasic Spotify API player snippet.
  - `projects/mms-times-square-arcade.html` — M&M's Times Square Interactive "ARcade" case study, archived launch video, and press.
  - `projects/orville-wonder-woman-ar.html` — Orville Redenbacher's × Wonder Woman AR case study & video.
  - `projects/code-highlight.js` — Zero-dependency Monokai syntax highlighter supporting `csharp` (with embedded SQL), `js`, `blippbasic`, `gherkin`, and `xml`.
- `github-activity.json` — Auto-generated daily by `.github/workflows/sync-github.yml` with latest public repos, commits, and recent GitHub activity.
- `scripts/sync-github.mjs` — Zero-dependency Node.js script that syncs GitHub repos & activity without overwriting hand-curated project fields (`codeOrigin`, `highlights`, `detailUrl`, descriptions, etc.).
- `.github/workflows/sync-github.yml` — Scheduled daily GitHub Action (plus manual `workflow_dispatch`) running on `main`.
- `assets/logo.svg` & `assets/showcase/` — Custom retro-minimal `TL` SVG logo/favicon and local showcase media.
- `index.html`, `styles.css`, `app.js` — Main layout, responsive styling (including Monokai syntax tokens), and dynamic rendering + Hand-Coded / AI-Assisted & category filters.
- `.nojekyll` — Tells GitHub Pages to serve static files directly without Jekyll.

## Analytics

Privacy-friendly, cookie-free visitor tracking is enabled via **GoatCounter** (`https://saltillokid11.goatcounter.com`) across `index.html` and all `projects/*.html` pages.

## Preview Locally

Because browsers restrict `fetch('./data.json')` over `file://`, start a local static server:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

## How to Grow Your Page

### Add a New Project

Add an object to the `"projects"` array in `data.json`:

```json
{
  "name": "my-new-repo",
  "title": "My Awesome New Project",
  "category": "Automation",
  "codeOrigin": "hand-coded",
  "status": "Active",
  "year": "2026",
  "featured": true,
  "accent": "coral",
  "description": "A short description of what it does and why you built it.",
  "highlights": [
    "Architecture: High-level structure summary",
    "Key feature or technical win"
  ],
  "tags": ["TypeScript", "Playwright"],
  "repoUrl": "https://github.com/saltillokid11/my-new-repo",
  "demoUrl": "",
  "detailUrl": "./projects/my-new-repo.html",
  "detailLabel": "Architecture & Code Snippets"
}
```

- `codeOrigin`: Use `"hand-coded"` (Non-AI) or `"ai-assisted"` to keep the top-level Projects filter accurate.
- `accent` / `color`: `"coral"`, `"sky"`, `"teal"`, `"amber"`, `"violet"`.
- Any new `category` automatically creates a filter tab.

### Add a New Project Breakdown Page

1. Create `projects/<slug>.html` matching the header/footer and `../styles.css?v=monokai` styling of existing pages.
2. Mark code blocks with `<code data-lang="csharp|js|blippbasic|gherkin|xml">` and include `<script src="./code-highlight.js?v=monokai" defer></script>`.
3. Include the GoatCounter `<script>` tag before `</body>`.

## Publish to GitHub Pages

Deployed directly from the `main` branch (`/` root) to [https://saltillokid11.github.io](https://saltillokid11.github.io).
