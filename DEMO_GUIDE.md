# EndlesslyGreene Client Preview Platform — Demo Guide

This repository is the **centralized client website demo platform** for EndlesslyGreene.

**Production domain:** https://preview.endlesslygreene.com  
**Example demo:** https://preview.endlesslygreene.com/standardroofing/

This guide tells future AI coding agents (and humans) how to add, structure, isolate, test, and deploy new company demos **without affecting existing ones**.

---

## Platform goals

- One Vercel-compatible static site hosting many independent company demos.
- Root URL (`/`) is a minimal EndlesslyGreene-branded landing page — **not** a directory of demos.
- Each company demo lives at `/{company}/` using a **lowercase** URL slug.
- Demos must not share CSS, JS, images, or page templates unless intentionally placed under `platform/`.
- Entire platform is **noindex** (meta tags + `robots.txt` + `X-Robots-Tag` headers).
- No real form submissions, advertising pixels, analytics, or customer-facing actions.
- Keep it lightweight: static HTML/CSS/JS only. No databases, auth systems, or heavy frameworks unless a specific demo truly requires them (prefer static).

---

## Repository layout

```text
/
├── index.html                 # Platform landing (EndlesslyGreene) — do not list demos here
├── platform/                  # Shared preview-platform assets only
│   ├── css/landing.css        # Root landing styles
│   └── js/preview-guard.js    # Global form/submit + tracking soft-guards
├── {company}/                 # One folder per company demo (lowercase slug)
│   ├── index.html             # Demo homepage
│   ├── css/                   # Company-only styles
│   ├── js/                    # Company-only scripts
│   ├── images/                # Company-only images / media
│   └── …                      # Optional extra pages, fonts, etc.
├── robots.txt                 # Disallow all crawlers
├── vercel.json                # Headers + trailingSlash + outputDirectory "."
├── netlify.toml               # Headers (+ optional redirects)
├── _headers                   # Alternate header file for some hosts
├── DEMO_GUIDE.md              # This file
└── README.md
```

### Current demos

| Company | Folder | Public preview URL |
| --- | --- | --- |
| Standard Roofing Company | `standardroofing/` | https://preview.endlesslygreene.com/standardroofing/ |

Do **not** create a public index/listing page that enumerates all company demos.

---

## How to add a new company demo

### 1. Choose the URL slug

- Lowercase only: `acmeroofing`, `lakeviewdental`, `standardroofing`
- No spaces; prefer single-word or concatenated names
- Must match the folder name exactly

### 2. Create an isolated folder

```bash
mkdir -p {company}/{css,js,images}
```

Example:

```bash
mkdir -p lakeviewdental/{css,js,images}
```

### 3. Build the demo only inside that folder

Required baseline for every demo `index.html` (and every additional HTML page):

1. **noindex meta tags**
2. **`<base href="/{company}/">`** so relative assets work on `/company` and `/company/`
3. **`body` class** like `demo-{company}` for optional CSS namespacing
4. **Demo banner** stating this is an EndlesslyGreene demonstration, not the live site
5. **Disabled forms** (inputs + submit `disabled`, plus JS `preventDefault`)
6. **Include platform guard** before demo scripts:

```html
<script src="/platform/js/preview-guard.js" defer></script>
<script src="js/main.js" defer></script>
```

7. **Relative asset paths** within the company folder (`css/…`, `js/…`, `images/…`)
8. **No analytics / ads** (no GA, Meta Pixel, Tag Manager, Hotjar, etc.)

Minimal head pattern:

```html
<meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
<meta name="googlebot" content="noindex, nofollow, noarchive, nosnippet" />
<base href="/yourcompanyslug/" />
<link rel="stylesheet" href="css/styles.css" />
```

### 4. Isolate styles and assets

| Concern | Rule |
| --- | --- |
| CSS | Put styles only in `{company}/css/`. Do not edit `platform/css/landing.css` for demo look-and-feel. |
| Class collisions | Prefer a `body.demo-{company}` wrapper if you add global element rules that could bleed. |
| Images | Store under `{company}/images/` only. Never put company photos in another demo’s folder or in `platform/`. |
| Fonts | Load per-demo (Google Fonts or self-hosted under `{company}/fonts/`). |
| JS | Keep behavior in `{company}/js/`. Use `platform/js/preview-guard.js` for shared demo safety only. |
| Extra pages | Add sibling HTML under `{company}/` (e.g. `about.html` → `/yourcompanyslug/about.html`). |

### 5. Trailing-slash / refresh support

- `vercel.json` sets `"trailingSlash": true`.
- Every demo page must include `<base href="/{company}/">`.
- For Netlify (optional), add a 301 from `/{company}` → `/{company}/` in `netlify.toml` when introducing a new slug.

### 6. Do not touch other demos

When adding or editing a company:

- Do **not** modify other `{company}/` folders.
- Do **not** change shared platform behavior unless explicitly required for all demos.
- Do **not** add links from the root landing page to demos.
- Do **not** introduce package managers, databases, or auth “for convenience.”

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

Keep these intact.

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
python3 -m http.server 8080
```

Then open:

- Platform landing: http://localhost:8080/
- Standard Roofing demo: http://localhost:8080/standardroofing/

Because demos use absolute `<base href="/{company}/">` and `/platform/...` paths, prefer serving from the **repo root**, not from inside a company folder.

---

## Production build / deploy check (Vercel)

This platform is static. There is no compile step. `npm run build` only verifies required files.

`vercel.json` sets `"outputDirectory": "."` because static files live at the repo root — **not** in a `public/` folder. Do not change this to `public` or Vercel will fail with `STATIC_BUILD_NO_OUT_DIR`.

Before asking for approval to deploy:

1. Serve from repo root (`python3 -m http.server` or `npx serve .`).
2. Verify `/` shows the EndlesslyGreene landing page (no demo directory).
3. Verify `/{company}/` loads the intended demo.
4. Hard-refresh and deep-link anchors (e.g. `/standardroofing/#services`).
5. Confirm CSS, JS, images, fonts, and mobile nav still work.
6. Confirm forms cannot submit.
7. Confirm no analytics/ad scripts were added.
8. Confirm `robots.txt` still disallows all.
9. Optionally run `npx vercel build` if the Vercel CLI is available (static output should mirror the repo).

Do **not** commit, push, or deploy unless the human explicitly approves.

---

## Checklist for a new demo PR / change set

- [ ] New folder uses lowercase slug matching the URL
- [ ] Demo is fully self-contained under that folder
- [ ] Root landing page was **not** turned into a demo directory
- [ ] Existing demos still unchanged / still pass visual + functional checks
- [ ] noindex meta present on all new HTML pages
- [ ] `<base href="/{slug}/">` present
- [ ] `preview-guard.js` included
- [ ] Forms disabled; no tracking scripts
- [ ] Assets namespaced under the company folder
- [ ] Local root-server verification completed
- [ ] `DEMO_GUIDE.md` updated if structure conventions changed
- [ ] No commit/push/deploy without approval

---

## Editing an existing demo

1. Work only inside that company folder.
2. Preserve design, motion, content, and behavior unless the task asks for redesign.
3. Re-test the company URL and any additional pages after edits.
4. Re-test the root landing page quickly to ensure shared platform files still work.

---

## What not to do

- Do not move an existing demo’s public path without an explicit request and redirect plan.
- Do not create `/demos`, `/clients`, or any browsable catalog page.
- Do not share one `styles.css` across companies.
- Do not put secrets, CMS credentials, or real lead-routing endpoints in the repo.
- Do not enable real form posting “just for the demo.”
- Do not remove noindex headers or `robots.txt` Disallow rules.
