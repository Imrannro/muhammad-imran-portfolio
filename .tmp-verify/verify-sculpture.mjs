import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import fs from 'node:fs';

const require = createRequire('/usr/local/share/bun-global/package.json');
const { chromium } = require('/usr/local/share/bun-global/node_modules/playwright');

const PORT = 4173;
const URL = `http://127.0.0.1:${PORT}/`;

const preview = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--host', '127.0.0.1', '--strictPort'], {
  stdio: ['ignore', 'pipe', 'pipe'],
});

async function waitForServer(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Preview server failed to start');
}

try {
  await waitForServer(URL);

  // List dist chunks
  const assets = fs.readdirSync('dist/assets').map((f) => {
    const sz = fs.statSync(`dist/assets/${f}`).size;
    return `${f}: ${(sz / 1024).toFixed(1)} KB`;
  });
  console.log('DIST ASSETS:\n  ' + assets.join('\n  '));

  const browser = await chromium.launch({
    headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
  });

  // 1. Desktop 1440x900
  const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await desktopCtx.newPage();
  const consoleErrors = [];
  const pageErrors = [];
  const desktopRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => pageErrors.push(String(err)));
  page.on('request', (req) => desktopRequests.push(req.url()));

  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.waitForSelector('canvas', { timeout: 10000 });
  // Wait for smooth crossfade + a couple rendered frames
  await page.waitForTimeout(900);

  const canvasBox = await page.locator('canvas').first().boundingBox();
  const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  await page.screenshot({ path: '.tmp-verify/desktop-hero.png', fullPage: false });

  // Move pointer across hero and verify smooth reaction without errors
  await page.mouse.move(1180, 260, { steps: 10 });
  await page.waitForTimeout(700);
  await page.screenshot({ path: '.tmp-verify/desktop-hero-pointer.png', fullPage: false });

  // Navigate via real About nav link and check portrait image loads cleanly
  await page.locator('header nav a[href="#about"]').click();
  await page.waitForTimeout(900);
  await page.locator('#about').scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  const aboutImg = await page.evaluate(() => {
    const img = document.querySelector('#about img');
    return img ? { complete: img.complete, naturalWidth: img.naturalWidth, src: img.currentSrc } : null;
  });
  await page.screenshot({ path: '.tmp-verify/desktop-about.png', fullPage: false });

  // Verify Resume Modal opens cleanly
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.getByRole('button', { name: /View Resume/i }).click();
  await page.waitForTimeout(350);
  const resumeVisible = await page.locator('#printable-resume').isVisible();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(250);

  const desktopLoadedThree = desktopRequests.some((u) => u.includes('three-vendor'));
  await desktopCtx.close();

  // 2. Desktop Reduced Motion
  const rmCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  });
  const rmPage = await rmCtx.newPage();
  const rmErrors = [];
  rmPage.on('pageerror', (e) => rmErrors.push(String(e)));
  await rmPage.goto(URL, { waitUntil: 'networkidle' });
  await rmPage.waitForSelector('canvas', { timeout: 10000 });
  await rmPage.waitForTimeout(700);
  await rmPage.screenshot({ path: '.tmp-verify/desktop-reduced-motion.png', fullPage: false });
  await rmCtx.close();

  // 3. Mobile 390x844 (MUST NOT load three-vendor!)
  const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const mPage = await mobileCtx.newPage();
  const mobileRequests = [];
  const mobileErrors = [];
  mPage.on('request', (req) => mobileRequests.push(req.url()));
  mPage.on('pageerror', (e) => mobileErrors.push(String(e)));

  await mPage.goto(URL, { waitUntil: 'networkidle' });
  await mPage.waitForTimeout(600);
  const mobileHasCanvas = (await mPage.locator('canvas').count()) > 0;
  const mobileLoadedThree = mobileRequests.some((u) => u.includes('three-vendor'));
  const mobileOverflow = await mPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  await mPage.screenshot({ path: '.tmp-verify/mobile-hero.png', fullPage: false });

  // 4. Tablet 768x1024
  const tabletCtx = await browser.newContext({ viewport: { width: 768, height: 1024 } });
  const tPage = await tabletCtx.newPage();
  await tPage.goto(URL, { waitUntil: 'networkidle' });
  await tPage.waitForTimeout(500);
  const tabletOverflow = await tPage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  await tPage.screenshot({ path: '.tmp-verify/tablet-hero.png', fullPage: false });

  console.log(JSON.stringify({
    desktop: { canvasBox, desktopOverflow, desktopLoadedThree, aboutImg, resumeVisible, consoleErrors, pageErrors },
    reducedMotion: { rmErrors },
    mobile: { mobileHasCanvas, mobileLoadedThree, mobileOverflow, mobileErrors },
    tablet: { tabletOverflow },
  }, null, 2));

  await browser.close();
} finally {
  preview.kill('SIGTERM');
}
