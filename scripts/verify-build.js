#!/usr/bin/env node
/**
 * Lightweight production verification for the static preview platform.
 * Confirms required paths exist and critical demo/platform contracts hold.
 */
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const errors = [];

function assert(condition, message) {
  if (!condition) errors.push(message);
}

function read(rel) {
  const full = path.join(root, rel);
  assert(fs.existsSync(full), `Missing required file: ${rel}`);
  return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : "";
}

const required = [
  "index.html",
  "robots.txt",
  "vercel.json",
  "DEMO_GUIDE.md",
  "platform/css/landing.css",
  "platform/js/preview-guard.js",
  "standardroofing/index.html",
  "standardroofing/css/styles.css",
  "standardroofing/js/main.js",
  "standardroofing/images/hero.jpg",
  "standardroofing/images/residential.jpg",
  "standardroofing/images/commercial.jpg",
  "standardroofing/images/shingles.jpg",
  "standardroofing/images/storm.jpg",
];

required.forEach((rel) => assert(fs.existsSync(path.join(root, rel)), `Missing: ${rel}`));

const landing = read("index.html");
assert(/noindex/.test(landing), "Root landing missing noindex");
assert(/EndlesslyGreene/.test(landing), "Root landing missing EndlesslyGreene brand");
assert(!/standardroofing/.test(landing), "Root landing must not link/list company demos");

const demo = read("standardroofing/index.html");
assert(/noindex/.test(demo), "Demo missing noindex");
assert(/base href="\/standardroofing\/"/.test(demo), "Demo missing <base href>");
assert(/preview-guard\.js/.test(demo), "Demo missing preview-guard.js");
assert(/demo-standardroofing/.test(demo), "Demo missing body namespace class");
assert(/disabled/.test(demo), "Demo form controls should be disabled");

const robots = read("robots.txt");
assert(/Disallow:\s*\//.test(robots), "robots.txt must Disallow /");

const vercel = read("vercel.json");
assert(/X-Robots-Tag/.test(vercel), "vercel.json missing X-Robots-Tag");
assert(/trailingSlash/.test(vercel), "vercel.json should enable trailingSlash");
assert(/"outputDirectory"\s*:\s*"\."/.test(vercel), "vercel.json outputDirectory must be \".\" (not public)");

const guard = read("platform/js/preview-guard.js");
assert(/preventDefault/.test(guard), "preview-guard.js must prevent form submit");

if (errors.length) {
  console.error("Build verification failed:\n");
  errors.forEach((e) => console.error(" -", e));
  process.exit(1);
}

console.log("Production build verification passed.");
console.log("Static platform ready for Vercel (no compile step).");
console.log("Demo path: /standardroofing/");
