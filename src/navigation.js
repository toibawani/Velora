/**
 * VELORA navigation registry: every top-level screen, in one list, with the
 * places it can be reached from.
 *
 * There used to be four separate item lists - the bottom bar, the mobile
 * drawer, the header on the atlas, and the command palette - written out
 * independently. They drifted: the Curious Dictionary was in the header and the
 * drawer but not the bottom bar, the Journey was in none of them, and the
 * question desk was still labelled "Community" after the invented forum behind
 * that name was deleted. Four lists means four chances to forget a feature, and
 * the feature that gets forgotten is the one nobody clicks, so nobody notices
 * it is gone.
 *
 * One list, four renderings. Adding a screen means adding an entry here.
 *
 * `primary: true` puts a screen in the bottom bar as well as the drawer. There
 * are exactly five of them, and they are the five things the app is: Learn,
 * Minds, the Dictionary, Play and Simulate. Every other screen - the atlas
 * itself, Dossiers, Journey, Insights, Next up, Roadmap, Settings, the question
 * desk, Privacy and Terms - lives in the drawer, which is one tap from
 * anywhere. The atlas is not a tab because it is the root: it is where the app
 * opens, and the drawer's Home entry returns to it.
 *
 * Three used to be primary as well - Atlas, Insights and Journey - which made
 * six tabs, the most the 375px viewport holds. Six was not six different
 * things: Journey and Insights were both reports on what you had already read,
 * and Atlas was the page you started on. A bar that spends half its width on
 * where you have been leaves none for what you can do next.
 */
import {
  Compass,
  BookOpen,
  BookText,
  Gamepad2,
  BarChart3,
  Users,
  Clock,
  Map,
  Settings as SettingsIcon,
  ListTodo,
  MessageSquareQuote,
  EyeOff,
  FileText,
  Library,
  Microscope,
  Network,
  Atom,
} from 'lucide-react';

export const SCREENS = [
  {
    id: 'universe',
    label: 'Atlas',
    drawerLabel: 'Home',
    description: 'Your learning home, and the knowledge atlas',
    icon: Compass,
    primary: false,
  },
  {
    id: 'atlas',
    label: 'The atlas',
    drawerLabel: 'The atlas',
    description: 'Every field, its disciplines, and all 572 topics, written or not yet',
    icon: Network,
    primary: false,
  },
  {
    id: 'domain',
    label: 'Physics',
    drawerLabel: 'Physics',
    description: 'A subject page: what the field is, where to start, what is still argued',
    icon: Atom,
    primary: false,
  },
  {
    id: 'learn',
    label: 'Learn',
    drawerLabel: 'Learn',
    description: 'Choose a subject and follow your curiosity',
    icon: BookOpen,
    primary: true,
  },
  {
    id: 'dossiers',
    label: 'Dossiers',
    drawerLabel: 'Dossiers',
    description: 'Long-form, sourced essays on unusual results in science and mathematics',
    icon: Library,
    primary: false,
  },
  {
    id: 'lab',
    label: 'Simulate',
    drawerLabel: 'Simulate',
    description: 'Four numerical experiments with live parameters, equations and stated limits',
    icon: Microscope,
    primary: true,
  },
  {
    id: 'dictionary',
    label: 'Dictionary',
    drawerLabel: 'Curious Dictionary',
    description: 'Terms you looked up, with what they actually mean',
    icon: BookText,
    primary: true,
  },
  {
    id: 'games',
    label: 'Play',
    drawerLabel: 'Play',
    description: 'Short question-first games over what you have read',
    icon: Gamepad2,
    primary: true,
  },
  {
    id: 'analytics',
    label: 'Insights',
    drawerLabel: 'Analytics',
    description: 'Time actually spent, and what it went on',
    icon: BarChart3,
    primary: false,
  },
  {
    id: 'journey',
    label: 'Journey',
    drawerLabel: 'Journey',
    description: 'A timeline of the study sessions on this device',
    icon: Clock,
    primary: false,
  },
  {
    id: 'tasks',
    label: 'Next up',
    drawerLabel: 'Next up',
    description: 'Things you noticed while reading and want to come back to',
    icon: ListTodo,
    primary: false,
  },
  {
    id: 'roadmap',
    label: 'Roadmap',
    drawerLabel: 'Roadmap',
    description: 'What is built, what is half-built, what is not started',
    icon: Map,
    primary: false,
  },
  {
    id: 'settings',
    label: 'Settings',
    drawerLabel: 'Settings',
    description: 'Theme, and the answers you gave during setup',
    icon: SettingsIcon,
    primary: false,
  },
  {
    id: 'community',
    label: 'Questions',
    drawerLabel: 'Question desk',
    description: 'Questions you wrote down, and notes against them',
    icon: Users,
    primary: false,
  },
  {
    id: 'dialogues',
    label: 'Minds',
    drawerLabel: 'Velora Minds',
    description: 'Researched intellectual profiles, with conversations composed from documented positions',
    icon: MessageSquareQuote,
    primary: true,
  },
  {
    id: 'privacy',
    label: 'Privacy',
    drawerLabel: 'Privacy',
    description: 'What leaves this browser, and what never does',
    icon: EyeOff,
    primary: false,
  },
  {
    id: 'terms',
    label: 'Terms',
    drawerLabel: 'Terms of Service',
    description: 'The short terms that match what the app actually does',
    icon: FileText,
    primary: false,
  },
];

/**
 * The five doors, in the order they sit in the bar.
 *
 * The order is written out rather than inherited from the registry above,
 * because the registry is ordered for the drawer (Home first, legal last) and
 * the bar is ordered for use: what you can do, then the reference shelf. A test
 * asserts the flagged screens are exactly these five, so the two cannot drift.
 */
export const BAR_SCREEN_IDS = ['learn', 'dialogues', 'dictionary', 'games', 'lab'];

export const PRIMARY_SCREENS = BAR_SCREEN_IDS.map((id) => SCREENS.find((screen) => screen.id === id)).filter(
  (screen) => Boolean(screen)
);

export const SCREEN_IDS = SCREENS.map((screen) => screen.id);

export const findScreen = (id) => SCREENS.find((screen) => screen.id === id) || null;
