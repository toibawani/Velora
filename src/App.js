import React, { useState, Suspense, lazy, useEffect, useRef } from 'react';
import './App.css';
import LoadingCard from './components/LoadingCard';
import CommandPalette from './components/CommandPalette';
import KeyboardHelp from './components/KeyboardHelp';
import useKeyboardShortcuts from './hooks/useKeyboardShortcuts';

// Core Landing / Auth Screens (loaded directly for instant initial render)
import SplashScreen from './screens/Splash';
import LocalProfileScreen from './screens/LocalProfile';
import { getProfile, clearProfile } from './utils/localProfile';
import BottomNav from './components/BottomNav';
import MobileNav from './components/MobileNav';
import OnboardingTour from './components/OnboardingTour';
import ErrorBoundary from './components/ErrorBoundary';
import Toast from './components/Toast';
import { KEYS, readValue } from './utils/storage';
import { trackPageView, recordReturnVisit } from './utils/siteAnalytics';
import { currentShareDestination } from './utils/shareLinks';
import { initSync } from './backend/sync';

// Lazy-loaded heavy module bundles for ultra-fast initial paint & code-splitting
const UniverseHome = lazy(() => import('./screens/UniverseHome'));
const LandingPage = lazy(() => import('./screens/LandingPage'));
const LearnScreen = lazy(() => import('./screens/Learn'));
const CommunityScreen = lazy(() => import('./screens/Community'));
const AnalyticsScreen = lazy(() => import('./screens/Analytics'));
const DictionaryScreen = lazy(() => import('./screens/Dictionary'));
const GameHubScreen = lazy(() => import('./screens/Games'));
const JourneyScreen = lazy(() => import('./screens/Journey'));
const RoadmapScreen = lazy(() => import('./screens/Roadmap'));
const SettingsScreen = lazy(() => import('./screens/Settings'));
const NextUpScreen = lazy(() => import('./screens/NextUp'));
const ConversationBotsScreen = lazy(() => import('./screens/ConversationBots'));
const MindsApp = lazy(() => import('./screens/MindsApp'));
const PrivacyScreen = lazy(() => import('./screens/Privacy'));
const TermsScreen = lazy(() => import('./screens/Terms'));

/**
 * Minimalist, elegant loading indicator for lazy-loaded screen bundles
 */
function ScreenLoader() {
  return (
    <main className="screen-loader" aria-label="Preparing your learning space" aria-busy="true">
      <div className="screen-loader-heading"><span className="screen-loader-line screen-loader-title" /><span className="screen-loader-line screen-loader-short" /></div>
      <LoadingCard count={3} label="Preparing your learning space" />
    </main>
  );
}

/** What each route is called when focus moves to it. */
const ROUTE_LABELS = {
  universe: 'Your atlas',
  learn: 'Learn',
  community: 'Question desk',
  analytics: 'Your progress',
  dictionary: 'Curious Dictionary',
  games: 'Flow games',
  journey: 'Your journey',
  roadmap: 'Roadmap',
  settings: 'Settings',
  tasks: 'Next up',
  dialogues: 'Intellectual Dialogues',
  minds: 'Minds',
  privacy: 'Privacy',
  terms: 'Terms of Service',
  landing: 'VELORA',
  profile: 'Set up this device',
};

/**
 * The deep reads that exist, and where each one opens.
 *
 * This used to be a single hard-coded id inside openDeepRead, which meant the
 * second subject required editing navigation code. Now adding a subject is one
 * line here plus its data files, which is the property the philosophy work was
 * meant to demonstrate.
 */
const DEEP_READ_ROUTES = {
  'black-holes': { subject: 'physics', view: 'black-hole-mastery' },
  'philosophy-core': { subject: 'philosophy', view: 'philosophy-core' },
  'history-core': { subject: 'history', view: 'history-core' },
  'cs-core': { subject: 'computer science', view: 'cs-core' },
};

/**
 * Minds keeps its own URL space (/minds, /minds/<slug>) inside the screen
 * router. These helpers read it so a shared or refreshed link opens the right
 * Mind, and so leaving Minds can put the address bar back.
 */
const MINDS_PATH = /\/minds(?:\/([a-z0-9-]+))?\/?$/;
const mindsSlugFromPath = () => {
  if (typeof window === 'undefined') return null;
  const match = window.location.pathname.match(MINDS_PATH);
  return match ? match[1] || '' : null;
};
const stripMindsPath = () => {
  const base = window.location.pathname.replace(/\/minds(?:\/[a-z0-9-]+)?\/?$/, '');
  return base || '/';
};

function App() {
  // The identity here is a name stored in this browser, read once at startup.
  // Before this, the user object lived only in useState and vanished on
  // refresh, which is why "Log out" used to end a session that never began.
  const [user, setUser] = useState(() => getProfile());
  // A returning visitor has already read the welcome screen and already given
  // a name, so asking again on every reload made the app look like it had
  // forgotten them. The splash is the first-run screen, not a gate.
  const [screen, setScreen] = useState(() => (getProfile() ? 'universe' : 'splash'));

  // Register already did this for its steps: move focus to the new step's heading
  // so a keyboard or screen-reader user lands on the content rather than being
  // left on a nav button three screens back. Route changes had none of that, so
  // after tapping "Community" the focus ring was still on the bottom bar and
  // Tab walked the nav again from the top.
  const mainRef = useRef(null);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (screen === 'splash' || screen === 'login' || screen === 'register' || screen === 'profile') return;
    const main = mainRef.current;
    if (!main) return;
    // tabIndex -1 so the container can take focus without becoming a tab stop.
    main.focus({ preventScroll: true });
  }, [screen]);

  // Watch for a signed-in session and reconcile progress when one appears.
  // With no backend configured this is a no-op that returns a no-op cleanup, so
  // the default build has no network path at all.
  useEffect(() => {
    const stop = initSync();
    return stop;
  }, []);

  // Record a page view whenever the route changes. Splash, landing and profile
  // are gates, not content, so they are not counted as views.
  useEffect(() => {
    if (screen === 'splash' || screen === 'landing' || screen === 'profile') return;
    trackPageView(`/${screen}`, ROUTE_LABELS[screen] || 'VELORA');
  }, [screen]);

  // Record this device's visit once on load, before any profile exists. It is
  // the baseline for the 7-day return measure: no identity is ever sent.
  useEffect(() => {
    recordReturnVisit();
  }, []);

  // A shared link opens its target once a profile exists on this device. A
  // brand-new visitor still passes through setup first, which the link cannot
  // bypass; for them the hash simply waits until they are inside the app.
  useEffect(() => {
    if (!user) return;
    applyShareDestination();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [learnView, setLearnView] = useState('overview');
  const [toast, setToast] = useState(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [keyboardHelpOpen, setKeyboardHelpOpen] = useState(false);
  const [topicRequest, setTopicRequest] = useState(null);
  // Which game a lesson points at, handed to the games hub so a reader can jump
  // straight to the related game (for example Relativity Lab from black holes).
  const [gameRequest, setGameRequest] = useState(null);
  // Which dictionary entry was asked for, if any.
  const [termRequest, setTermRequest] = useState(null);
  // Which level a deep read should open on, when the topic that was tapped names
  // one. Null means "open at the top", which is what a generic entry point wants.
  const [deepReadLevel, setDeepReadLevel] = useState(null);
  const [dialogueFigure, setDialogueFigure] = useState('einstein');
  // Which Mind a /minds/<slug> link asked for, if any.
  const [mindSlug, setMindSlug] = useState(() => mindsSlugFromPath() || '');

  // A shared or refreshed /minds link opens Minds once a profile exists.
  useEffect(() => {
    if (!user) return;
    const slug = mindsSlugFromPath();
    if (slug != null) {
      setMindSlug(slug);
      setScreen('minds');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // Leaving Minds puts the address bar back so a refresh does not reopen it.
  useEffect(() => {
    if (screen !== 'minds' && mindsSlugFromPath() != null && window.history?.replaceState) {
      window.history.replaceState(null, '', stripMindsPath());
    }
  }, [screen]);

  const openDialogue = (figureId = 'einstein') => {
    setDialogueFigure(figureId);
    setScreen('dialogues');
  };

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
  };

  // A request to open one dictionary entry. The Dictionary keeps its own state,
  // so a shared link or another screen has to hand the id over rather than
  // expect the screen to find it. `#/term/event-horizon` used to open the
  // dictionary and drop the id on the floor.
  const openTerm = (termId) => {
    if (!termId) return;
    setTermRequest(termId);
    setScreen('dictionary');
  };

  const clearTermRequest = () => setTermRequest(null);

  // A lesson request handed to Learn by another screen. Until now the only way
  // into a lesson was to navigate to Learn and find the topic by hand, which is
  // why buttons that promised a specific lesson could only promise the screen.
  const openLesson = (subject, topicId) => {
    setSelectedSubject(subject);
    setTopicRequest({ subject, topicId });
    setLearnView('overview');
    setScreen('learn');
  };

  // Deep multi-level material is not a LessonReader lesson, so it cannot travel
  // through the lesson request. It gets its own channel into Learn's view state.
  // The id is validated against the registry above, so a typo opens nothing
  // rather than an empty screen.
  const openDeepRead = (readId, levelId = null) => {
    const route = DEEP_READ_ROUTES[readId];
    if (!route) {
      showToast?.('That deep read does not exist yet.', 'info');
      return;
    }
    setSelectedSubject(route.subject);
    setDeepReadLevel(levelId);
    setLearnView(route.view);
    setScreen('learn');
  };

  // A game request handed to the games hub by a lesson. Lets a lesson point at
  // its related game instead of only at the games screen in general.
  const openGame = (gameId, tab = 'classic') => {
    setGameRequest({ gameId, tab });
    setScreen('games');
  };

  const clearGameRequest = () => setGameRequest(null);

  // Open whatever a shared link points at, if anything. A link cannot bypass
  // first-run setup (the app is account-free and on-device), but once a profile
  // exists on this device the shared lesson or term opens straight away. The
  // hash is cleared after reading so a refresh does not re-navigate.
  const applyShareDestination = () => {
    const dest = currentShareDestination();
    if (!dest) return false;
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } else if (typeof window.location !== 'undefined') {
      window.location.hash = '';
    }
    if (dest.kind === 'lesson') {
      openLesson(dest.subject, dest.topicId);
      return true;
    }
    if (dest.kind === 'term') {
      openTerm(dest.termId);
      return true;
    }
    return false;
  };

  useKeyboardShortcuts({
    'cmd+k': () => setCommandPaletteOpen(true),
    'cmd+/': () => setKeyboardHelpOpen((open) => !open),
    escape: () => { setCommandPaletteOpen(false); setKeyboardHelpOpen(false); }
  });

  const handleStart = (profile) => {
    setUser(profile);
    setScreen('universe');
    let alreadyOnboarded = false;
    try {
      alreadyOnboarded = Boolean(readValue(KEYS.ONBOARDING_DONE, false));
    } catch {
      alreadyOnboarded = false;
    }
    if (!alreadyOnboarded) setShowOnboarding(true);
  };

  // Removes the stored name from this device. It is not a sign out: the name is
  // not the account, and an account has its own control in Settings. The label
  // on the button says so.
  const handleForgetProfile = () => {
    clearProfile();
    setUser(null);
    setScreen('splash');
  };

  return (
    <ErrorBoundary>
      <div className="app">
        {screen === 'splash' ? null : (
          <MobileNav currentScreen={screen} setScreen={setScreen} onForgetProfile={handleForgetProfile} />
        )}
        <div
          ref={mainRef}
          tabIndex={-1}
          // Named so the route change announces something useful. Without it a
          // screen reader says only "group" when focus arrives here.
          aria-label={ROUTE_LABELS[screen] || 'VELORA'}
        >
        <Suspense fallback={<ScreenLoader />}>
        {screen === 'splash' && <SplashScreen setScreen={setScreen} />}

        {screen === 'landing' && <LandingPage setScreen={setScreen} />}

        {screen === 'profile' && (
          <LocalProfileScreen setScreen={setScreen} onStart={handleStart} showToast={showToast} />
        )}

        {screen === 'universe' && user && (
          <UniverseHome
            user={user}
            setScreen={setScreen}
            setSelectedSubject={setSelectedSubject}
            setLearnView={setLearnView}
            onOpenLesson={openLesson}
            onOpenDeepRead={openDeepRead}
            onOpenDialogue={openDialogue}
            onForgetProfile={handleForgetProfile}
            showToast={showToast}
          />
        )}

        {screen === 'learn' && user && (
          <LearnScreen
            setScreen={setScreen}
            selectedSubject={selectedSubject}
            setSelectedSubject={setSelectedSubject}
            initialView={learnView}
            setInitialView={setLearnView}
            deepReadLevel={deepReadLevel}
            pendingTopic={topicRequest}
            onLessonOpened={() => setTopicRequest(null)}
            onOpenGame={openGame}
            onOpenDialogue={openDialogue}
            showToast={showToast}
          />
        )}

        {screen === 'community' && user && (
          <CommunityScreen setScreen={setScreen} onOpenLesson={openLesson} />
        )}

        {screen === 'analytics' && user && (
          <AnalyticsScreen setScreen={setScreen} user={user} />
        )}

        {screen === 'dictionary' && user && (
          <DictionaryScreen
            setScreen={setScreen}
            initialTerm={termRequest}
            onTermOpened={clearTermRequest}
          />
        )}

        {screen === 'games' && user && (
          <GameHubScreen
            setScreen={setScreen}
            initialGame={gameRequest?.gameId}
            initialTab={gameRequest?.tab}
            onGameOpened={clearGameRequest}
          />
        )}

        {screen === 'journey' && user && (
          <JourneyScreen setScreen={setScreen} />
        )}

        {screen === 'roadmap' && user && (
          <RoadmapScreen setScreen={setScreen} />
        )}

        {screen === 'settings' && user && (
          <SettingsScreen
            user={user}
            setScreen={setScreen}
            onForgetProfile={handleForgetProfile}
          />
        )}

        {screen === 'tasks' && user && (
          <NextUpScreen setScreen={setScreen} onOpenLesson={openLesson} />
        )}

        {screen === 'dialogues' && user && (
          <ConversationBotsScreen
            setScreen={setScreen}
            initialFigureId={dialogueFigure}
            showToast={showToast}
          />
        )}

        {screen === 'minds' && user && (
          <MindsApp
            initialSlug={mindSlug}
            onExit={() => setScreen('universe')}
          />
        )}

        {screen === 'privacy' && (
          <PrivacyScreen setScreen={setScreen} />
        )}

        {screen === 'terms' && (
          <TermsScreen setScreen={setScreen} />
        )}

        {user && screen !== 'splash' && screen !== 'profile' && screen !== 'landing' && (
          <BottomNav currentScreen={screen} setScreen={setScreen} />
        )}

        {/* Smart Onboarding Tour for new users */}
        {showOnboarding && user && (
          <OnboardingTour
            onComplete={() => setShowOnboarding(false)}
            setSelectedSubject={setSelectedSubject}
          />
        )}

        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
        <CommandPalette isOpen={commandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} onNavigate={(nextScreen) => {
          if (nextScreen === 'learn' && !selectedSubject) setSelectedSubject('physics');
          setScreen(nextScreen);
        }} />
        <KeyboardHelp isOpen={keyboardHelpOpen} onClose={() => setKeyboardHelpOpen(false)} />
      </Suspense>
        </div>
      </div>
    </ErrorBoundary>
  );
}

export default App;