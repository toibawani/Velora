/**
 * VELORA navigation registry.
 *
 * One list of destinations, one list of routes. The sidebar, the mobile bar and
 * the audits all read from here, so a destination cannot exist in one surface
 * and be missing from another.
 *
 * The top nav is exactly the logo (which goes Home), Learn, Minds, Dictionary
 * and the account menu. Everything else is reached by a link inside one of
 * those surfaces, so the bar cannot grow a sixth item by accident.
 */
import { Books, BookOpenText, Brain, House, Translate, UserCircle } from '@phosphor-icons/react';
import { isFeatureEnabled } from './config/features';

const ALL_DESTINATIONS = [
  {
    id: 'learn',
    label: 'Learn',
    path: '/learn',
    icon: Books,
    description: 'The library: six fields, their disciplines, and what is written',
  },
  {
    id: 'courses',
    label: 'Courses',
    path: '/courses',
    icon: Books,
    description: 'Structured courses from zero to advanced, with lessons, examples and quizzes',
  },
  {
    id: 'minds',
    label: 'Minds',
    path: '/minds',
    icon: Brain,
    description: 'Talk with reconstructed historical thinkers, grounded in their writings',
  },
  {
    id: 'dictionary',
    label: 'Dictionary',
    path: '/dictionary',
    icon: BookOpenText,
    description: 'Terms looked up, with what they actually mean',
  },
  {
    id: 'languages',
    label: 'Languages',
    path: '/languages',
    icon: Translate,
    description: 'Learn a language, from first sounds to poetry',
    feature: 'languages',
  },
];

/** Destinations whose feature flag is on. Languages is off until audio is approved. */
export const DESTINATIONS = ALL_DESTINATIONS.filter(
  (item) => !item.feature || isFeatureEnabled(item.feature)
);

/**
 * The phone bar keeps Home and Me as tap targets even though they are not in
 * the desktop top nav: a phone has no logo row to fall back on, and an account
 * menu hidden behind a text link is a worse target than a labelled tap.
 */
export const MOBILE_DESTINATIONS = [
  {
    id: 'home',
    label: 'Home',
    path: '/home',
    icon: House,
    description: 'Where you left off',
  },
  ...DESTINATIONS,
  {
    id: 'me',
    label: 'Me',
    path: '/me',
    icon: UserCircle,
    description: 'Progress, notes, next up and settings',
  },
];

export const DESTINATION_IDS = DESTINATIONS.map((item) => item.id);

/**
 * Every address the app answers.
 *
 * `audit: true` means the layout audit opens it directly. Dynamic routes name
 * one real example so the audit measures a page that exists rather than a
 * pattern it cannot construct.
 */
export const ROUTES = [
  { id: 'front', name: 'Front', path: '/', public: true },
  { id: 'home', name: 'Home', path: '/home', destination: 'home' },
  { id: 'learn', name: 'Learn', path: '/learn', destination: 'learn' },
  { id: 'courses', name: 'Courses', path: '/courses', destination: 'courses' },
  {
    id: 'course-overview',
    name: 'Course: overview',
    path: '/courses/ai-ml',
    pattern: '/courses/:courseId',
    destination: 'courses',
  },
  {
    id: 'course-lesson',
    name: 'Course: lesson',
    path: '/courses/ai-ml/m1/m1-l1',
    pattern: '/courses/:courseId/:moduleId/:lessonId',
    destination: 'courses',
  },
  { id: 'learn-field', name: 'Learn: field', path: '/learn/science', pattern: '/learn/:fieldId', destination: 'learn' },
  { id: 'learn-discipline', name: 'Learn: discipline', path: '/learn/science/physics', pattern: '/learn/:fieldId/:disciplineId', destination: 'learn' },
  {
    id: 'learn-topic',
    name: 'Learn: topic',
    path: '/learn/science/physics/motion',
    pattern: '/learn/:fieldId/:disciplineId/:topicSlug',
    destination: 'learn',
  },
  { id: 'dialogues', name: 'Dialogues', path: '/learn/dialogues', destination: 'learn' },
  {
    id: 'dialogue-figure',
    name: 'Dialogue: figure',
    path: '/learn/dialogues/einstein',
    pattern: '/learn/dialogues/:figureId',
    destination: 'learn',
  },
  { id: 'deep-read', name: 'Deep read', path: '/deep/black-holes', pattern: '/deep/:readId', destination: 'learn' },
  { id: 'minds', name: 'Minds', path: '/minds', destination: 'minds' },
  {
    id: 'mind',
    name: 'Mind: chat',
    path: '/minds/einstein',
    pattern: '/minds/:slug',
    destination: 'minds',
  },
  { id: 'dictionary', name: 'Dictionary', path: '/dictionary', destination: 'dictionary' },
  { id: 'dictionary-term', name: 'Dictionary: entry', path: '/dictionary/momentum', pattern: '/dictionary/:termId', destination: 'dictionary' },
  { id: 'languages', name: 'Languages', path: '/languages', destination: 'languages', feature: 'languages' },
  { id: 'language-home', name: 'Language: home', path: '/languages/persian', pattern: '/languages/:langId', destination: 'languages', feature: 'languages' },
  { id: 'language-lesson', name: 'Language: lesson', path: '/languages/persian/lesson/persian-words-you-know', pattern: '/languages/:langId/lesson/:lessonId', destination: 'languages', feature: 'languages' },
  { id: 'language-partner', name: 'Language: partner', path: '/languages/persian/partner', pattern: '/languages/:langId/partner', destination: 'languages', feature: 'languages' },
  { id: 'practice', name: 'Practice', path: '/practice', destination: 'practice' },
  { id: 'practice-game', name: 'Practice: game', path: '/practice/games/quiz', pattern: '/practice/games/:gameId', destination: 'practice' },
  { id: 'me', name: 'Me', path: '/me', destination: 'me' },
  { id: 'me-progress', name: 'Me: progress', path: '/me/progress', destination: 'me' },
  { id: 'me-notes', name: 'Me: notes', path: '/me/notes', destination: 'me' },
  { id: 'me-shelf', name: 'Me: shelf', path: '/me/shelf', destination: 'me' },
  { id: 'me-next-up', name: 'Me: next up', path: '/me/next-up', destination: 'me' },
  { id: 'me-settings', name: 'Me: settings', path: '/me/settings', destination: 'me' },
  { id: 'me-account', name: 'Me: account', path: '/me/account', destination: 'me' },
  { id: 'me-about', name: 'Me: about', path: '/me/about', destination: 'me' },
  { id: 'auth-callback', name: 'Auth callback', path: '/auth/callback', public: true },
  { id: 'reset-password', name: 'Reset password', path: '/reset-password', public: true },
  { id: 'privacy', name: 'Privacy', path: '/privacy', public: true },
  { id: 'terms', name: 'Terms', path: '/terms', public: true },
];

/**
 * Kept under its old name because the audits and older tests import it, but it
 * now means "the five destinations", not "the thirteen screens".
 */
export const SCREENS = DESTINATIONS.map((item) => ({
  ...item,
  drawerLabel: item.label,
  primary: true,
}));

export const PRIMARY_SCREENS = SCREENS;

export const SCREEN_IDS = DESTINATION_IDS;

export const findScreen = (id) => SCREENS.find((screen) => screen.id === id) || null;

export const findRoute = (path) => ROUTES.find((route) => route.path === path) || null;
