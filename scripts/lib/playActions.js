// Shared helpers for the Stage 1 play audits.
//
// Each action is sent the way a person would send it in the selected mode:
// mouse (real pointer click), touch (real touchscreen tap through Chrome's
// touch input), or keyboard (focus the control with the keyboard model and
// press Enter/Space/arrow keys). No element.click() shortcuts are used here.

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const MODES = {
  mouse: {
    viewport: { width: 1280, height: 900, deviceScaleFactor: 1 },
    touch: false,
  },
  touch: {
    viewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
    touch: true,
  },
  keyboard: {
    viewport: { width: 1280, height: 900, deviceScaleFactor: 1 },
    touch: false,
  },
};

async function preparePage(page, modeName) {
  const mode = MODES[modeName];
  await page.setViewport(mode.viewport);
  if (page.emulateMediaFeatures) {
    // Keep motion on for the audits so animations and timers run normally.
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
  }
}

async function pressAt(page, modeName, x, y) {
  if (modeName === 'touch') {
    await page.touchscreen.tap(x, y);
  } else {
    await page.mouse.move(x, y);
    await page.mouse.click(x, y);
  }
  await sleep(25);
}

/**
 * Find a visible enabled element from a CSS selector or a text spec and
 * return its centre after scrolling it into view.
 */
async function findTarget(page, spec) {
  return page.evaluate((input) => {
    const visible = (el) => {
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      return (
        rect.width > 0 &&
        rect.height > 0 &&
        style.visibility !== 'hidden' &&
        style.display !== 'none'
      );
    };
    let candidates = [];
    if (input.selector) {
      candidates = [...document.querySelectorAll(input.selector)];
    } else {
      const tags = input.tags || ['button', '[role="tab"]', 'a'];
      candidates = tags.flatMap((tag) => [...document.querySelectorAll(tag)]);
      // Prefer the innermost matching control, and keep document order.
      candidates = [...new Set(candidates)];
      candidates.sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1));
    }
    const matcher = input.text
      ? new RegExp(input.text, input.flags || 'i')
      : null;
    const match = candidates.find((el) => {
      if (!visible(el)) return false;
      if (input.selector && !input.text) return true;
      if (input.selector && input.text) {
        const label = `${el.textContent || ''} ${el.getAttribute('aria-label') || ''}`.trim();
        return matcher.test(label);
      }
      const label = `${el.textContent || ''} ${el.getAttribute('aria-label') || ''}`.replace(/\s+/g, ' ').trim();
      if (input.exact) return label === input.text || (el.textContent || '').trim() === input.text;
      return matcher.test(label);
    });
    if (!match) return { found: false };
    if (input.allowDisabled !== true && (match.disabled || match.getAttribute('aria-disabled') === 'true')) {
      return { found: false, disabled: true };
    }
    match.scrollIntoView({ block: 'center', inline: 'center' });
    const rect = match.getBoundingClientRect();
    if (input.focus) {
      match.focus({ preventScroll: true });
    }
    return {
      found: true,
      x: Math.round(rect.left + rect.width / 2),
      y: Math.round(rect.top + rect.height / 2),
      text: (match.textContent || '').trim().slice(0, 80),
    };
  }, spec);
}

async function activateTarget(page, modeName, spec) {
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const target = await findTarget(page, { ...spec, focus: modeName === 'keyboard' });
    if (target.found) {
      if (modeName === 'keyboard') {
        // Buttons activate on Enter; Space is required only for checkboxes.
        const key = spec.space ? 'Space' : 'Enter';
        await page.keyboard.press(key);
        await sleep(25);
      } else {
        await pressAt(page, modeName, target.x, target.y);
      }
      return target;
    }
    await sleep(50);
  }
  throw new Error(`Target not found: ${JSON.stringify(spec)}`);
}

const clickSelector = (page, mode, selector, extra = {}) =>
  activateTarget(page, mode, { selector, ...extra });

const clickText = (page, mode, text, extra = {}) =>
  activateTarget(page, mode, { text, tags: extra.tags, exact: extra.exact, selector: extra.selector });

async function waitFor(page, fn, arg, { timeout = 10000, interval = 100, label = 'condition' } = {}) {
  const start = Date.now();
  let lastError = null;
  while (Date.now() - start < timeout) {
    try {
      if (await page.evaluate(fn, arg)) return true;
    } catch (error) {
      lastError = error;
    }
    await sleep(interval);
  }
  throw new Error(`Timed out after ${timeout}ms waiting for ${label}${lastError ? `: ${lastError.message}` : ''}`);
}

// Puppeteer's own waitForSelector is fine for plain CSS and accepts a timeout.
const waitSelector = (page, selector, timeout = 10000) =>
  page.waitForSelector(selector, { visible: true, timeout });

async function waitForText(page, text, timeout = 10000) {
  return waitFor(
    page,
    (needle) => document.body.innerText.toLowerCase().includes(needle.toLowerCase()),
    text,
    { timeout, label: `text "${text}"` }
  );
}

async function waitForPath(page, pathname, timeout = 15000) {
  return waitFor(
    page,
    (path) => window.location.pathname === path || window.location.pathname.endsWith(path),
    pathname,
    { timeout, label: `path ${pathname}` }
  );
}

/** Focus an input the way the mode would, then replace its contents. */
async function fillInput(page, mode, selector, value) {
  await waitSelector(page, selector, 10000);
  if (mode === 'keyboard') {
    await page.focus(selector);
    await page.keyboard.press('Home');
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (el && typeof el.select === 'function') el.select();
    }, selector);
    await page.keyboard.type(String(value));
    return;
  }
  const target = await findTarget(page, { selector });
  if (!target.found) throw new Error(`Input not found: ${selector}`);
  await pressAt(page, mode, target.x, target.y);
  await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (el && typeof el.select === 'function') el.select();
    else if (el) el.focus();
  }, selector);
  if (mode === 'touch') {
    // A phone uses the on-screen keyboard; typing still arrives as key events.
    await page.keyboard.type(String(value));
  } else {
    await page.keyboard.type(String(value));
  }
}

async function getRangeInfo(page, selector) {
  return page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      value: Number(el.value),
      min: Number(el.min),
      max: Number(el.max),
      step: Number(el.step || 1),
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
  }, selector);
}

/**
 * Move a range input to a value.
 * - keyboard: Home, then the exact number of ArrowRight presses.
 * - mouse/touch: drag the thumb from its current position to the target with
 *   real pointer/touch events (falling back to a tap on the track).
 */
async function setRange(page, mode, selector, targetValue) {
  const info = await getRangeInfo(page, selector);
  if (!info) throw new Error(`Range not found: ${selector}`);
  const y = info.top + info.height / 2;
  const fraction = (value) => (value - info.min) / (info.max - info.min);
  const xFor = (value) => info.left + info.width * fraction(value);

  if (mode === 'keyboard') {
    await page.focus(selector);
    await page.keyboard.press('Home');
    const steps = Math.round((targetValue - info.min) / info.step);
    for (let i = 0; i < steps; i += 1) await page.keyboard.press('ArrowRight');
    await sleep(40);
  } else {
    const startX = xFor(info.value);
    const endX = xFor(targetValue);
    if (mode === 'mouse') {
      await page.mouse.move(startX, y);
      await page.mouse.down();
      await page.mouse.move(endX, y, { steps: 12 });
      await page.mouse.up();
    } else {
      const client = await page.target().createCDPSession();
      await client.send('Input.dispatchTouchEvent', {
        type: 'touchStart',
        touchPoints: [{ x: startX, y }],
      });
      for (let i = 1; i <= 10; i += 1) {
        await client.send('Input.dispatchTouchEvent', {
          type: 'touchMove',
          touchPoints: [{ x: startX + ((endX - startX) * i) / 10, y }],
        });
      }
      await client.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await client.detach();
    }
    await sleep(80);
  }
  const after = await getRangeInfo(page, selector);
  return after.value;
}

async function reloadAndWait(page, url, selector) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await waitSelector(page, selector, 20000);
}

module.exports = {
  MODES,
  sleep,
  preparePage,
  pressAt,
  findTarget,
  activateTarget,
  clickSelector,
  clickText,
  waitFor,
  waitSelector,
  waitForText,
  waitForPath,
  fillInput,
  getRangeInfo,
  setRange,
  reloadAndWait,
};
