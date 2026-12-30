import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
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
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<LogIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/verify-email" element={<VerifyEmail />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              {process.env.NODE_ENV === 'development' && (
                <Route path="/dev/reset" element={<DevResetPage />} />
              )}
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />

              <Route
                element={
                  <ProtectedRoute>
                    <AppShell />
                  </ProtectedRoute>
                }
              >
                <Route path="/home" element={<Home />} />

                <Route path="/learn" element={<LearnIndex />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/courses/:courseId" element={<CourseOverviewPage />} />
                <Route path="/courses/:courseId/:moduleId/:lessonId" element={<CourseLessonPage />} />
                <Route path="/learn/dialogues" element={<Dialogues />} />
                <Route path="/learn/dialogues/:figureId" element={<Dialogues />} />
                <Route path="/minds" element={<MindsPage />} />
                <Route path="/minds/:slug" element={<MindsPage />} />

                {languagesEnabled && <Route path="/languages" element={<LanguagesPage />} />}
                {languagesEnabled && <Route path="/languages/:langId" element={<LanguageHome />} />}
                {languagesEnabled && <Route path="/languages/:langId/lesson/:lessonId" element={<OldLessonRedirect />} />}
                {languagesEnabled && <Route path="/languages/:langId/words" element={<LanguageWords />} />}
                {languagesEnabled && <Route path="/languages/:langId/revision" element={<LanguageRevision />} />}
                {languagesEnabled && <Route path="/languages/:langId/dictionary" element={<LanguageDictionary />} />}
                {languagesEnabled && <Route path="/languages/:langId/partner" element={<LanguagePartner />} />}
                {languagesEnabled && <Route path="/languages/:langId/alphabet" element={<LanguageAlphabet />} />}
                <Route path="/learn/:fieldId" element={<LearnField />} />
                <Route path="/learn/:fieldId/:disciplineId" element={<LearnDiscipline />} />
                <Route path="/learn/:fieldId/:disciplineId/:topicSlug" element={<LessonPage />} />
                <Route path="/deep/:readId" element={<DeepReadPage />} />

                <Route path="/dictionary" element={<DictionaryList />} />
                <Route path="/dictionary/:termId" element={<DictionaryEntry />} />

                <Route path="/practice" element={<Practice />} />
                <Route path="/practice/games/:gameId" element={<GamePage />} />

                <Route path="/me" element={<Me />} />
                <Route path="/me/progress" element={<Progress />} />
                <Route path="/me/notes" element={<Notes />} />
                <Route path="/me/next-up" element={<NextUp />} />
                <Route path="/me/shelf" element={<Shelf />} />
                <Route path="/me/settings" element={<Settings />} />
                <Route path="/me/account" element={<Account />} />
                <Route path="/me/about" element={<About />} />
                <Route path="/me/about/roadmap" element={<RoadmapPage />} />
              </Route>

              {/* Focus mode: no shell, no bottom nav. A lesson is the whole
                  screen, and closing it is a button, not a navigation hunt. */}
              {languagesEnabled && (
                <Route
                  path="/languages/:langId/lessons/:lessonId"
                  element={
                    <ProtectedRoute>
                      <LanguageLesson />
                    </ProtectedRoute>
                  }
                />
              )}
              {languagesEnabled && (
                <Route
                  path="/languages/:langId/warm-up"
                  element={
                    <ProtectedRoute>
                      <LanguageWarmup />
                    </ProtectedRoute>
                  }
                />
              )}
              {languagesEnabled && (
                <Route
                  path="/languages/:langId/studio"
                  element={
                    <ProtectedRoute>
                      <LanguageStudio />
                    </ProtectedRoute>
                  }
                />
              )}

              <Route path="*" element={<NotFound />} />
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
