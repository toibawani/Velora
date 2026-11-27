/**
 * screenshot.js
 * Usage: node scripts/screenshot.js <screen> <stage>
 * Dev server must be running on http://localhost:3000/Velora
 *
 * The app uses React state (not URL) for routing.
 * We inject __DEV_INITIAL_SCREEN__ into the window before first render by
 * evaluating JS before navigation, then wait for the app to settle.
 */
const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const BASE = 'http://localhost:3000/Velora';

// Map screen name → { screen: string (matches App.js screen state), needsProfile: bool }
const SCREENS = {
  landing:         { screen: 'landing',    needsProfile: false },
  dashboard:       { screen: 'universe',   needsProfile: true  },
  atlas:           { screen: 'universe',   needsProfile: true  },
  dictionary:      { screen: 'dictionary', needsProfile: true  },
  'lesson-reader': { screen: 'learn',      needsProfile: true  },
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
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-web-security'],
  });

  for (const [vpName, vpW, vpH] of [['1440', 1440, 900], ['375', 375, 812]]) {
    const page = await browser.newPage();
    await page.setViewport({ width: vpW, height: vpH, deviceScaleFactor: 2 });

    // Intercept the first document load to inject localStorage before React mounts
    await page.evaluateOnNewDocument((profile, targetScreen) => {
      if (profile) {
        localStorage.setItem('vl_profile', JSON.stringify({ name: 'Preview' }));
      } else {
        localStorage.removeItem('vl_profile');
      }
      // Signal to App.js which screen to start on; we patch this via a global
      window.__INITIAL_SCREEN_OVERRIDE__ = targetScreen;
    }, cfg.needsProfile, cfg.screen);

    await page.goto(BASE, { waitUntil: 'networkidle2', timeout: 25000 });
    await new Promise(r => setTimeout(r, 1500));

    const fp = path.join(outDir, stage + '-' + vpName + '.png');
    await page.screenshot({ path: fp, fullPage: false });
    console.log('Saved:', 'docs/redesign/' + screen + '/' + stage + '-' + vpName + '.png');
    await page.close();
  }

  await browser.close();
  console.log('Done.');
})();
