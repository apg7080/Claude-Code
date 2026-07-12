#!/usr/bin/env node
/**
 * Headless smoke-check for NovaMed demos.
 *
 * Usage:
 *   node .claude/scripts/verify-demos.mjs [demo-name ...] [--headed]
 *
 * Requires: npm i playwright  (uses system chromium if
 * PLAYWRIGHT_BROWSERS_PATH or CHROMIUM_PATH is set).
 */
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '../..');
const SCREEN_DIR = join(ROOT, '.claude/scratch/screens');
const args = process.argv.slice(2);
const headed = args.includes('--headed');
const wanted = args.filter(a => !a.startsWith('--'));

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };

const demosDir = join(ROOT, 'novamed-demos');
const demos = readdirSync(demosDir)
  .filter(d => statSync(join(demosDir, d)).isDirectory())
  .filter(d => existsSync(join(demosDir, d, 'index.html')))
  .filter(d => wanted.length === 0 || wanted.includes(d));

if (demos.length === 0) {
  console.error(`No demos matched ${wanted.join(', ')} in novamed-demos/`);
  process.exit(1);
}

const server = createServer((req, res) => {
  let path = join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    if (statSync(path).isDirectory()) path = join(path, 'index.html');
  } catch { /* fall through to 404 below */ }
  try {
    const body = readFileSync(path);
    res.setHeader('Content-Type', MIME[extname(path)] ?? 'application/octet-stream');
    res.end(body);
  } catch {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain');
    res.end('not found');
  }
});
await new Promise(r => server.listen(0, r));
const port = server.address().port;

const { chromium } = await import('playwright');
const launchOpts = { headless: !headed };
if (process.env.CHROMIUM_PATH) launchOpts.executablePath = process.env.CHROMIUM_PATH;
const browser = await chromium.launch(launchOpts);
mkdirSync(SCREEN_DIR, { recursive: true });

const results = [];
for (const demo of demos) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];   // JS exceptions — always a failure
  const warnings = []; // blocked/failed external resources (fonts, CDN) — reported, not fatal
  page.on('console', m => {
    if (m.type() !== 'error') return;
    (/Failed to load resource|net::ERR_/.test(m.text()) ? warnings : errors).push(m.text());
  });
  page.on('pageerror', e => errors.push(String(e)));

  const row = { demo, load: 'FAIL', height: 0, plays: 'n/a', errors: 0 };
  try {
    await page.goto(`http://localhost:${port}/novamed-demos/${demo}/`, { waitUntil: 'networkidle', timeout: 15000 });
    row.load = 'ok';

    // Main content section must not be a collapsed sliver (PR #2 bug class).
    const main = page.locator('.proto-ui section, .proto-ui .editor, .proto-ui [class*="section"]').first();
    row.height = Math.round((await main.boundingBox().catch(() => null))?.height ?? 0);

    // Click play (if present) and require DOM mutations within 3s.
    const play = page.locator('[id*="play" i], [class*="play" i], button:has-text("Play")').first();
    if (await play.count()) {
      const before = await page.content();
      await play.click({ timeout: 2000 }).catch(() => {});
      await page.waitForTimeout(3000);
      row.plays = (await page.content()) !== before ? 'yes' : 'NO MUTATIONS';
    }

    await page.screenshot({ path: join(SCREEN_DIR, `${demo}.png`) });
  } catch (e) {
    errors.push(String(e));
  }
  // Demos require anime.js from cdnjs; flag explicitly when it never loaded.
  const hasAnime = await page.evaluate(() => typeof window.anime === 'function').catch(() => false);
  if (!hasAnime) errors.push("window.anime missing — cdnjs blocked or offline; animations cannot run (consider vendoring anime.min.js into novamed-core)");

  row.errors = errors.length;
  row.warnings = warnings.length;
  if (errors.length) row.errorDetail = errors.slice(0, 3);
  results.push(row);
  await page.close();
}

await browser.close();
server.close();

let failed = false;
console.log('\ndemo                 load  height  plays          js-errors  resource-warnings');
for (const r of results) {
  const bad = r.load !== 'ok' || r.height < 100 || r.plays === 'NO MUTATIONS' || r.errors > 0;
  failed ||= bad;
  console.log(
    `${r.demo.padEnd(20)} ${r.load.padEnd(5)} ${String(r.height).padEnd(6)}px ${String(r.plays).padEnd(14)} ${String(r.errors).padEnd(10)} ${r.warnings}${bad ? '   << FAIL' : ''}`
  );
  for (const e of r.errorDetail ?? []) console.log(`    - ${e}`);
}
console.log(`\nScreenshots: ${SCREEN_DIR}`);
process.exit(failed ? 1 : 0);
