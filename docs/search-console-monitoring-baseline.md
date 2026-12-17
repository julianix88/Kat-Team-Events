# Search Console monitoring baseline — KAT Team Events

**Purpose:** Track SEO landing performance after deploy. Fill **Verified (GSC)** only from Search Console exports; keep **Manual check** for qualitative reviews.

**Property:** `katteamevents.com` (Domain)  
**Baseline date:** _set after first GSC data pull_  
**Reporting cadence:** Monthly (same week each month)

---

## Target queries — Romanian (RO landings)

| Query theme | Example queries | Primary URL | Impressions (GSC) | Clicks (GSC) | CTR (GSC) | Avg position (GSC) | Manual notes |
|-------------|-----------------|-------------|-------------------|--------------|-----------|--------------------|--------------|
| DJ Londra | dj român londra, dj nuntă românească londra | `/dj-roman-londra/` | | | | | |
| Solistă | solistă română londra, vocale live nuntă | `/solista-romana-londra/` | | | | | |
| Nuntă | nuntă românească londra, muzică nuntă uk | `/nunta-romaneasca-londra/` | | | | | |

---

## Target queries — English (EN landings)

| Query theme | Example queries | Primary URL | Impressions (GSC) | Clicks (GSC) | CTR (GSC) | Avg position (GSC) | Manual notes |
|-------------|-----------------|-------------|-------------------|--------------|-----------|--------------------|--------------|
| Romanian DJ London | romanian dj london, romanian wedding dj london | `/en/romanian-dj-london/` | | | | | |
| Romanian singer London | romanian singer london, romanian live vocals london | `/en/romanian-singer-london/` | | | | | |
| Wedding entertainment | romanian wedding entertainment london, romanian mc london | `/en/romanian-wedding-entertainment-london/` | | | | | |

---

## Homepage (supporting)

| URL | Role |
|-----|------|
| `https://katteamevents.com/` | Brand + hub; EN/RO switcher links to `/en/…` landings when EN selected |

---

## Manual checks (each release after deploy)

- [ ] URL Inspection: canonical OK on all six landings
- [ ] Hreflang pairs RO ↔ EN return 200
- [ ] Sitemap lastmod reflects deploy date
- [ ] No accidental `noindex` on landings
- [ ] Rich results test (FAQ schema) — optional external validator

---

## Recommendations (not verified data)

- Build internal links from homepage hub (EN mode → `/en/…` URLs).
- Monitor branded queries (`kat team events`, `dj kat londra`) separately.
- After WhatsApp GA4 key events are live, compare search clicks to `whatsapp_click` / `landing_whatsapp_click` trends (GA4, not GSC).

---

## Export tip

Search Console → Performance → Export (CSV). Store files under your own archive (not required in git).