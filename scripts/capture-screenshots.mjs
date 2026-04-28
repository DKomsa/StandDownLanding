/**
 * capture-screenshots.mjs
 *
 * Captures visual review screenshots of the landing page.
 * Run with: npm run screenshots
 *
 * Requirements:
 *   - Dev server must be running on http://localhost:5173 (npm run dev)
 *   - playwright is listed as a devDependency
 *
 * Output: review-screenshots/
 *   01-desktop-1440.jpg  — full-page at 1440px width
 *   02-mobile-390.jpg    — full-page at 390px width
 *   03-email-submitted.jpg   — hero email submitted, chip selector visible
 *   04-chip-selected.jpg     — chip selected, confirmation message shown
 */

import { chromium } from 'playwright';
import { mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import path from 'path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT  = path.join(ROOT, 'review-screenshots');
const URL  = process.env.SCREENSHOT_URL ?? 'http://localhost:5173';

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();

/** Expands the viewport to full scroll height, then saves a screenshot. */
async function fullPageShot(page, filename) {
  const fullHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width: page.viewportSize().width, height: fullHeight });
  await page.screenshot({ path: path.join(OUT, filename) });
  console.log(`  ✓  ${filename}`);
}

console.log(`\nCapturing screenshots from ${URL}`);
console.log(`Saving to: ${OUT}\n`);

// ── 1. Desktop full-page — 1440px ────────────────────────────────────────────
const desktop = await browser.newPage();
await desktop.setViewportSize({ width: 1440, height: 900 });
await desktop.goto(URL, { waitUntil: 'networkidle' });
await desktop.waitForTimeout(800);
await fullPageShot(desktop, '01-desktop-1440.jpg');
await desktop.close();

// ── 2. Mobile full-page — 390px ──────────────────────────────────────────────
const mobile = await browser.newPage();
await mobile.setViewportSize({ width: 390, height: 844 });
await mobile.goto(URL, { waitUntil: 'networkidle' });
await mobile.waitForTimeout(800);
await fullPageShot(mobile, '02-mobile-390.jpg');
await mobile.close();

// ── 3. Email submitted state ──────────────────────────────────────────────────
const sub1 = await browser.newPage();
await sub1.setViewportSize({ width: 1440, height: 900 });
await sub1.goto(URL, { waitUntil: 'networkidle' });
await sub1.waitForTimeout(500);
await sub1.fill('input[type="email"]', 'test@example.com');
await sub1.locator('button:has-text("Get your early map")').click();
await sub1.waitForTimeout(600);
await sub1.evaluate(() => window.scrollTo({ top: 0 }));
await sub1.screenshot({ path: path.join(OUT, '03-email-submitted.jpg') });
console.log('  ✓  03-email-submitted.jpg');
await sub1.close();

// ── 4. Email submitted + symptom chip selected ────────────────────────────────
const sub2 = await browser.newPage();
await sub2.setViewportSize({ width: 1440, height: 900 });
await sub2.goto(URL, { waitUntil: 'networkidle' });
await sub2.waitForTimeout(500);
await sub2.fill('input[type="email"]', 'test@example.com');
await sub2.locator('button:has-text("Get your early map")').click();
await sub2.waitForTimeout(600);
await sub2.locator('button.chip').first().click(); // "I can't switch off"
await sub2.waitForTimeout(400);
await sub2.evaluate(() => window.scrollTo({ top: 0 }));
await sub2.screenshot({ path: path.join(OUT, '04-chip-selected.jpg') });
console.log('  ✓  04-chip-selected.jpg');
await sub2.close();

await browser.close();
console.log('\nDone.\n');
