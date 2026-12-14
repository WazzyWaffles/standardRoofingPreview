# EndlesslyGreene Client Preview Platform — Demo Guide

This repository is the **centralized client website demo platform** for EndlesslyGreene.

**Production domain:** https://preview.endlesslygreene.com  
**Example demo:** https://preview.endlesslygreene.com/standardroofing/

This guide tells future AI coding agents (and humans) how to add, structure, isolate, test, extract, and deploy company demos **without affecting existing ones**.

---

## Architecture principles (modular + portable)

Every company demo is a **self-contained package**. Treat each `{company}/` folder as if it will someday become its own Git repository and Vercel project.

| Requirement | Rule |
| --- | --- |
| Isolated components | HTML pages, sections, and markup live only under `{company}/`. |
| Isolated styling | CSS lives only in `{company}/css/`. Never import another demo’s CSS. |
| Isolated assets | Images/media live only in `{company}/images/`. |
| Isolated fonts | Load fonts per demo (Google Fonts **or** self-host under `{company}/fonts/`). |
| Isolated metadata | Titles, descriptions, canonical URLs, and `demo.config.json` are per company. |
| Isolated configuration | `demo.config.json` is the demo’s portable manifest. |
| Unique design | Each demo may use a completely different visual system, layout, and motion. |
| No cross-demo deps | Never reference another company’s folder, classes, scripts, or assets. |
| Safe to add | Adding a new demo must not edit existing `{company}/` folders. |
| Extractable | Copying `{company}/` out of this repo must be enough to start a standalone site. |

**Shared platform code (`platform/`) is preview-only chrome**, not client product code:

- Root landing styles
- `preview-guard.js` (demo safety)

Client look-and-feel must never live in `platform/`.

---

## Repository layout

```text
/
├── index.html                 # Platform landing (EndlesslyGreene) — do not list demos here
├── platform/                  # Shared preview-platform assets only
│   ├── css/landing.css        # Root landing styles
│   └── js/preview-guard.js    # Global form/submit + tracking soft-guards
├── {company}/                 # One isolated package per company demo (lowercase slug)
│   ├── demo.config.json       # Portable metadata + extraction manifest (required)
│   ├── index.html             # Demo homepage
│   ├── css/                   # Company-only styles
│   ├── js/                    # Company-only scripts
│   ├── images/                # Company-only images / media
│   ├── fonts/                 # Optional self-hosted fonts
│   └── …                      # Optional extra pages (about.html, etc.)
├── scripts/
│   ├── verify-build.js        # Isolation + contract checks (`npm run build`)
│   └── new-demo.js            # Scaffold a new isolated demo (`npm run new-demo`)
├── robots.txt                 # Disallow all crawlers
├── vercel.json                # Headers + trailingSlash + outputDirectory "."
├── netlify.toml               # Headers (+ per-demo trailing-slash redirects)
├── _headers                   # Alternate header file for some hosts
├── DEMO_GUIDE.md              # This file
└── README.md
```

### Current demos

| Company | Folder | Public preview URL |
| --- | --- | --- |
| Standard Roofing Company | `standardroofing/` | https://preview.endlesslygreene.com/standardroofing/ |
| BK Roofing & Repairs, LLC | `bkroofing/` | https://preview.endlesslygreene.com/bkroofing/ |
| API Roofing & Construction | `apiroofing/` | https://preview.endlesslygreene.com/apiroofing/ |
| Dillon Roofing | `dillonroofing/` | https://preview.endlesslygreene.com/dillonroofing/ |
| McCarty Roofing | `mccartyroofing/` | https://preview.endlesslygreene.com/mccartyroofing/ |
| H Town Roof & Constructions | `htownroofco/` | https://preview.endlesslygreene.com/htownroofco/ |
| Roof Fix Houston | `rooffixhouston/` | https://preview.endlesslygreene.com/rooffixhouston/ |
| Top Roofing Houston | `toproofinghouston/` | https://preview.endlesslygreene.com/toproofinghouston/ |
| Monarch Roofing Houston | `monarchroofing/` | https://preview.endlesslygreene.com/monarchroofing/ |
| Patrick's Roofing LLC | `patricksroofing/` | https://preview.endlesslygreene.com/patricksroofing/ |
| CSI Renovations & Roofing | `csiroofers/` | https://preview.endlesslygreene.com/csiroofers/ |
| Tarrant Roofing | `tarrantroofing/` | https://preview.endlesslygreene.com/tarrantroofing/ |
| Canek Roofing & Construction | `canekllc/` | https://preview.endlesslygreene.com/canekllc/ |
| Ferris Roofing Contractors | `ferrisroofing/` | https://preview.endlesslygreene.com/ferrisroofing/ |
| Gate City Renovations | `gatecityrenovations/` | https://preview.endlesslygreene.com/gatecityrenovations/ |

Do **not** create a public index/listing page that enumerates all company demos.

### Route + asset isolation

- Public route for a company is always `/{slug}/` (trailing slash).
- Assets resolve under that route via `<base href="/{slug}/">` + relative paths (`css/…`, `js/…`, `images/…`, `fonts/…`).
- Do not place company files at the repo root or under another company’s folder.
- Do not create shared `shared-assets/`, `common-css/`, or cross-demo component libraries.

---

## How to create a new company demo

### 1. Choose the URL slug

- Lowercase only: `acmeroofing`, `lakeviewdental`, `standardroofing`
- Prefer letters/numbers; hyphens allowed if needed
- Must match the folder name and `demo.config.json` `slug` exactly

### 2. Scaffold the isolated package

Preferred:

```bash
npm run new-demo -- lakeviewdental "Lakeview Dental"
```

This creates:

- `lakeviewdental/demo.config.json`
- `lakeviewdental/index.html` (required preview contracts prefilled)
- `lakeviewdental/{css,js,images,fonts}/`
- A Netlify trailing-slash redirect for the new slug (if `netlify.toml` exists)

Manual equivalent:

```bash
mkdir -p {company}/{css,js,images,fonts}
```

Then add `demo.config.json` + `index.html` following the contracts below.

### 3. Build the unique design only inside that folder

Required baseline for every demo `index.html` (and every additional HTML page):

1. **noindex meta tags**
2. **`<base href="/{company}/">`** so relative assets work on `/company` and `/company/`
3. **`body` class** like `demo-{company}` for CSS namespacing
4. **Demo banner** stating this is an EndlesslyGreene demonstration, not the live site
5. **Disabled forms** (inputs + submit `disabled`, plus JS `preventDefault`)
6. **Include platform guard** before demo scripts:

```html
<script src="/platform/js/preview-guard.js" defer></script>
<script src="js/main.js" defer></script>
```

7. **Relative asset paths** within the company folder (`css/…`, `js/…`, `images/…`, `fonts/…`)
8. **No analytics / ads** (no GA, Meta Pixel, Tag Manager, Hotjar, etc.)
9. **`demo.config.json`** kept in sync with slug, title, description, and body class

Minimal head pattern:

```html
<meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
<meta name="googlebot" content="noindex, nofollow, noarchive, nosnippet" />
<meta name="description" content="…company-specific description…" />
<title>…company-specific title…</title>
<base href="/yourcompanyslug/" />
<link rel="stylesheet" href="css/styles.css" />
```

### 4. Keep styles, fonts, and assets namespaced

| Concern | Rule |
| --- | --- |
| CSS | Put styles only in `{company}/css/`. Do not edit `platform/css/landing.css` for demo look-and-feel. |
| Class collisions | Prefer a `body.demo-{company}` wrapper if you add global element rules that could bleed. |
| Images | Store under `{company}/images/` only. Never put company photos in another demo’s folder or in `platform/`. |
| Fonts | Load per-demo (Google Fonts or self-hosted under `{company}/fonts/`). |
| JS | Keep behavior in `{company}/js/`. Use `platform/js/preview-guard.js` for shared demo safety only. |
| Extra pages | Add sibling HTML under `{company}/` (e.g. `about.html` → `/yourcompanyslug/about.html`). |
| Config | Update only that company’s `demo.config.json`. |

### 5. Trailing-slash / refresh support

- `vercel.json` sets `"trailingSlash": true`.
- Every demo page must include `<base href="/{company}/">`.
- For Netlify (optional), add a 301 from `/{company}` → `/{company}/` in `netlify.toml` when introducing a new slug (`npm run new-demo` does this).

### 6. Do not touch other demos

When adding or editing a company:

- Do **not** modify other `{company}/` folders.
- Do **not** change shared platform behavior unless explicitly required for all demos.
- Do **not** add links from the root landing page to demos.
- Do **not** introduce package managers, databases, or auth “for convenience.”
- Do **not** create cross-demo shared CSS/JS/image folders.

### 7. Register the demo in docs

- Add a row to the **Current demos** table in this file.
- Leave the root landing page unchanged (no directory listing).

---

## `demo.config.json` contract

Every demo folder **must** include a config file. Example:

```json
{
  "slug": "yourcompanyslug",
  "companyName": "Your Company Name",
  "title": "Your Company Name | Redesign Concept by EndlesslyGreene",
  "description": "Independent website redesign demonstration…",
  "canonicalUrl": "https://www.example.com/",
  "previewPath": "/yourcompanyslug/",
  "status": "preview",
  "extractable": true,
  "bodyClass": "demo-yourcompanyslug",
  "entry": "index.html",
  "directories": {
    "css": "css",
    "js": "js",
    "images": "images",
    "fonts": "fonts"
  },
  "notes": "Self-contained demo. Safe to extract into a standalone repository."
}
```

`npm run build` discovers demos by finding `*/demo.config.json` and verifies isolation.

---

## How to test existing demos

Always serve from the **repository root** (not from inside a company folder):

```bash
npm start
# or: python3 -m http.server 8080
```

### Platform checks

1. Open http://localhost:8080/
2. Confirm EndlesslyGreene landing loads
3. Confirm the landing does **not** list or link company demos

### Per-demo checks

For each company (example: `standardroofing`):

1. Open http://localhost:8080/{slug}/
2. Hard-refresh and confirm CSS/JS/images/fonts load
3. Test mobile nav / key interactions
4. Test in-page anchors (e.g. `/standardroofing/#services`)
5. Confirm forms cannot submit
6. Confirm demo banner remains visible
7. Confirm no analytics/ad scripts were introduced
8. Spot-check that editing this demo did not change another demo’s folder

### Automated contract check

```bash
npm run build
```

This verifies:

- Required platform files exist
- Each demo has valid `demo.config.json`
- Preview contracts (`noindex`, `<base href>`, body class, preview-guard)
- Root landing does not link demos
- Demo source files do not reference other company slugs
- Known Standard Roofing assets remain present (when that demo exists)

### Regression rule when adding a new demo

Before finishing:

1. Re-test `/` (landing)
2. Re-test every **existing** demo URL quickly
3. Confirm `git status` / diff does not include unrelated company folders

---

## How to extract a demo into a standalone production website

When a prospect becomes a paying customer, extract **only** that company’s folder into a new repository and Vercel project.

### 1. Copy the package

```bash
# From this platform repo root
cp -R yourcompanyslug /path/to/new-repo
cd /path/to/new-repo
```

Everything needed for the design should already be inside that folder (`index.html`, `css/`, `js/`, `images/`, `fonts/`, `demo.config.json`).

### 2. Convert preview → production

In the new standalone repo:

1. **Remove** the EndlesslyGreene demo banner (or replace with real site chrome).
2. **Remove** `<script src="/platform/js/preview-guard.js">` (that file stays in the preview platform).
3. **Remove or rewrite** noindex robots meta tags for a public site (only when intentionally launching).
4. **Change** `<base href="/yourcompanyslug/">` → `<base href="/">` **or** remove `<base>` and keep root-relative/relative paths consistent.
5. **Enable forms** (remove `disabled`, wire real endpoints / CRM / email).
6. **Replace** illustrative stock imagery / placeholder claims with client-approved assets and copy.
7. **Update** title, description, canonical URL, Open Graph, favicons, and analytics as approved.
8. **Delete** `demo.config.json` or convert it into project docs — it is a preview-platform manifest, not required in production.

### 3. Add standalone hosting config

Create a new root-level `vercel.json` (example for a static site at repo root):

```json
{
  "trailingSlash": true,
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        }
      ]
    }
  ]
}
```

Do **not** copy preview-platform `robots.txt` `Disallow: /` into a public production site unless you intentionally want the site blocked.

### 4. Deploy as its own Vercel project

1. Create a new Git repository from the extracted folder.
2. Create a **new** Vercel project pointed at that repository.
3. Set the production domain to the customer’s domain.
4. Leave the preview platform copy at `preview.endlesslygreene.com/{slug}/` until the client asks to retire it.

### 5. Extraction checklist

- [ ] Only `{company}/` contents were copied (no other demos)
- [ ] No remaining `/platform/...` script or style references
- [ ] `<base href>` updated for root hosting
- [ ] Demo banner removed
- [ ] Forms enabled and pointed at real handling
- [ ] noindex / preview robots rules removed (if public launch)
- [ ] Assets, fonts, and CSS still load on the customer domain
- [ ] New Vercel project does not share the preview platform project settings

---

## Platform shared files (`platform/`)

Use `platform/` only for:

- EndlesslyGreene root landing presentation
- Cross-demo safety utilities (`preview-guard.js`)
- Future shared chrome that is explicitly platform-branded (not client-branded)

Never put client visual design, client copy, or client photography in `platform/`.

---

## Safety requirements (every demo)

### Search engines

Already enforced platform-wide:

- `robots.txt` → `Disallow: /`
- `vercel.json` / `netlify.toml` / `_headers` → `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet`
- Per-page `<meta name="robots" …>` and `<meta name="googlebot" …>`

Keep these intact on the preview platform.

### Forms & lead capture

- Disable all inquiry / contact / booking form controls in HTML.
- Prevent submit in demo JS.
- Keep `preview-guard.js` included as a second line of defense.
- Prefer `tel:` / `mailto:` only when the client wants those shown; remember this is still a preview.

### Tracking & ads

- Do not add advertising or analytics scripts.
- Do not embed third-party chat widgets that phone home without approval.
- `preview-guard.js` soft-blocks common globals (`gtag`, `fbq`, etc.) if accidentally introduced.

### Customer-facing clarity

Include a visible demo banner near the top of each demo stating:

- Produced by EndlesslyGreene
- Demonstration / concept only
- Not the live production website
- Forms disabled (when applicable)

---

## Local preview

From the repository root:

```bash
npm start
```

Then open:

- Platform landing: http://localhost:8080/
- Standard Roofing demo: http://localhost:8080/standardroofing/

Because demos use absolute `<base href="/{company}/">` and `/platform/...` paths, prefer serving from the **repo root**, not from inside a company folder.

---

## Production build / deploy check (Vercel)

This platform is static. There is no compile step. `npm run build` only verifies required files and isolation contracts.

`vercel.json` sets `"outputDirectory": "."` because static files live at the repo root — **not** in a `public/` folder. Do not change this to `public` or Vercel will fail with `STATIC_BUILD_NO_OUT_DIR`.

Before asking for approval to deploy:

1. Serve from repo root (`npm start` or `npx serve .`).
2. Verify `/` shows the EndlesslyGreene landing page (no demo directory).
3. Verify `/{company}/` loads the intended demo.
4. Hard-refresh and deep-link anchors (e.g. `/standardroofing/#services`).
5. Confirm CSS, JS, images, fonts, and mobile nav still work.
6. Confirm forms cannot submit.
7. Confirm no analytics/ad scripts were added.
8. Confirm `robots.txt` still disallows all.
9. Run `npm run build`.
10. Optionally run `npx vercel build` if the Vercel CLI is available (static output should mirror the repo).

Do **not** commit, push, or deploy unless the human explicitly approves.

---

## Checklist for a new demo PR / change set

- [ ] Created via `npm run new-demo` (or equivalent isolated folder)
- [ ] New folder uses lowercase slug matching the URL
- [ ] `demo.config.json` present and accurate
- [ ] Demo is fully self-contained under that folder
- [ ] Root landing page was **not** turned into a demo directory
- [ ] Existing demos still unchanged / still pass visual + functional checks
- [ ] noindex meta present on all new HTML pages
- [ ] `<base href="/{slug}/">` present
- [ ] `preview-guard.js` included
- [ ] Forms disabled; no tracking scripts
- [ ] Assets/fonts/CSS/JS namespaced under the company folder
- [ ] Local root-server verification completed for `/` + new demo + existing demos
- [ ] `npm run build` passes
- [ ] `DEMO_GUIDE.md` current-demos table updated
- [ ] No commit/push/deploy without approval

---

## Editing an existing demo

1. Work only inside that company folder.
2. Preserve design, motion, content, and behavior unless the task asks for redesign.
3. Keep `demo.config.json` in sync if title/description/slug metadata change.
4. Re-test the company URL and any additional pages after edits.
5. Re-test the root landing page quickly to ensure shared platform files still work.
6. Re-test at least one other demo if you touched anything under `platform/` (avoid unless necessary).

---

## What not to do

- Do not move an existing demo’s public path without an explicit request and redirect plan.
- Do not create `/demos`, `/clients`, or any browsable catalog page.
- Do not share one `styles.css` across companies.
- Do not import fonts, images, or scripts from another `{company}/` folder.
- Do not put secrets, CMS credentials, or real lead-routing endpoints in the preview repo.
- Do not enable real form posting “just for the demo.”
- Do not remove noindex headers or `robots.txt` Disallow rules on the preview platform.
- Do not modify an existing company demo while scaffolding a new one.
