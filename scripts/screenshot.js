/**
 * screenshot.js
 * Usage: node scripts/screenshot.js <screen> <stage>
 */
const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const BASE = 'http://localhost:3000/Velora';

const SCREENS = {
  landing:         { screen: 'landing',    needsProfile: false },
  dashboard:       { screen: 'universe',   needsProfile: true  },
  atlas:           { screen: 'universe',   needsProfile: true, subView: 'subject' },
  dictionary:      { screen: 'dictionary', needsProfile: true  },
  'lesson-reader': { screen: 'learn',      needsProfile: true, hash: '#/lesson/physics/motion' },
  simulations:     { screen: 'learn',      needsProfile: true  },
  games:           { screen: 'games',      needsProfile: true  },
  journey:         { screen: 'journey',    needsProfile: true  },
  analytics:       { screen: 'analytics',  needsProfile: true  },
  settings:        { screen: 'settings',   needsProfile: true  },
  onboarding:      { screen: 'splash',     needsProfile: false },
};

const [,, screen, stage] = process.argv;
if (!screen || !stage) { console.error('Usage: node scripts/screenshot.js <screen> <stage>'); process.exit(1); }
const cfg = SCREENS[screen];
if (!cfg) { console.error('Unknown screen:', screen); process.exit(1); }

const outDir = path.join(__dirname, '..', 'docs', 'redesign', screen);
fs.mkdirSync(outDir, { recursive: true });

const CHROME = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].find(p => fs.existsSync(p));
if (!CHROME) { console.error('Chrome/Chromium not found'); process.exit(1); }

(async () => {
  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });

  for (const [vpName, vpW, vpH] of [['1440', 1440, 900], ['375', 375, 812]]) {
    const page = await browser.newPage();
    await page.setViewport({ width: vpW, height: vpH, deviceScaleFactor: 2 });

    await page.evaluateOnNewDocument((profile, targetScreen) => {
      if (profile) {
        localStorage.setItem('velora_local_profile', JSON.stringify({
          v: 1,
          data: { name: 'Preview', createdAt: new Date().toISOString() }
        }));
      } else {
        localStorage.removeItem('velora_local_profile');
      }
      window.__INITIAL_SCREEN_OVERRIDE__ = targetScreen;
    }, cfg.needsProfile, cfg.screen);

    const targetUrl = cfg.hash ? `${BASE}${cfg.hash}` : BASE;
    await page.goto(targetUrl, { waitUntil: 'networkidle2', timeout: 30000 });
    await new Promise(r => setTimeout(r, 2000));

    if (cfg.subView === 'subject') {
      await page.evaluate(() => {
        const btn = document.querySelector('.rh-field') || document.querySelector('.shelf-discipline');
        if (btn) btn.click();
      });
      await new Promise(r => setTimeout(r, 1200));
    }

    const fp = path.join(outDir, stage + '-' + vpName + '.png');
    await page.screenshot({ path: fp, fullPage: false });
    console.log('Saved:', 'docs/redesign/' + screen + '/' + stage + '-' + vpName + '.png');
    await page.close();
  }

  await browser.close();
  console.log('Done.');
})();
