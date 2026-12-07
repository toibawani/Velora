import { fireEvent, render, screen, within } from '@testing-library/react';
import UniverseHome from './UniverseHome';
import { ThemeProvider } from '../context/ThemeContext';
import { saveLastLesson, saveLessonProgress } from '../utils/resumePath';

/** The props every render in this file needs, as fresh mocks each time. */
const baseProps = () => ({
  user: { name: 'Ada' },
  setScreen: jest.fn(),
  setSelectedSubject: jest.fn(),
  setLearnView: jest.fn(),
  onOpenLesson: jest.fn(),
  onOpenDeepRead: jest.fn(),
  onLogout: jest.fn(),
  showToast: jest.fn(),
});

const renderUniverse = (overrides = {}) => {
  const props = { ...baseProps(), ...overrides };

  render(
    <ThemeProvider>
      <UniverseHome {...props} />
    </ThemeProvider>
  );
  return props;
};

/*
 * "Pick up where you left off" read the same whether a lesson had been opened
 * once or read halfway through, because the card had no position to show.
 */
describe('the resume card', () => {
  beforeEach(() => localStorage.clear());

  test('says how much of the lesson is left', () => {
    saveLastLesson('physics', 'black-holes', 'Black Holes');
    saveLessonProgress('physics', 'black-holes', 62);
    renderUniverse();

    // eslint-disable-next-line testing-library/no-node-access
    // eslint-disable-next-line testing-library/no-node-access
    // eslint-disable-next-line testing-library/no-node-access
    const card = screen.getByText('Pick up where you left off').closest('article');
    expect(within(card).getByText('62% read')).toBeInTheDocument();
    expect(within(card).getByRole('progressbar')).toHaveAttribute('aria-valuenow', '62');
  });

  test('a lesson with no recorded position shows no bar rather than an empty one', () => {
    saveLastLesson('physics', 'black-holes', 'Black Holes');
    renderUniverse();

    // eslint-disable-next-line testing-library/no-node-access
    // eslint-disable-next-line testing-library/no-node-access
    // eslint-disable-next-line testing-library/no-node-access
    const card = screen.getByText('Pick up where you left off').closest('article');
    expect(within(card).queryByRole('progressbar')).toBeNull();
    // And there is still a way back in.
    expect(within(card).getByRole('button', { name: /resume/i })).toBeInTheDocument();
  });

  test('resuming opens the lesson the card names', () => {
    saveLastLesson('philosophy', 'platos-cave', "Plato's Cave");
    const view = renderUniverse();

    fireEvent.click(screen.getByRole('button', { name: /resume/i }));

    expect(view.onOpenLesson).toHaveBeenCalledWith('philosophy', 'platos-cave');
  });
});

describe('editorial knowledge atlas', () => {
  test('shows the six major fields and hierarchical topic preview', () => {
    renderUniverse();

    ['Science', 'Philosophy', 'History', 'Political Science', 'Geography', 'Literature'].forEach((field) => {
      expect(screen.getByRole('button', { name: new RegExp(`^${field},`) })).toBeInTheDocument();
    });
    expect(screen.getByText('Field → discipline → subfield → topic')).toBeInTheDocument();
    // The atlas opens on the flagship topic now (Black Holes), not on whatever
    // topic happens to sit first in the curriculum file. This used to assert
    // 'Motion' because the default was Science's first entry.
    expect(screen.getByRole('heading', { name: 'Black Holes' })).toBeInTheDocument();
  });

  test('searches across fields and reveals the selected hierarchy', () => {
    renderUniverse();
    fireEvent.change(screen.getByLabelText('Search the knowledge atlas'), { target: { value: 'Monsoons' } });

    const monsoonResult = screen.getByRole('button', { name: /Monsoons.*Geography/i });
    fireEvent.click(monsoonResult);

    expect(screen.getByRole('heading', { name: 'Geography' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Monsoons' })).toBeInTheDocument();
  });

  /**
   * These two replaced tests asserted the broken behaviour, so they are the
   * regression risk this fix has to answer for. The old suite was satisfied by a
   * toast and a discarded topic; both were symptoms of the bug, not evidence of
   * the design.
   */
  test('a topic with a lesson behind it opens that exact lesson', () => {
    const { onOpenLesson, setSelectedSubject, showToast } = renderUniverse();

    // Philosophy is reached because Stoicism is one of its written lessons.
    // Reach it the way a reader would: pick the field, then tap the topic line.
    // Nothing expands any more - every topic in the field is already on screen -
    // so the discipline and subfield clicks the old layout required are gone.
    fireEvent.click(screen.getByRole('button', { name: /^Philosophy,/ }));
    fireEvent.click(screen.getByRole('button', { name: /^Stoicism$/ }));

    fireEvent.click(screen.getByRole('button', { name: /Read the lesson/i }));

    expect(onOpenLesson).toHaveBeenCalledWith('philosophy', 'stoicism');
    expect(setSelectedSubject).toHaveBeenCalledWith('philosophy');
    // The point of the fix: no more "coming next" for a topic that has content.
    expect(showToast).not.toHaveBeenCalled();
  });

  test('an unwritten topic says so instead of navigating nowhere', () => {
    const { onOpenLesson, onOpenDeepRead, showToast } = renderUniverse();

    // 'Quantum Tunneling' sits under Quantum Physics, which the Atlas lists and
    // which has no lesson written yet. This used to navigate to the physics
    // topic index and silently drop the topic. The case has had to move four
    // times as content landed: Entropy, Electric Charge, Mirrors, Nuclear
    // Physics, so it tracks the content rather than staying put.
    fireEvent.change(screen.getByLabelText('Search the knowledge atlas'), { target: { value: 'Quantum Tunneling' } });
    fireEvent.click(screen.getByRole('button', { name: /Quantum Tunneling.*Science/i }));

    expect(screen.getByRole('heading', { name: 'Quantum Tunneling' })).toBeInTheDocument();
    // Every unwritten topic now carries the status in its accessible name, so
    // the call to action has to be found by exact label rather than by a loose
    // /Not written yet/ match that would hit 180 topic lines as well.
    fireEvent.click(screen.getByRole('button', { name: 'Not written yet', exact: true }));

    expect(onOpenLesson).not.toHaveBeenCalled();
    expect(onOpenDeepRead).not.toHaveBeenCalled();
    expect(showToast).toHaveBeenCalledWith(expect.stringContaining('not written yet'), 'info');
  });

  test('black holes resolves to the deep read rather than a single lesson', () => {
    const { onOpenDeepRead, onOpenLesson } = renderUniverse();

    fireEvent.click(screen.getByRole('button', { name: /^Philosophy,/ }));
    // Reach a deep-read topic through search, which searches the whole atlas.
    fireEvent.change(screen.getByLabelText('Search the knowledge atlas'), {
      target: { value: 'Black Holes' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Black Holes.*Science/i }));
    fireEvent.click(screen.getByRole('button', { name: /Open the deep read/i }));

    // The second argument is the level anchor. Black holes does not name one, so
    // it is undefined - the read opens at the top. A philosophy topic does name
    // one, which is asserted in atlasResolution.test.ts and in the real-browser
    // audit, because the point of the anchor is that it is actually used.
    expect(onOpenDeepRead).toHaveBeenCalledWith('black-holes', undefined);
    expect(onOpenLesson).not.toHaveBeenCalled();
  });

  test('a philosophy topic opens the deep read on the level that carries it', () => {
    const { onOpenDeepRead, onOpenLesson } = renderUniverse();

    fireEvent.click(screen.getByRole('button', { name: /^Philosophy,/ }));
    fireEvent.change(screen.getByLabelText('Search the knowledge atlas'), {
      target: { value: 'Free Will' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Free Will.*Philosophy/i }));
    fireEvent.click(screen.getByRole('button', { name: /Open the deep read/i }));

    // Tapping "Free Will" has to land on the free will level, not the top of the
    // subject. Anyone who comes back for one part should not have to walk to it.
    expect(onOpenDeepRead).toHaveBeenCalledWith('philosophy-core', 'are-we-free');
    expect(onOpenLesson).not.toHaveBeenCalled();
  });

  test('states how much of the active field is actually written', () => {
    renderUniverse();

    // The old layout had no way to show this, which is how 7 written topics
    // came to look like 573. The count is split across a <strong>, so match on
    // the element's own text rather than a regex over one text node. The 89 is
    // the resolver's count of science topics that open real content; the other
    // 99 science entries are listed and marked unwritten.
    const coverage = screen.getByText((_, element) =>
      element?.className === 'uh-coverage' &&
      /Science:\s*89\s*of 188 topics written/.test(element.textContent || '')
    );
    expect(coverage).toBeInTheDocument();
  });
});

/**
 * The index's job is density and honesty. These tests assert both, because
 * neither is visible in a snapshot and both are the reason the pill grid went.
 */
describe('atlas index', () => {
  test('every topic in the field is on screen without expanding anything', () => {
    renderUniverse();

    // Science is the largest field at 188 topics. The old layout showed 7 of
    // them until a reader expanded Classical Mechanics, and then still only
    // that one discipline's. Here all 188 are in the DOM at once, as buttons
    // inside the index rather than as nodes matched by a class name.
    const entries = within(screen.getByTestId('atlas-index')).getAllByRole('button');
    expect(entries).toHaveLength(188);

    // And nothing on screen is a disclosure control any more. This is the
    // density guarantee: no topic is behind a click.
    expect(screen.queryByRole('button', { expanded: true })).not.toBeInTheDocument();
  });

  test('marks each topic as written or not written', () => {
    renderUniverse();

    // The key above the index uses the same marker markup, so the status is
    // read from the entries' own accessible names, scoped to the index, rather
    // than from a class that the key shares with them.
    const index = within(screen.getByTestId('atlas-index'));
    const entries = index.getAllByRole('button');
    expect(entries).toHaveLength(188);

    // Science resolves 89 topics to real content: thirty-seven physics entry
    // points, thirty-two Chemistry lessons, eight Biology lessons, one space
    // science entry point, eleven computer-science deep reads. The other 99
    // are listed and honestly marked unwritten. If the content grows, raise
    // these in the same commit as the content.
    const unwritten = index.getAllByRole('button', { name: /, not written yet$/ });
    expect(unwritten).toHaveLength(99);
    expect(entries.length - unwritten.length).toBe(89);
  });

  test('says "not written yet" in the accessible name, not just in colour', () => {
    renderUniverse();

    // Status by marker colour alone would be invisible to a screen reader and
    // to anyone who cannot separate the accent from the tertiary ink. Quantum
    // Tunneling is on Science, which is the field open on arrival, and it is
    // still unwritten now that the Modern Physics lessons have been written.
    expect(screen.getByRole('button', { name: 'Quantum Tunneling, not written yet' })).toBeInTheDocument();

    // A written topic carries no such suffix, so the two states are
    // distinguishable by name alone. Black Holes sits under Astrophysics and
    // resolves to the deep read, so it is written despite looking like a topic
    // that would not be.
    expect(screen.getByRole('button', { name: 'Black Holes' })).toBeInTheDocument();
  });

  test('offers the field coverage as written-of-total on each tab', () => {
    renderUniverse();

    // The reader can compare fields at a glance: Literature is 0 of 92, Science
    // is 89 of 188 - thirty-seven physics entry points, thirty-two Chemistry
    // lessons, eight Biology lessons, the space-science entry point, eleven
    // computer-science deep reads, and the Quantum Computing topic that both
    // physics and computer science share. Nothing in the old layout made that
    // comparison possible.
    expect(screen.getByRole('button', { name: /^Science, .*89 of 188 topics written$/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Literature, .*0 of 92 topics written$/ })).toBeInTheDocument();
  });
});

describe('theme control in the header', () => {
  afterEach(() => {
    localStorage.removeItem('velora_theme_preference');
    document.documentElement.removeAttribute('data-theme');
    document.body.removeAttribute('data-theme');
  });

  test('defaults to Dark and keeps the document dark when Dark is pressed', () => {
    renderUniverse();

    // 'Dark' is deliberately an exact match. The atlas now renders every physics
    // topic at once, which puts "Dark Matter" on screen, and a loose /Dark/
    // regex matches both the theme control and the topic line. That collision is
    // real for assistive tech too, so the theme control carries a fuller name.
    const auto = screen.getByRole('button', { name: /^Theme: Auto/ });
    const dark = screen.getByRole('button', { name: /^Theme: Dark/ });
    // Dark is the default for a first visit; Auto is a choice a reader can make.
    expect(auto).toHaveAttribute('aria-pressed', 'false');
    expect(dark).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(dark);

    expect(dark).toHaveAttribute('aria-pressed', 'true');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('velora_theme_preference')).toBe('dark');
  });

  /*
   * The general form of the collision above, kept as its own test because the
   * two words only collide on this screen and the screen is the only place they
   * meet: the theme control lives in the header and the topic lives in the index
   * a few hundred pixels below it, which is far enough apart to look obvious and
   * close enough that anyone navigating by name hits both.
   */
  test('no header control is named exactly like a topic in the index', () => {
    renderUniverse();

    const index = within(screen.getByTestId('atlas-index'));
    const controlNames = screen
      .getAllByTestId('theme-toggle-segment')
      .map((control) => control.textContent.trim());

    // "Dark Matter" is in the index, so a control named "Dark" is ambiguous.
    // The check is on the entry's accessible name, which is the handle a reader
    // navigating by name would actually use.
    expect(index.getByRole('button', { name: /^Dark Matter/ })).toBeInTheDocument();
    controlNames.forEach((name) => {
      expect(index.queryByRole('button', { name: new RegExp(`^${name}(,|$)`) })).not.toBeInTheDocument();
    });
  });

  test('the theme control is reachable only under its own group name', () => {
    renderUniverse();

    // Prefixing with the group is the fix: renaming either side would mean
    // either touching content data or shortening a label every reader sees.
    expect(screen.queryByRole('button', { name: 'Dark', exact: true })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Theme: Dark' })).toBeInTheDocument();
    // And the topic is still reachable by its own name. It is unwritten, so the name
    // carries the status suffix the index promises - and note that the bare topic
    // name is still a prefix of it, which is exactly why the theme control has to
    // disambiguate rather than relying on position.
    expect(screen.getByRole('button', { name: /^Dark Matter/ })).toBeInTheDocument();
  });
});
