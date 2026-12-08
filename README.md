# Standard Roofing Company — Homepage Redesign Concept

Independent website redesign demonstration produced by **EndlesslyGreene** for Standard Roofing Company (prospective customer review).

**Live business site:** [https://www.standardroofingva.com/](https://www.standardroofingva.com/)  
**Do not deploy publicly without client approval.**

## Purpose

A premium, fully responsive homepage concept that emphasizes verified business strengths:

- Three generations of roofing experience / family-owned operation
- Class A state licensed and insured
- Residential and commercial roofing
- Free roof assessments
- Repair-first approach
- Owner-supervised crews
- Chesterfield and surrounding Virginia communities

## Verified information used

Sourced from the current website and public business listings:

| Detail | Source |
| --- | --- |
| Standard Roofing Company; family owned & operated | standardroofingva.com |
| Class A state licensed and insured | standardroofingva.com |
| Established 1978; serving Virginia since 1976 | standardroofingva.com / BBB |
| Free / honest on-site inspection & estimate | standardroofingva.com |
| Residential & commercial services and materials list | standardroofingva.com/services |
| Manufacturer certifications (GAF, CertainTeed, Owens Corning, IKO) | standardroofingva.com/services |
| Located in Goochland, Virginia | standardroofingva.com |
| Phones: 804-784-7027 / 804-282-7240 / 804-746-5110 | standardroofingva.com |
| Owner: Mark A. Plummer | BBB business profile |

Photography on this demonstration is **illustrative stock imagery**, clearly labeled as such — not completed customer projects.

No fabricated reviews, ratings, warranties, project photos, or testimonials are included.

## Local preview

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Screenshots

Captured after build (see `screenshots/`):

- `desktop-hero.png` — desktop hero / navigation
- `desktop-full.png` — desktop capture
- `mobile-hero.png` — mobile hero
- `mobile-services.png` — mobile services section

## Indexing & access control

- `<meta name="robots" content="noindex, nofollow, noarchive, nosnippet">`
- `robots.txt` disallows all crawlers
- `X-Robots-Tag` headers via `netlify.toml`, `vercel.json`, and `_headers`
- Inquiry form fields and submit button are disabled
- Host with password protection / visitor access control before sharing

## Notes for client review

This is a design demonstration only. It is not affiliated with the production site’s search listings and should not be published as the live website without approval.
