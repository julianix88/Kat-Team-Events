# Google Search Console — katteamevents.com

This guide is for the site owner. The agent does not have Search Console API access unless you connect an authorized integration later.

## 1. Add a Domain property

1. Open [Google Search Console](https://search.google.com/search-console).
2. Choose **Add property** → **Domain**.
3. Enter: `katteamevents.com` (no `https://`, no path).
4. Google will show a **TXT** DNS record to add at your DNS host (OVH or wherever `katteamevents.com` is managed).

## 2. Verify ownership (DNS)

1. In your DNS panel, create a **TXT** record with the name/host Google specifies (often `@` or the apex domain).
2. Paste the verification token as the TXT value.
3. Wait for DNS propagation (minutes to 48 hours).
4. In Search Console, click **Verify**.

Keep the TXT record in place so verification stays valid.

## 3. Submit the sitemap

1. In Search Console, open **Sitemaps** (left menu).
2. Enter: `https://katteamevents.com/sitemap.xml`
3. Click **Submit**.

The production sitemap lists the homepage, Romanian SEO landings, English SEO landings under `/en/`, and supporting files (`llms.txt`, etc.).

## 4. Inspect landing pages

Use **URL inspection** for each URL after deployment (not before merge/deploy):

**Romanian**

- `https://katteamevents.com/dj-roman-londra/`
- `https://katteamevents.com/solista-romana-londra/`
- `https://katteamevents.com/nunta-romaneasca-londra/`

**English**

- `https://katteamevents.com/en/romanian-dj-london/`
- `https://katteamevents.com/en/romanian-singer-london/`
- `https://katteamevents.com/en/romanian-wedding-entertainment-london/`

For each URL, confirm:

- **URL is on Google** (after indexing) or **URL is available to Google** when testing live.
- **Page fetch** succeeds.
- **Indexing allowed** (no `noindex`).
- **Canonical** matches the inspected URL.
- **Hreflang** (where present) lists matching `ro-RO` and `en-GB` alternates.

## 5. Request indexing (when needed)

After a meaningful deploy or new landing page:

1. URL inspection → enter the URL.
2. If the live URL is correct, use **Request indexing** sparingly for new/changed URLs (not the entire site).

Prefer sitemap submission and internal links for routine updates.

## 6. Monitor performance

In **Performance** (Search results):

| Metric | What to watch |
|--------|----------------|
| Impressions | Visibility for target queries |
| Clicks | Traffic from search |
| CTR | Snippet/title appeal |
| Average position | Ranking movement (direction, not obsession) |

Filter by **Page** (landing URLs) and **Query** (Romanian/English keywords). Compare month over month after enough data accumulates (often 2–4 weeks).

## Technical checklist (site repo)

| Item | Location |
|------|-----------|
| robots.txt | `production/robots.txt` — allows crawlers; sitemap URL declared |
| Sitemap | `production/sitemap.xml` |
| Canonical + hreflang | Each landing `index.html` `<head>` |
| JSON-LD | FAQ + Service/Person on landings |

## What we cannot verify without GSC access

- Live indexing status on production right now
- Real impressions, clicks, or average position
- Manual Actions or security issues in GSC

Use this guide after an authorized deploy from `main` through Coolify.