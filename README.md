# EndlesslyGreene — Client Preview Platform

Centralized, access-controlled website demonstration platform for EndlesslyGreene clients.

**Production domain:** [https://preview.endlesslygreene.com](https://preview.endlesslygreene.com)

This is **not** a public marketing site and **not** a directory of all demos. Individual company previews are shared via direct URLs only.

## Structure

| Path | Purpose |
| --- | --- |
| `/` | Minimal EndlesslyGreene-branded platform landing |
| `/standardroofing/` | Standard Roofing Company redesign concept |
| `/platform/` | Shared platform CSS/JS (landing + preview guards) |
| `DEMO_GUIDE.md` | Instructions for adding future company demos |

See **[DEMO_GUIDE.md](./DEMO_GUIDE.md)** before adding or modifying demos.

## Local preview

```bash
python3 -m http.server 8080
```

- Landing: http://localhost:8080/
- Standard Roofing: http://localhost:8080/standardroofing/

Always serve from the repository root so `/platform/...` and `<base href>` paths resolve.

## Indexing & safety

- `<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">` on pages
- `robots.txt` disallows all crawlers
- `X-Robots-Tag` via `vercel.json`, `netlify.toml`, and `_headers`
- Inquiry forms disabled; `platform/js/preview-guard.js` reinforces demo-only behavior
- No advertising or analytics tracking
- Host with password / visitor access control before sharing preview URLs

## Deploy

Static site — compatible with Vercel (preferred) and Netlify. No build step required.

Do not deploy publicly without approval.

## Standard Roofing demo notes

Independent redesign concept for Standard Roofing Company (live site: [standardroofingva.com](https://www.standardroofingva.com/)).

Photography is illustrative stock imagery, labeled as such. No fabricated reviews, ratings, warranties, project photos, or testimonials.
