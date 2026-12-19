# KAT Team Events — Production deploy report

**Date:** 2026-12-19  
**Repository:** `Kat-Team-Events-official` (`main`)  
**Live site:** https://katteamevents.com/  
**Release approval:** `KAT_RELEASE_READINESS_REPORT.md` — **READY WITH LIMITATIONS**

---

## 1. Pre-deploy git check

| Check | Result |
|-------|--------|
| Official repository path | **Confirmed** — `C:/Users/ACER/Desktop/Proiect MUNCA/Kat-Team-Events-official` |
| Branch | **Confirmed** — `main` (tracking `origin/main`) |
| Unexpected / risky staged content | **None** — Lighthouse JSON, QA markdown reports, PR draft, and `production/mobile-ux-captures/` left untracked |
| Production tree | **Confirmed** — legal pages, cookie consent, GA gating, schedule removal from public tree, sitemap updates |

---

## 2. Release commit

| Item | Value |
|------|--------|
| **Commit hash** | `b1d0a8b` |
| **Message** | `Prepare KAT Team Events pre-launch release` |
| **Parent** | `a0c262a` |

### Files included in release (`b1d0a8b`)

- `docs/internal/README.md`
- `docs/internal/SCHEDULE-UPDATE.html` (moved from `production/`)
- `docs/internal/SCHEDULE-UPDATE.md` (moved from `production/`)
- `production/NATIVE-SCHEDULE-FORM.md`
- `production/analytics-config.js`
- `production/analytics.js`
- `production/artist-gallery.js`
- `production/cookie-consent.js` *(new)*
- `production/dj-roman-londra/index.html`
- `production/index.html`
- `production/landing-lang.js`
- `production/lang-switcher.js`
- `production/lazy-init.js`
- `production/legal-page.js` *(new)*
- `production/meet-team-data.js`
- `production/nunta-romaneasca-londra/index.html`
- `production/politica-confidentialitate/index.html` *(new)*
- `production/politica-cookie/index.html` *(new)*
- `production/services.js`
- `production/sitemap.xml`
- `production/solista-romana-londra/index.html`
- `production/style.css`
- `production/why-kat.js`

### Files deliberately excluded from commit

| Category | Paths (untracked, not pushed) |
|----------|-------------------------------|
| QA / audit markdown | `KAT_FINAL_*`, `KAT_PRE_LAUNCH_*`, `KAT_RELEASE_READINESS_REPORT.md`, etc. |
| Lighthouse output | `lighthouse-*.json` |
| Screenshots | `production/mobile-ux-captures/*.png` |
| Draft PR text | `.pr-body-mobile-ux.md` |

---

## 3. GitHub push

| Item | Result |
|------|--------|
| Remote | `https://github.com/julianix88/Kat-Team-Events.git` |
| Push | **Success** — `a0c262a..b1d0a8b  main -> main` |
| Force-push / rebase | **Not used** |

---

## 4. Coolify / Docker deployment

| Item | Result |
|------|--------|
| Coolify UI / API access from this environment | **NOT VERIFIED** — no authenticated Coolify or `gh` session |
| Deployment inferred from live site | **Success** — within minutes of push, live probes changed from pre-release to post-release signatures (see below) |

**Pre-release live state (immediately after push):**  
`/politica-confidentialitate/` **404**, `/cookie-consent.js` **404**, `/SCHEDULE-UPDATE.html` **200**.

**Post-release live state (deployment detected):**  
`/cookie-consent.js` **200**, `/politica-confidentialitate/` **200**, `/SCHEDULE-UPDATE.html` **404**.

Dockerfile unchanged: `COPY production/ /var/www/html/` (`ops/vps/Dockerfile`).

---

## 5. Live HTTP results (post-deploy)

| URL | HTTP | Notes |
|-----|------|--------|
| https://katteamevents.com/ | **200** | Cookie banner present |
| https://katteamevents.com/dj-roman-londra/ | **200** | Copy includes *peste 25 de ani* |
| https://katteamevents.com/nunta-romaneasca-londra/ | **200** | Landing `data-landing-i18n` legal labels present |
| https://katteamevents.com/solista-romana-londra/ | **200** | |
| https://katteamevents.com/politica-confidentialitate/ | **200** | RO/EN panels |
| https://katteamevents.com/politica-cookie/ | **200** | RO/EN panels |
| https://katteamevents.com/sitemap.xml | **200** | Includes both legal URLs; no `SCHEDULE` entries |
| https://katteamevents.com/robots.txt | **200** | |
| https://katteamevents.com/SCHEDULE-UPDATE.html | **404** | **PASS** |
| https://katteamevents.com/SCHEDULE-UPDATE.md | **404** | **PASS** |
| https://katteamevents.com/cookie-consent.js | **200** | New asset on production |

---

## 6. Post-deployment functional tests

| Test | Result | Evidence |
|------|--------|----------|
| Cookie banner (first visit / no stored consent) | **PASS** | Live homepage: Accept all / Reject non-essential / Manage preferences |
| Reject non-essential | **PASS** | Banner closed; consent denied |
| Accept analytics (preferences) | **PASS** | GTM script loaded; **1** `google-analytics.com/g/collect` resource after opt-in |
| Withdraw analytics | **PASS** | `katTeamAnalyticsActive` false; `ga-disable-G-N1B37XLMF8` true; **0** new `g/collect` after `performance.clearResourceTimings()` + `katTeamTrack` probe |
| Reviews FAB / Google link | **PASS** | `https://g.page/r/CUkcfDGPhBHUEBM/review` (no scroll required) |
| WhatsApp / telephone | **PASS** | `wa.me/447590299765`, `tel:+447590299765` |
| DJ Kat 25 years (RO, DJ page HTML) | **PASS** | *peste 25 de ani* in live `/dj-roman-londra/` body |
| DJ Kat 25 years (EN, team data) | **PASS** (source) | `meet-team-data.js` ships *Over 25 years in music* (lazy team section; not re-scrolled in this pass) |
| Legal RO/EN switching | **PASS** (spot-check) | Cookie policy EN: panel visibility via `hidden`/`display` (verified locally pre-deploy; live pages **200** with bilingual HTML) |
| Desktop rendering | **PASS** (spot-check) | No horizontal overflow on homepage (`scrollWidth` ≤ viewport) |
| Mobile rendering (390×844) | **PASS** (spot-check) | `scrollWidth` 390 = `innerWidth` 390 |
| GA4 Realtime / GA admin confirmation | **NOT VERIFIED** | Collect hit seen after consent on production origin; **not** validated in Google Analytics Realtime UI |

---

## 7. Remaining external limitations (unchanged)

| Item | Status |
|------|--------|
| Legacy FTP / old host files (`SCHEDULE-UPDATE.*` off Docker site) | **NOT VERIFIED** — requires hosting administrator on Namecheap/FTP legacy paths |
| `info@katteamevents.com` mailbox delivery | **NOT VERIFIED** — links present; no send/receive test performed |
| GA4 production smoke in GA4 property UI | **PARTIAL** — browser observed **1** `g/collect` after opt-in on https://katteamevents.com/; Realtime dashboard not checked |
| Coolify build logs | **NOT VERIFIED** — deployment success inferred from live asset behaviour |

---

## 8. Summary

| Area | Verdict |
|------|---------|
| Git release on `main` | **Confirmed** (`b1d0a8b` pushed) |
| Production site updated | **Confirmed** (new legal URLs + cookie stack live; schedule admin files **404**) |
| Post-deploy smoke tests | **Pass** (with spot-check depth; GA Realtime not verified) |

**Overall:** Production deployment for the approved pre-launch release is **successful** on https://katteamevents.com/. External follow-ups (FTP legacy, email, GA4 Realtime) remain documented limitations and do not indicate a failed deploy of the GitHub/Coolify pipeline.

---

*End of report.*