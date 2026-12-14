import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
const out = 'docs/screenshots';
await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
const page = await context.newPage();
const captures = [];
async function shot(name, description) {
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true, animations: 'disabled' });
  captures.push({ file: `${name}.png`, description });
}
try {
  const quote = { symbol: 'AAPL', name: 'Apple Inc.', open: 240, high: 246, low: 239, price: 245.5, volume: 24000000, latest_trading_day: '2026-12-11', previous_close: 242, change: 3.5, change_percent: '1.45%' };
  await page.route('http://127.0.0.1:8000/**', async route => {
    const path = new URL(route.request().url()).pathname;
    const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization,content-type', 'access-control-allow-methods': 'GET,POST,DELETE,OPTIONS' };
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    let json = { message: 'Saved' };
    if (path === '/stocks') json = [{ symbol: 'AAPL', name: 'Apple Inc.' }];
    if (path === '/portfolio/summary') json = [quote];
    if (path.startsWith('/portfolio/summary/')) json = quote;
    if (path.includes('-data/')) json = { symbol: 'AAPL', name: 'Apple Inc.', metadata: {}, weekly_data: Array.from({ length: 12 }, (_, i) => ({ date: `2026-${String(12 - Math.floor(i / 4)).padStart(2, '0')}-${String(25 - i % 4 * 7).padStart(2, '0')}`, open: 245-i, high: 248-i, low: 242-i, close: 246-i, adjusted_close: 246-i, volume: 24000000+i*100000, dividend_amount: 0 })) };
    return route.fulfill({ json, headers });
  });
  await context.addInitScript(() => { localStorage.setItem('access_token', 'documentation-session'); localStorage.setItem('user_email', 'demo@example.test'); });
  await page.goto('http://127.0.0.1:3000/loggedin');
  await page.getByPlaceholder('Type a symbol or company name').fill('Apple');
  await page.getByRole('button', { name: 'Add to my stocks' }).first().waitFor();
  await shot('01-search', 'Search suggestions using a synthetic market-data fixture.');
  await page.getByRole('button', { name: 'Add to my stocks' }).first().click();
  await page.goto('http://127.0.0.1:3000/mystocks');
  await page.getByRole('button', { name: 'Details', exact: true }).first().waitFor();
  await page.getByPlaceholder('0', { exact: true }).first().fill('10');
  await page.getByPlaceholder('0.00', { exact: true }).first().fill('230');
  await shot('02-portfolio', 'Portfolio positions and browser-local purchase details.');
  await page.getByRole('button', { name: 'Details', exact: true }).first().click();
  await page.waitForURL('**/stock-details?symbol=AAPL');
  await page.getByRole('heading', { name: 'Apple Inc. (AAPL)', exact: true }).waitFor();
  await page.getByRole('heading', { name: 'Weekly Data', exact: true }).waitFor();
  await page.locator('svg circle').first().waitFor();
  await shot('03-history', 'Historical charts rendered from synthetic quote data.');

  await writeFile(`${out}/capture-manifest.json`, JSON.stringify({ capturedFrom: process.env.GITHUB_SHA || 'local checkout', data: 'Synthetic demonstration data', screens: captures }, null, 2) + '\n');
} finally { await browser.close(); }
