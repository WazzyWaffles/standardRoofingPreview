#!/usr/bin/env node
/**
 * Lightweight production verification for the static preview platform.
 * Discovers company demos via demo.config.json and enforces isolation contracts.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const errors = [];

const RESERVED_DIRS = new Set([
  "platform",
  "scripts",
  "node_modules",
  ".git",
  ".vercel",
  ".github",
]);

function assert(condition, message) {
  if (!condition) errors.push(message);
}

function read(rel) {
  const full = path.join(root, rel);
  assert(fs.existsSync(full), `Missing required file: ${rel}`);
  return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : "";
}

function listDemoDirs() {
  return fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => !RESERVED_DIRS.has(name) && !name.startsWith("."))
    .filter((name) => fs.existsSync(path.join(root, name, "demo.config.json")));
}

function walkFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === "screenshots") continue;
      walkFiles(full, exts, out);
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      out.push(full);
    }
  }
  return out;
}

const platformRequired = [
  "index.html",
  "robots.txt",
  "vercel.json",
  "netlify.toml",
  "_headers",
  "DEMO_GUIDE.md",
  "platform/css/landing.css",
  "platform/js/preview-guard.js",
];

platformRequired.forEach((rel) =>
  assert(fs.existsSync(path.join(root, rel)), `Missing: ${rel}`)
);

const landing = read("index.html");
assert(
  /content="noindex,\s*nofollow,\s*noarchive,\s*nosnippet"/.test(landing),
  "Root landing missing noindex robots meta"
);
assert(/EndlesslyGreene/.test(landing), "Root landing missing EndlesslyGreene brand");

const robots = read("robots.txt");
assert(/Disallow:\s*\//.test(robots), "robots.txt must Disallow /");
assert(!/Sitemap:/i.test(robots), "robots.txt must not reference a Sitemap");
assert(!fs.existsSync(path.join(root, "sitemap.xml")), "sitemap.xml must not exist on preview platform");

const vercel = read("vercel.json");
assert(/X-Robots-Tag/.test(vercel) && /noindex/.test(vercel), "vercel.json must set noindex X-Robots-Tag");
assert(/trailingSlash/.test(vercel), "vercel.json should enable trailingSlash");
assert(
  /"outputDirectory"\s*:\s*"\."/.test(vercel),
  'vercel.json outputDirectory must be "." (not public)'
);

const netlify = read("netlify.toml");
assert(/X-Robots-Tag/.test(netlify) && /noindex/.test(netlify), "netlify.toml must set noindex X-Robots-Tag");

const headersFile = read("_headers");
assert(/X-Robots-Tag/.test(headersFile) && /noindex/.test(headersFile), "_headers must set noindex X-Robots-Tag");

const guard = read("platform/js/preview-guard.js");
assert(/preventDefault/.test(guard), "preview-guard.js must prevent form submit");

const demos = listDemoDirs();
assert(demos.length > 0, "No company demos found (expected */demo.config.json)");

// Root landing must never enumerate company demos.
demos.forEach((slug) => {
  assert(
    !new RegExp(`/${slug}/?["'\\s>]`).test(landing) &&
      !landing.includes(`href="/${slug}`) &&
      !landing.includes(`href='/${slug}`),
    `Root landing must not link/list company demo: ${slug}`
  );
});

demos.forEach((slug) => {
  const configRel = `${slug}/demo.config.json`;
  const configRaw = read(configRel);
  let config;
  try {
    config = JSON.parse(configRaw);
  } catch {
    assert(false, `${configRel} is not valid JSON`);
    return;
  }

  assert(config.slug === slug, `${configRel}: slug must equal folder name "${slug}"`);
  assert(config.previewPath === `/${slug}/`, `${configRel}: previewPath must be "/${slug}/"`);
  assert(config.extractable === true, `${configRel}: extractable must be true`);
  assert(typeof config.companyName === "string" && config.companyName, `${configRel}: companyName required`);
  assert(typeof config.bodyClass === "string" && config.bodyClass, `${configRel}: bodyClass required`);

  const indexRel = `${slug}/index.html`;
  const demoHtml = read(indexRel);
  assert(
    /content="noindex,\s*nofollow,\s*noarchive,\s*nosnippet"/.test(demoHtml),
    `${slug}: missing noindex robots meta`
  );
  assert(
    new RegExp(`base href="/${slug}/"`).test(demoHtml),
    `${slug}: missing <base href="/${slug}/">`
  );
  assert(/preview-guard\.js/.test(demoHtml), `${slug}: missing preview-guard.js`);
  assert(
    new RegExp(`class="[^"]*${config.bodyClass}`).test(demoHtml) ||
      demoHtml.includes(`class="${config.bodyClass}"`),
    `${slug}: missing body namespace class ${config.bodyClass}`
  );

  assert(fs.existsSync(path.join(root, slug, "css")), `${slug}: missing css/ directory`);
  assert(fs.existsSync(path.join(root, slug, "js")), `${slug}: missing js/ directory`);
  assert(fs.existsSync(path.join(root, slug, "images")), `${slug}: missing images/ directory`);

  // Isolation: demo source must not reference other company demo paths.
  const otherSlugs = demos.filter((other) => other !== slug);
  const sourceFiles = walkFiles(path.join(root, slug), [".html", ".css", ".js", ".json"]);
  sourceFiles.forEach((file) => {
    const rel = path.relative(root, file);
    const text = fs.readFileSync(file, "utf8");
    otherSlugs.forEach((other) => {
      const patterns = [
        new RegExp(`/${other}/`),
        new RegExp(`\\.\\./${other}(/|")`),
        new RegExp(`["']${other}/`),
      ];
      patterns.forEach((pattern) => {
        assert(!pattern.test(text), `${rel}: must not depend on other demo "${other}"`);
      });
    });
  });
});

// Preserve known Standard Roofing asset contract without coupling other demos to it.
if (demos.includes("standardroofing")) {
  [
    "standardroofing/css/styles.css",
    "standardroofing/js/main.js",
    "standardroofing/images/hero.jpg",
    "standardroofing/images/residential.jpg",
    "standardroofing/images/commercial.jpg",
    "standardroofing/images/shingles.jpg",
    "standardroofing/images/storm.jpg",
  ].forEach((rel) => assert(fs.existsSync(path.join(root, rel)), `Missing: ${rel}`));

  const demo = read("standardroofing/index.html");
  assert(/disabled/.test(demo), "standardroofing: form controls should be disabled");
}

if (errors.length) {
  console.error("Build verification failed:\n");
  errors.forEach((e) => console.error(" -", e));
  process.exit(1);
}

console.log("Production build verification passed.");
console.log("Static platform ready for Vercel (no compile step).");
console.log(`Isolated demos (${demos.length}): ${demos.map((s) => `/${s}/`).join(", ")}`);
