import { KEYS } from './storage';

/**
 * Reading size, in three steps.
 *
 * The app is laid out in rem, so setting the root font size scales the type
 * without touching any component. One key in localStorage, applied before the
 * first render so a reload lands at the size you chose.
 *
 * 100% is the design's own size. 112% and 125% are the two steps the settings
 * page offers; there is no slider, because three choices are easier to judge
 * than a continuum and easier to test.
 */
export const TEXT_SIZES = [
  { value: 100, label: 'Default', note: '16px' },
  { value: 112, label: 'Larger', note: '18px' },
  { value: 125, label: 'Largest', note: '20px' },
];

const KEY = KEYS.TEXT_SIZE;

export function getTextSize() {
  try {
    const raw = Number(window.localStorage.getItem(KEY));
    return TEXT_SIZES.some((size) => size.value === raw) ? raw : 100;
  } catch (error) {
    return 100;
  }
}

export function applyTextSize(value) {
  const size = TEXT_SIZES.some((entry) => entry.value === value) ? value : 100;
  // The base is 16px; a percentage keeps the browser's own zoom and the user's
  // minimum font size in play, which a hardcoded pixel value would override.
  document.documentElement.style.fontSize = size === 100 ? '' : `${size}%`;
  return size;
}

export function setTextSize(value) {
  const size = applyTextSize(value);
  try {
    window.localStorage.setItem(KEY, String(size));
  } catch (error) {
    /* Private mode: the size still applies for this page. */
  }
  return size;
}
