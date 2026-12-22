# Internal documentation (not deployed)

Files here are **not** served on https://katteamevents.com/ (they live outside `production/`).

- `SCHEDULE-UPDATE.html` — legacy HTML instructions for booked dates / `schedule.js`.
- `SCHEDULE-UPDATE.md` — same operational notes in Markdown.
- `NATIVE-SCHEDULE-FORM.md` — PHP booking setup notes for operators.
- `PROJECT-REFERENCE.md` — developer context for Cursor / handoff.
- `GOOGLE-BUSINESS-PROFILE.md` — GBP copy draft (internal).

The public Docker image copies only `production/` (see `.dockerignore` for exclusions within that tree).