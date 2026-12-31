import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import AppShell from './components/AppShell';
import ProtectedRoute from './components/ProtectedRoute';
import Skeleton from './components/Skeleton';
import { AuthProvider } from './auth/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { BASENAME } from './utils/basePath';
import { KEY_PREFIX } from './utils/storage';
import { isFeatureEnabled } from './config/features';

const Landing = lazy(() => import('./pages/Landing'));
const LogIn = lazy(() => import('./pages/auth/LogIn'));
const SignUp = lazy(() => import('./pages/auth/SignUp'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('./pages/auth/ResetPassword'));
const VerifyEmail = lazy(() => import('./pages/auth/VerifyEmail'));
const AuthCallback = lazy(() => import('./pages/auth/AuthCallback'));

const Home = lazy(() => import('./pages/Home'));
const LearnIndex = lazy(() => import('./pages/LearnIndex'));
const CoursesPage = lazy(() => import('./pages/CoursesPage'));
const CourseOverviewPage = lazy(() => import('./pages/CourseOverviewPage'));
const CourseLessonPage = lazy(() => import('./pages/CourseLessonPage'));
const LearnField = lazy(() => import('./pages/LearnField'));
const LearnDiscipline = lazy(() => import('./pages/LearnDiscipline'));
const LessonPage = lazy(() => import('./pages/LessonPage'));
const DeepReadPage = lazy(() => import('./pages/DeepReadPage'));
const Dialogues = lazy(() => import('./pages/Dialogues'));
const MindsPage = lazy(() => import('./pages/Minds'));
const LanguagesPage = lazy(() => import('./pages/Languages'));
const LanguageHome = lazy(() => import('./pages/LanguageHome'));
const LanguageLesson = lazy(() => import('./pages/LanguageLesson'));
const LanguageWarmup = lazy(() => import('./pages/LanguageWarmup'));
const LanguageWords = lazy(() => import('./pages/LanguageWords'));
const LanguageRevision = lazy(() => import('./pages/LanguageRevision'));
const LanguageDictionary = lazy(() => import('./pages/LanguageDictionary'));
const LanguagePartner = lazy(() => import('./pages/LanguagePartner'));
const LanguageAlphabet = lazy(() => import('./pages/LanguageAlphabet'));
const LanguageStudio = lazy(() => import('./pages/LanguageStudio'));
const DictionaryList = lazy(() => import('./pages/DictionaryList'));
const DictionaryEntry = lazy(() => import('./pages/DictionaryEntry'));
const Practice = lazy(() => import('./pages/Practice'));
const GamePage = lazy(() => import('./pages/GamePage'));
const Me = lazy(() => import('./pages/Me'));
const Progress = lazy(() => import('./pages/Progress'));
const Notes = lazy(() => import('./pages/Notes'));
const NextUp = lazy(() => import('./pages/NextUp'));
const Shelf = lazy(() => import('./pages/Shelf'));
const Settings = lazy(() => import('./pages/Settings'));
const Account = lazy(() => import('./pages/Account'));
const About = lazy(() => import('./pages/About'));
const TermsPage = lazy(() => import('./pages/Legal').then((module) => ({ default: module.TermsPage })));
const PrivacyPage = lazy(() => import('./pages/Legal').then((module) => ({ default: module.PrivacyPage })));
const RoadmapPage = lazy(() => import('./pages/Legal').then((module) => ({ default: module.RoadmapPage })));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * One error boundary per feature. Navigating to another page remounts the
 * boundary, so a broken module never blocks the rest of the app.
 */
function FeatureBoundary({ children }) {
  const location = useLocation();
  return <ErrorBoundary key={location.pathname}>{children}</ErrorBoundary>;
}

/** Wrap a page element in its own boundary. */
const guarded = (element) => <FeatureBoundary>{element}</FeatureBoundary>;

/** The lesson URL moved so the player can sit outside the shell. */
function OldLessonRedirect() {
  const { langId, lessonId } = useParams();
  return <Navigate to={`/languages/${langId}/lessons/${lessonId}`} replace />;
}

const Loading = () => (
  <div className="ui-page">
    <Skeleton lines={4} label="Loading the page" />
  </div>
);

/**
 * Routes.
 *
 * Public: the landing page, the six account screens (sign in, create account,
 * check your email, forgot, reset, and the link callback) and the two legal
 * documents. Everything else — Learn, Dictionary, Minds, Practice, Me — is
 * behind ProtectedRoute, which sends a signed-out visitor to /login and returns
 * them to the page they asked for. The URL is the state, so Back, refresh and a
 * shared lesson all behave.
 *
 * /login and /signup redirect a signed-in reader into the app; that check lives
 * in the pages themselves, where the session is known.
 */
/**
 * Development-only reset. Clears every key VELORA owns in both storages and
 * reports what it removed, so "why am I seeing the old thing" has an answer in
 * one click. Terser drops this in a production build because the only use sits
 * behind `process.env.NODE_ENV === 'development'`.
 */
function DevResetPage() {
  const [cleared, setCleared] = React.useState([]);
  React.useEffect(() => {
    const removed = [];
    [window.localStorage, window.sessionStorage].forEach((store) => {
      if (!store) return;
      for (let index = store.length - 1; index >= 0; index -= 1) {
        const key = store.key(index);
        if (key && key.startsWith(KEY_PREFIX)) {
          store.removeItem(key);
          removed.push(key);
        }
      }
    });
    setCleared(removed.sort());
  }, []);
  return (
    <div className="ui-page" style={{ maxWidth: 720 }}>
      <h1>Local data reset</h1>
      <p>Cleared {cleared.length} key{cleared.length === 1 ? '' : 's'} from localStorage and sessionStorage.</p>
      {cleared.length > 0 ? (
        <ul>
          {cleared.map((key) => (
            <li key={key}><code>{key}</code></li>
          ))}
        </ul>
      ) : (
        <p>Nothing was stored under a VELORA key.</p>
      )}
      <p><a href="/home">Go Home</a></p>
    </div>
  );
}

/**
 * Starts the progress watcher once, for the life of the app.
 *
 * sync.js had the whole local-first push path — dedupe, retry, the signed-in
 * state — and nothing mounted it, so `recordProgressEvent` always saw
 * signedIn: false and a finished lesson never reached progress_events. The
 * journey test found it by exporting the account and finding the table empty.
 *
 * The import is dynamic on purpose: sync.js reads the whole curriculum to
 * resolve a lesson title to a slug, and a static import moved that data into the
 * main chunk and took it from 599 KB to 1010 KB past the perf budget.
 */
function SyncWatcher() {
  React.useEffect(() => {
    let stop;
    import('./backend/sync')
      .then((module) => {
        stop = module.initSync();
      })
      .catch(() => {});
    return () => {
      if (typeof stop === 'function') stop();
    };
  }, []);
  return null;
}

export default function App() {
  const languagesEnabled = isFeatureEnabled('languages');
  return (
    <ErrorBoundary>
      {/* The provider was missing from the tree, so the Appearance control in
          Settings had nothing to talk to and the OS theme was the only one the
          app could show. */}
      <ThemeProvider>
        <AuthProvider>
          <SyncWatcher />
          <BrowserRouter basename={BASENAME}>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={guarded(<Landing />)} />
              <Route path="/login" element={guarded(<LogIn />)} />
              <Route path="/signup" element={guarded(<SignUp />)} />
              <Route path="/forgot-password" element={guarded(<ForgotPassword />)} />
              <Route path="/reset-password" element={guarded(<ResetPassword />)} />
              <Route path="/verify-email" element={guarded(<VerifyEmail />)} />
              <Route path="/auth/callback" element={guarded(<AuthCallback />)} />
              {process.env.NODE_ENV === 'development' && (
                <Route path="/dev/reset" element={<DevResetPage />} />
              )}
              <Route path="/privacy" element={guarded(<PrivacyPage />)} />
              <Route path="/terms" element={guarded(<TermsPage />)} />

              <Route
                element={
                  <ProtectedRoute>
                    <AppShell />
                  </ProtectedRoute>
                }
              >
                {/* Each feature has its own boundary: a crash in one cannot
                    blank the shell or any other feature. */}
                <Route path="/home" element={guarded(<Home />)} />

                <Route path="/learn" element={guarded(<LearnIndex />)} />
                <Route path="/courses" element={guarded(<CoursesPage />)} />
                <Route path="/courses/:courseId" element={guarded(<CourseOverviewPage />)} />
                <Route path="/courses/:courseId/:moduleId/:lessonId" element={guarded(<CourseLessonPage />)} />
                <Route path="/learn/dialogues" element={guarded(<Dialogues />)} />
                <Route path="/learn/dialogues/:figureId" element={guarded(<Dialogues />)} />
                <Route path="/minds" element={guarded(<MindsPage />)} />
                <Route path="/minds/:slug" element={guarded(<MindsPage />)} />

                {languagesEnabled && <Route path="/languages" element={guarded(<LanguagesPage />)} />}
                {languagesEnabled && <Route path="/languages/:langId" element={guarded(<LanguageHome />)} />}
                {languagesEnabled && <Route path="/languages/:langId/lesson/:lessonId" element={guarded(<OldLessonRedirect />)} />}
                {languagesEnabled && <Route path="/languages/:langId/words" element={guarded(<LanguageWords />)} />}
                {languagesEnabled && <Route path="/languages/:langId/revision" element={guarded(<LanguageRevision />)} />}
                {languagesEnabled && <Route path="/languages/:langId/dictionary" element={guarded(<LanguageDictionary />)} />}
                {languagesEnabled && <Route path="/languages/:langId/partner" element={guarded(<LanguagePartner />)} />}
                {languagesEnabled && <Route path="/languages/:langId/alphabet" element={guarded(<LanguageAlphabet />)} />}
                <Route path="/learn/:fieldId" element={guarded(<LearnField />)} />
                <Route path="/learn/:fieldId/:disciplineId" element={guarded(<LearnDiscipline />)} />
                <Route path="/learn/:fieldId/:disciplineId/:topicSlug" element={guarded(<LessonPage />)} />
                <Route path="/deep/:readId" element={guarded(<DeepReadPage />)} />

                <Route path="/dictionary" element={guarded(<DictionaryList />)} />
                <Route path="/dictionary/:termId" element={guarded(<DictionaryEntry />)} />

                <Route path="/practice" element={guarded(<Practice />)} />
                <Route path="/practice/games/:gameId" element={guarded(<GamePage />)} />

                <Route path="/me" element={guarded(<Me />)} />
                <Route path="/me/progress" element={guarded(<Progress />)} />
                <Route path="/me/notes" element={guarded(<Notes />)} />
                <Route path="/me/next-up" element={guarded(<NextUp />)} />
                <Route path="/me/shelf" element={guarded(<Shelf />)} />
                <Route path="/me/settings" element={guarded(<Settings />)} />
                <Route path="/me/account" element={guarded(<Account />)} />
                <Route path="/me/about" element={guarded(<About />)} />
                <Route path="/me/about/roadmap" element={guarded(<RoadmapPage />)} />
              </Route>

              {/* Focus mode: no shell, no bottom nav. A lesson is the whole
                  screen, and closing it is a button, not a navigation hunt. */}
              {languagesEnabled && (
                <Route
                  path="/languages/:langId/lessons/:lessonId"
                  element={
                    <ProtectedRoute>
                      <FeatureBoundary>
                        <LanguageLesson />
                      </FeatureBoundary>
                    </ProtectedRoute>
                  }
                />
              )}
              {languagesEnabled && (
                <Route
                  path="/languages/:langId/warm-up"
                  element={
                    <ProtectedRoute>
                      <FeatureBoundary>
                        <LanguageWarmup />
                      </FeatureBoundary>
                    </ProtectedRoute>
                  }
                />
              )}
              {languagesEnabled && (
                <Route
                  path="/languages/:langId/studio"
                  element={
                    <ProtectedRoute>
                      <FeatureBoundary>
                        <LanguageStudio />
                      </FeatureBoundary>
                    </ProtectedRoute>
                  }
                />
              )}

              <Route path="*" element={guarded(<NotFound />)} />
            </Routes>
          </Suspense>
          {process.env.NODE_ENV === 'development' && (process.env.REACT_APP_BUILD_SHA || process.env.REACT_APP_BUILD_BRANCH) && (
            <footer className="velora-dev-stamp" style={{ position: 'fixed', bottom: 4, right: 8, fontSize: 11, color: 'var(--text-tertiary)', opacity: 0.7, pointerEvents: 'none' }}>
              dev build {process.env.REACT_APP_BUILD_SHA} on {process.env.REACT_APP_BUILD_BRANCH}
            </footer>
          )}
          </BrowserRouter>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
