# LET Review Hub — Mobile-first PWA foundation

This is a runnable, static Progressive Web App (PWA) starter for the LET Review Hub. It is designed for Android phones first and also works in modern desktop browsers.

## Included and working
- Responsive dashboard for General Education, Professional Education, and BTLEd/TLE.
- A structured starter curriculum inventory covering all 10 GenEd subjects, 11 ProfEd groupings, Home Economics, AFA, Industrial Arts, ICT, and TLE common competencies/Trainers' Methodology.
- Searchable curriculum checklist with Not started / Learning / Mastered states.
- Local progress storage using browser localStorage.
- Situational multiple-choice practice with feedback and explanations for each option.
- Review queue, study activity tracking, preferences, and JSON export/import backup.
- PWA manifest and service worker to cache the app shell for repeat offline access.
- Offline fallback tutor responses for a small number of concepts.
- Secure backend integration scaffold for a live AI tutor (not live until configured).

## Important status and limitations
This is a functional foundation, not a finished or fully validated LET reviewer. The topic inventory is a broad study map, not a claim that every line is an official PRC TOS indicator. It still needs a source-by-source competency audit, deeper lesson content, and a larger validated question bank. The sample questions are starter questions, not official PRC questions.

Offline: once first loaded over HTTPS and cached, the app shell and locally saved progress can be accessed offline. Do not clear site data if you want to retain local progress. Export backups regularly. AI tutor, cloud synchronization, online account authentication, fresh content downloads, and remote updates require internet. Offline tutor responses are limited to built-in fallback explanations.

Progress is stored in the browser on this device. This starter does not yet provide account login or cloud sync.

## Run locally
A service worker requires localhost or HTTPS. From this folder, run a local static server, for example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy as a website
1. Upload the contents of this folder to the root of a GitHub repository (not the containing folder itself).
2. In GitHub, open Settings → Pages.
3. Choose Deploy from a branch, select `main` and `/ (root)`, then Save.
4. Wait for GitHub Pages to publish the HTTPS URL.
5. Open the URL on Android Chrome, allow the first load to finish, then use Chrome's menu → Add to Home screen / Install app.
6. Open it once while online so the service worker can cache the app shell. Test offline by enabling airplane mode and reopening the installed app.

## Connect the AI tutor securely (Supabase Edge Function scaffold)
1. Create a Supabase project.
2. Deploy `supabase/functions/ai-tutor/index.ts` as an Edge Function named `ai-tutor`.
3. Add the secrets `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in Supabase Edge Function secrets. The scaffold defaults to `gpt-6.1-sol`; choose a model enabled for your API project. Never put the API key in `app.js`, HTML, or any public repository.
4. Configure the frontend endpoint by creating `config.js` with:

```js
window.LET_HUB_CONFIG = {
  AI_ENDPOINT: 'https://YOUR_PROJECT_REF.supabase.co/functions/v1/ai-tutor'
};
```

5. Add `<script src="config.js"></script>` before `app.js` in `index.html`.
6. Configure authentication, rate limits, and allowed origins before making the endpoint public. The scaffold below is a minimal example and should be hardened before public production use.

## Cloud progress / authentication
`supabase/schema.sql` is a starting database schema only. It is not connected to this static app yet. Add Supabase Auth and row-level security policies, then replace local-only progress calls with authenticated API calls. Keep local offline writes and synchronize them when a connection returns.

## Suggested release gates
- [ ] Audit every subject and subtopic against the current official PRC TOS.
- [ ] Add authoritative references and date/version metadata to each lesson.
- [ ] Write and independently review full lessons, including exceptions and common misconceptions.
- [ ] Expand original situational question bank and verify every answer/rationale.
- [ ] Implement adaptive AI tutor with authenticated backend.
- [ ] Implement user accounts and encrypted/authorized cloud sync.
- [ ] Test Android Chrome install, offline reload, data persistence, and update behavior.
- [ ] Accessibility, security, privacy, and performance review.
