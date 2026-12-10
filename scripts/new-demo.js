#!/usr/bin/env node
/**
 * Scaffold an isolated company demo folder.
 * Usage: npm run new-demo -- <slug> "Company Name"
 *
 * Never modifies existing company demos or platform landing visuals.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");

const RESERVED = new Set([
  "platform",
  "scripts",
  "node_modules",
  ".git",
  ".vercel",
  ".github",
]);

function usage() {
  console.error('Usage: npm run new-demo -- <slug> "Company Name"');
  console.error("Example: npm run new-demo -- lakeviewdental \"Lakeview Dental\"");
  process.exit(1);
}

const slug = (process.argv[2] || "").trim().toLowerCase();
const companyName = (process.argv[3] || "").trim();

if (!slug || !companyName) usage();
if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error("Slug must be lowercase letters/numbers with optional hyphens.");
  process.exit(1);
}
if (RESERVED.has(slug)) {
  console.error(`Slug "${slug}" is reserved for platform use.`);
  process.exit(1);
}

const demoDir = path.join(root, slug);
if (fs.existsSync(demoDir)) {
  console.error(`Demo folder already exists: ${slug}/`);
  process.exit(1);
}

const bodyClass = `demo-${slug}`;
const title = `${companyName} | Redesign Concept by EndlesslyGreene`;
const description = `Independent website redesign demonstration for ${companyName} by EndlesslyGreene. Preview only — not the live production site.`;

const dirs = ["css", "js", "images", "fonts"].map((d) => path.join(demoDir, d));
dirs.forEach((d) => fs.mkdirSync(d, { recursive: true }));

const config = {
  slug,
  companyName,
  title,
  description,
  canonicalUrl: "",
  previewPath: `/${slug}/`,
  status: "preview",
  extractable: true,
  bodyClass,
  entry: "index.html",
  directories: {
    css: "css",
    js: "js",
    images: "images",
    fonts: "fonts",
  },
  notes:
    "Self-contained demo. Keep all styles, scripts, fonts, and media inside this folder. Do not import from other company demos.",
};

fs.writeFileSync(
  path.join(demoDir, "demo.config.json"),
  `${JSON.stringify(config, null, 2)}\n`,
  "utf8"
);

const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow, noarchive, nosnippet" />
  <meta name="googlebot" content="noindex, nofollow, noarchive, nosnippet" />
  <meta name="description" content="${description}" />
  <meta name="author" content="EndlesslyGreene" />
  <title>${title}</title>
  <base href="/${slug}/" />
  <!-- Load company-only fonts here (Google Fonts or fonts/ self-hosted). -->
  <link rel="stylesheet" href="css/styles.css" />
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main">Skip to content</a>

  <aside class="demo-banner" role="note">
    <p>
      Independent website redesign concept by
      <strong>EndlesslyGreene</strong>
      for ${companyName}. Demonstration only — not the live site.
      Inquiry forms are disabled.
    </p>
  </aside>

  <main id="main">
    <h1>${companyName}</h1>
    <p>Replace this scaffold with the company-specific design. Keep all assets inside <code>/${slug}/</code>.</p>
  </main>

  <script src="/platform/js/preview-guard.js" defer></script>
  <script src="js/main.js" defer></script>
</body>
</html>
`;

fs.writeFileSync(path.join(demoDir, "index.html"), indexHtml, "utf8");

fs.writeFileSync(
  path.join(demoDir, "css", "styles.css"),
  `/* ${companyName} — redesign concept by EndlesslyGreene
   Scoped to /${slug}/ only. Do not import into other demos.
   Namespace: body.${bodyClass} */

body.${bodyClass} {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  color: #152033;
  background: #f5f6f8;
}

.demo-banner {
  padding: 0.75rem 1rem;
  background: #0c2340;
  color: #f2f4f7;
  font-family: system-ui, sans-serif;
  font-size: 0.9rem;
}

.demo-banner strong {
  font-weight: 600;
}

.skip-link {
  position: absolute;
  left: -999px;
}

.skip-link:focus {
  left: 1rem;
  top: 1rem;
  z-index: 10;
  background: #fff;
  padding: 0.5rem 0.75rem;
}

main {
  max-width: 40rem;
  margin: 0 auto;
  padding: 3rem 1.25rem;
}
`,
  "utf8"
);

fs.writeFileSync(
  path.join(demoDir, "js", "main.js"),
  `(() => {
  // Company-only behavior. Do not import scripts from other demos.
})();
`,
  "utf8"
);

fs.writeFileSync(
  path.join(demoDir, "fonts", ".gitkeep"),
  "",
  "utf8"
);

const netlifyPath = path.join(root, "netlify.toml");
if (fs.existsSync(netlifyPath)) {
  const netlify = fs.readFileSync(netlifyPath, "utf8");
  const redirectBlock = `
[[redirects]]
  from = "/${slug}"
  to = "/${slug}/"
  status = 301
`;
  if (!netlify.includes(`from = "/${slug}"`)) {
    fs.writeFileSync(netlifyPath, `${netlify.trimEnd()}\n${redirectBlock}`, "utf8");
  }
}

console.log(`Created isolated demo scaffold: ${slug}/`);
console.log(`Preview path: /${slug}/`);
console.log("Next:");
console.log(`  1. Build the unique design only inside ${slug}/`);
console.log("  2. Update DEMO_GUIDE.md current-demos table");
console.log("  3. Serve from repo root and verify / and /" + slug + "/");
console.log("  4. Run: npm run build");
