# Internal documentation (not deployed)

Files here are **not** copied into the Docker image (`production/` only).

- `SCHEDULE-UPDATE.html` — legacy HTML instructions for booked dates / `schedule.js`.
- `SCHEDULE-UPDATE.md` — same operational notes in Markdown (moved out of `production/` so Docker does not publish it).

The public site serves only `production/`; these internal files are not deployed via `ops/vps/Dockerfile`.