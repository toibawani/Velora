/** Persian digits (U+06F0-U+06F9). Never Arabic-Indic (U+0660-U+0669). */
const DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianNumber(value) {
  return String(value)
    .split('')
    .map((char) => (/[0-9]/.test(char) ? DIGITS[Number(char)] : char))
    .join('');
}

export function toLatinNumber(value) {
  return String(value).replace(/[\u06F0-\u06F9]/g, (char) => String(char.charCodeAt(0) - 0x06f0));
}
