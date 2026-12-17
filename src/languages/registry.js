/**
 * Registered languages inside VELORA.
 *
 * Adding a new language later means adding its entry here and its JSON pack in
 * src/languages/packs/<id>.json — the engine, RTL/LTR layout, audio fallback,
 * progress tracking, and conversation partner read from this metadata.
 */
export const LANGUAGES = [
  {
    id: 'persian',
    name: 'Persian',
    subtitle: 'Farsi · Iranian Persian',
    nativeName: 'فارسی',
    isoCode: 'fa',
    speechLocale: 'fa-IR',
    dir: 'rtl',
    requiresTranslit: true,
    status: 'available',
    reviewed: false,
    description:
      'From loanwords you already know and the living alphabet to everyday Tehran conversation, stories, and classical poetry.',
    partner: {
      name: 'Persian Partner',
      nativeTitle: 'هم‌صحبت فارسی',
      tagline: 'A calm conversation partner from first greetings to ghazals.',
    },
  },
  {
    id: 'french',
    name: 'French',
    subtitle: 'Français',
    nativeName: 'Français',
    isoCode: 'fr',
    speechLocale: 'fr-FR',
    dir: 'ltr',
    requiresTranslit: false,
    status: 'coming_soon',
    reviewed: false,
    description: 'Planned. Empty pack waiting for full lessons and review.',
  },
  {
    id: 'arabic',
    name: 'Arabic',
    subtitle: 'العربية',
    nativeName: 'العربية',
    isoCode: 'ar',
    speechLocale: 'ar-SA',
    dir: 'rtl',
    requiresTranslit: true,
    status: 'coming_soon',
    reviewed: false,
    description: 'Planned. Empty pack waiting for full lessons and review.',
  },
  {
    id: 'italian',
    name: 'Italian',
    subtitle: 'Italiano',
    nativeName: 'Italiano',
    isoCode: 'it',
    speechLocale: 'it-IT',
    dir: 'ltr',
    requiresTranslit: false,
    status: 'coming_soon',
    reviewed: false,
    description: 'Planned. Empty pack waiting for full lessons and review.',
  },
  {
    id: 'spanish',
    name: 'Spanish',
    subtitle: 'Español',
    nativeName: 'Español',
    isoCode: 'es',
    speechLocale: 'es-ES',
    dir: 'ltr',
    requiresTranslit: false,
    status: 'coming_soon',
    reviewed: false,
    description: 'Planned. Empty pack waiting for full lessons and review.',
  },
];

export const AVAILABLE_LANGUAGES = LANGUAGES.filter((entry) => entry.status === 'available');

export function findLanguage(id) {
  return LANGUAGES.find((entry) => entry.id === id) || null;
}

export const CEFR_LEVELS = [
  { id: 'A0', label: 'A0 · First sounds', note: 'Mostly English support, short phrases' },
  { id: 'A1', label: 'A1 · Everyday beginnings', note: 'Short phrases with English gloss' },
  { id: 'A2', label: 'A2 · Simple conversations', note: 'Gradually shifting to target language' },
  { id: 'B1', label: 'B1 · Independent chat', note: 'Target language by default' },
  { id: 'B2', label: 'B2 · Stories, idioms & verse', note: 'Nuance, register, and poetry' },
  { id: 'C1', label: 'C1 · Subtle register', note: 'Literature, formal prose, dialects' },
  { id: 'C2', label: 'C2 · Literary fluency', note: 'Unrestricted discussion' },
];
