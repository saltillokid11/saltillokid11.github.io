# Agent Instructions — `saltillokid11.github.io`

Guidelines for AI agents editing Tanner Lancaster's personal portfolio site.

## Core Conventions

1. **Default Branch:** `main` (GitHub Pages deploys directly from `main` root `/`). Do not recreate or push to `master`.
2. **Zero-Build Static Site:** Pure HTML, CSS, and vanilla JS — no bundlers, npm packages, or build steps. Keep external dependencies minimal.
3. **Strict Hand-Coded vs. AI-Assisted Separation:**
   - Every entry in `data.json` → `projects[]` MUST specify `"codeOrigin": "hand-coded"` or `"codeOrigin": "ai-assisted"`.
   - All **Exago** and **Blippar** work is 100% `"hand-coded"`. Modern 2026 AI-collaborative builds (`ChokePoint`, `playwright_ai`, `soundtransitseeker`) are `"ai-assisted"`.
4. **Git-Verified Accuracy & Sanitization:**
   - Never claim dev authorship for QA-only campaigns. Reference `/home/tanner/dev/resume_trl/reference/Blippar_Git_Verified_Work_Summary.md` and `/home/tanner/dev/resume_trl/reference/Exago_SeleniumBDD_Work_Summary.md` for ground truth.
   - Always sanitize internal IPs, passwords, connection strings, and API keys out of any code snippets or config examples before committing.
5. **Code Snippets & Monokai Highlighting:**
   - Project breakdown pages live in `projects/*.html` and link `../styles.css?v=monokai`.
   - Use `<pre><code data-lang="...">` with `./code-highlight.js?v=monokai` (`csharp`, `js`, `blippbasic`, `gherkin`, `xml`).
   - Prefer substantive logic (state machines, math, hooks, config architecture) over boilerplate init code.
6. **Analytics:**
   - Every HTML page (`index.html` and all `projects/*.html`) must include the GoatCounter tag before `</body>`:
     ```html
     <script data-goatcounter="https://saltillokid11.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
     ```
7. **GitHub Actions Sync Safety:**
   - `scripts/sync-github.mjs` runs daily on `main` and preserves custom fields on existing `data.json` project entries (`codeOrigin`, `highlights`, `detailUrl`, `detailLabel`, `description`, `category`). Avoid renaming existing `name` keys that match GitHub repo names.
8. **Verification Before Pushing:**
   - Validate `data.json` parses cleanly (`JSON.parse`), run `node --check app.js projects/code-highlight.js`, and verify all relative links exist.
