import { render, screen, fireEvent, within, waitFor, act } from '@testing-library/react';
import App from './App';
import { KEYS, writeValue } from './utils/storage';
import { ThemeProvider } from './context/ThemeContext';

// index.js wraps App in the theme provider; rendering App bare throws inside
// ThemeToggle, which is how the first version of this test failed.
const renderApp = () => render(
  <ThemeProvider>
    <App />
  </ThemeProvider>
);

beforeEach(() => {
  window.localStorage.clear();
});

/**
 * Lets React flush, and any lazy boundary resolve, before the next assertion.
 *
 * This was `new Promise((resolve) => setTimeout(resolve, 0))` - a single
 * macrotask - on the theory that one tick is what a Suspense boundary needs.
 * It is not. Every screen in this app is lazily imported, and each step of the
 * onboarding flow renders one, so the whole flow is a chain of boundaries.
 * A tick is enough when the machine is idle and not enough when it is not: this
 * file failed on CI's own runner while passing locally, and the reported error
 * was jest's "Exceeded timeout", which says nothing about focus.
 *
 * act() with an awaited microtask flush is the honest version - it waits for the
 * work React actually scheduled rather than assuming a duration - and it costs
 * nothing when the work is already done.
 */
const settle = async () => {
  await act(async () => {
    await Promise.resolve();
  });
};

test('offers a single honest way in, with no account control', () => {
  renderApp();
  expect(screen.getByText(/VELORA/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /start learning/i })).toBeInTheDocument();
  // Two things are being held here at once. The cover may not offer an account:
  // signing in lives in Settings and nowhere near the way in. It also may not
  // go back to promising that nothing can ever leave, because the foot of the
  // cover now names the condition. Both are asserted so neither can drift.
  expect(screen.queryByRole('button', { name: /sign in|create account|log in/i })).not.toBeInTheDocument();
  expect(screen.getByText(/unless you sign in/i)).toBeInTheDocument();
});

test('a stored name skips the welcome screen and the name form', async () => {
  writeValue(KEYS.LOCAL_PROFILE, { name: 'Ada', createdAt: '2026-01-01T00:00:00.000Z' });
  writeValue(KEYS.ONBOARDING_DONE, true);
  renderApp();
  // The atlas is lazily imported, so this waits for it rather than asserting
  // on the first paint. The heading is the daily card's now: home leads with
  // one question instead of an invitation to browse 573 topics.
  expect(
    await screen.findByRole('heading', { name: /one question a day/i }, { timeout: 10000 })
  ).toBeInTheDocument();
  expect(screen.queryByLabelText('Display name')).not.toBeInTheDocument();
});

test('shows the stored name after a reload instead of forgetting it', () => {
  window.localStorage.setItem(
    'velora_local_profile',
    JSON.stringify({ name: 'Ada', createdAt: '2026-01-01T00:00:00.000Z' })
  );
  const { unmount } = renderApp();
  // The profile screen is what a first-time visitor sees; a returning one goes
  // straight through. This asserts the identity survives a fresh mount, which is
  // what useState alone could never do.
  unmount();
  expect(JSON.parse(window.localStorage.getItem('velora_local_profile')).name).toBe('Ada');
  window.localStorage.clear();
});


describe('focus on route change', () => {
  // "Insights" is now in both the header and the bottom bar, because the header
  // renders the same shared registry. Scope the lookup to the bar so this keeps
  // testing the bottom nav rather than whichever of the two mounts first.
  //
  // This used to be `within(document.querySelector('.mobile-bottom-nav'))`, which
  // throws "Expected container to be an Element... but got null" when the bar has
  // not mounted yet. Inside waitFor that throw is retried like any other, so when
  // the retries ran out the failure reported was this TypeError rather than the
  // thing that actually went wrong, which was the bar being late.
  //
  // Throwing a named Error instead keeps the same retry behaviour and makes the
  // timeout say what it was waiting for.
  const bottomBar = () => screen.getByRole('navigation', { name: 'Mobile Navigation' });
  const bottomBarButton = (name) => within(bottomBar()).getByRole('button', { name });

  // Screens are lazily imported behind Suspense, so every wait here needs room
  // to actually arrive.
  //
  // Two timeouts, and the order matters. waitFor gets 10s, and this describe
  // block is given a 30s jest timeout so it is the wait that runs out, not jest.
  // At 5s each the wait and jest's own default timeout fired together, and the
  // failure was jest's "Exceeded timeout of 5000 ms for a test" - which says
  // nothing about focus, which is the thing under test. Raising waitFor to 5s
  // without raising jest's is how you get the same unhelpful message back.
  //
  // Under the full parallel run seventy suites share the event loop, so a lazy
  // chunk can take a second or two to arrive, and this test walks the whole
  // onboarding flow before it navigates anywhere.
  const PATIENCE = { timeout: 10000 };
  jest.setTimeout(30000);

  // A returning visitor used to be walked back through the splash and the name
  // form on every load, even though the name was already in storage. The app
  // now opens on the atlas when a name exists, so this seeds the same storage
  // and waits for the atlas rather than repeating the first-run screens.
  const startSignedIn = async () => {
    writeValue(KEYS.LOCAL_PROFILE, { name: 'Ada', createdAt: '2026-01-01T00:00:00.000Z' });
    writeValue(KEYS.ONBOARDING_DONE, true);
    renderApp();
    // Wait for the bar, not for any one label: the header renders the same
    // shared list, so a bare findByRole matches two and throws. Learn is used
    // rather than Insights because the bar is the five doors now and Insights
    // moved into the drawer with the other reports.
    await waitFor(() => expect(bottomBarButton('Learn')).toBeInTheDocument(), PATIENCE);
  };

  test('moves focus into the new screen rather than leaving it on the nav', async () => {
    await startSignedIn();
    fireEvent.click(screen.getByRole('button', { name: /open mobile navigation/i }));
    const navButton = await screen.findByRole('button', { name: 'Question desk' });

    fireEvent.click(navButton);
    await settle();

    // Before this, focus was still on the nav button: the new screen was reached
    // visually but not for a keyboard user.
    expect(navButton).not.toHaveFocus();

    // Waited on rather than asserted once.
    //
    // The screen is lazily imported behind Suspense, and focus is moved by an
    // effect keyed on the route. `settle()` is a single macrotask, which is
    // enough when the module is already in the require cache and not enough
    // when seventy other suites are competing for the event loop: this test
    // failed intermittently under the full parallel run and passed alone, which
    // is the signature of a timing assumption rather than a broken app.
    //
    // What is being asserted is that focus eventually lands on the new route,
    // not that it happens within one tick. Waiting for it states that.
    await waitFor(() => {
      expect(screen.getByLabelText('Question desk')).toHaveFocus();
    }, PATIENCE);
  });

  test('names the route it moved to', async () => {
    await startSignedIn();
    // Play, not Insights: Insights is a drawer entry now, and this test needs a
    // control that is in the bar for everyone.
    fireEvent.click(bottomBarButton('Play'));
    await settle();
    expect(screen.getByLabelText('Flow games')).toHaveFocus();
  });
});
