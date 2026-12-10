# LET Review Hub — Full Replacement Website Package

This package consolidates the current website into complete replacement files. It avoids adding separate adapter or topic-access scripts.

## Included
- `index.html`, `styles.css`, `app.js`, `sw.js` — full app shell, mobile layout, navigation, lesson reader, mastery tracker, local progress, practice, tutor fallback, review queue, backup/restore, and PWA caching.
- `curriculum.js` — the 25-grouping curriculum and its built-in compatibility adapter.
- `lessons.js` — 25 lesson modules: 4 original starter lessons plus 21 additional English modules (22 English modules total).
- `questions.js`, `manifest.webmanifest`, `icon.svg`, `.nojekyll`.
- `supabase/schema.sql` and `supabase/functions/ai-tutor/index.ts` — retained backend scaffolding, not deployed/configured by this package.

## Replace the website files
1. Open the GitHub repository: https://github.com/mindoa293-hub/website-README.md
2. Upload **all files and folders from this ZIP** to the repository root. Choose **replace** when GitHub asks about files with the same names.
3. Keep the folder structure for `supabase/`.
4. Commit to the `main` branch. GitHub Pages should redeploy automatically.
5. Open the website and hard-refresh. On Android, if an old version remains, open the site once in an Incognito tab to test the fresh cache.

## Important content and feature status
- The 25 subject groupings and topic mastery tracker are included. Every topic has an Open lesson action. Published lessons open; topics without a completed module show an honest development notice.
- The lesson library currently contains 25 modules (including 22 English modules, 2 ProfEd modules, and 1 Home Economics module), **not completed lessons for all 399 curriculum topics**.
- Lesson content and questions are original study drafts. They remain marked as drafts pending authoritative source and current PRC TOS audit. Do not treat them as official PRC questions or a guarantee of exam coverage.
- Google sign-in, secure cloud accounts/sync, the mandatory daily 200-question challenge, and a live AI tutor are **not activated** in this package. The tutor UI has a local fallback; Supabase files are scaffolding only and require secure configuration/deployment. No API keys belong in browser code.
- Existing progress is saved in the browser's local storage. Export a backup before replacing/clearing browser data.

## Script order
`index.html` loads `curriculum.js`, `questions.js`, `lessons.js`, and then `app.js`. The curriculum adapter and topic-open behavior are already built into the first and last files; no extra script tags are needed.
