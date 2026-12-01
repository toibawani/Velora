import { fireEvent, render, screen, within } from '@testing-library/react';
import UniverseHome from './UniverseHome';
import { ThemeProvider } from '../context/ThemeContext';
import { DOOR_FACTS } from '../data/catalog';
import { saveLastLesson } from '../utils/resumePath';
import { getDailyRabbitHole, readNotebook } from '../utils/dailyRabbitHole';

/**
 * Home is a first screen: one sentence, one filled button, five doors.
 *
 * These tests are the contract for that promise. They also pin what the rewrite
 * removed, because "a stranger must know what to click" is easy to lose again
 * the next time someone adds a card.
 */
const baseProps = () => ({
  user: { name: 'Ada' },
  setScreen: jest.fn(),
  setSelectedSubject: jest.fn(),
  setLearnView: jest.fn(),
  onOpenLesson: jest.fn(),
  onOpenDeepRead: jest.fn(),
  onForgetProfile: jest.fn(),
  showToast: jest.fn(),
});

const renderUniverse = (overrides = {}) => {
  const props = { ...baseProps(), ...overrides };
  const utils = render(
    <ThemeProvider>
      <UniverseHome {...props} />
    </ThemeProvider>
  );
  return { ...props, ...utils };
};

describe('the first screen', () => {
  beforeEach(() => localStorage.clear());

  test('says what Velora is, in one sentence', () => {
    renderUniverse();

    expect(
      screen.getByRole('heading', { level: 1, name: /velora is a knowledge atlas/i })
    ).toBeInTheDocument();
  });

  test('offers exactly one filled button', () => {
    renderUniverse();

    const filled = screen.getAllByTestId('home-primary');
    expect(filled).toHaveLength(1);
    expect(filled[0]).toHaveTextContent(/answer today’s question/i);
  });

  test('lists the five doors, each with a line measured from the data', () => {
    renderUniverse();
    const nav = screen.getByRole('navigation', { name: /the five doors/i });
    const doors = within(nav).getAllByRole('button');

    expect(doors).toHaveLength(5);
    ['Learn', 'Minds', 'Dictionary', 'Play', 'Simulate'].forEach((name, index) => {
      expect(within(doors[index]).getByText(name)).toBeInTheDocument();
    });

    expect(within(doors[0]).getByText(/^\d+ written topics in 6 fields$/)).toBeInTheDocument();
    expect(
      within(doors[1]).getByText(new RegExp(`${DOOR_FACTS.minds.thinkers} thinkers, five sourced positions each`))
    ).toBeInTheDocument();
    expect(
      within(doors[2]).getByText(new RegExp(`${DOOR_FACTS.dictionary.terms} terms, each with a plain-language example`))
    ).toBeInTheDocument();
    expect(
      within(doors[3]).getByText(new RegExp(`${DOOR_FACTS.play.games} short games built from what you have read`))
    ).toBeInTheDocument();
    expect(
      within(doors[4]).getByText(new RegExp(`${DOOR_FACTS.simulate.simulations} simulations with their equations on screen`))
    ).toBeInTheDocument();
  });

  test('a door opens the screen it names', () => {
    const { setScreen } = renderUniverse();

    fireEvent.click(screen.getByRole('button', { name: /^Minds/ }));

    expect(setScreen).toHaveBeenCalledWith('dialogues');
  });

  test('none of the old dashboard is left on it', () => {
    renderUniverse();

    ['Your goals', 'This week', 'Every field is a way in.', 'What to learn next', 'Search the knowledge atlas'].forEach(
      (gone) => expect(screen.queryByText(gone)).toBeNull()
    );
    expect(screen.queryByRole('progressbar')).toBeNull();
    expect(screen.queryByRole('searchbox')).toBeNull();
  });

  test('a written lesson is what the filled button continues', () => {
    saveLastLesson('physics', 'black-holes', 'Black Holes');
    const { onOpenLesson, setSelectedSubject } = renderUniverse();

    fireEvent.click(screen.getByRole('button', { name: /continue: black holes/i }));

    expect(onOpenLesson).toHaveBeenCalledWith('physics', 'black-holes');
    expect(setSelectedSubject).toHaveBeenCalledWith('physics');
  });

  test('the header still carries the theme control', () => {
    renderUniverse();

    expect(screen.getByRole('button', { name: /^Theme: Auto/ })).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('today’s question', () => {
  beforeEach(() => localStorage.clear());

  test('opens from the filled button when this device has no history', () => {
    renderUniverse();
    const daily = getDailyRabbitHole();

    fireEvent.click(screen.getByRole('button', { name: /answer today’s question/i }));

    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('heading', { name: daily.prompt })).toBeInTheDocument();
  });

  test('saves an answer in the reader’s words and says how many are kept', () => {
    renderUniverse();

    fireEvent.click(screen.getByRole('button', { name: /answer today’s question/i }));
    fireEvent.change(screen.getByLabelText('Explain it back, in your own words'), {
      target: { value: 'It is the last line you can still turn back from.' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Save to notebook' }));

    expect(readNotebook()).toHaveLength(1);
    expect(readNotebook()[0].text).toBe('It is the last line you can still turn back from.');
    expect(screen.getByRole('status')).toHaveTextContent('1 answer in this browser.');
  });

  test('cannot save a blank answer', () => {
    renderUniverse();

    fireEvent.click(screen.getByRole('button', { name: /answer today’s question/i }));

    expect(screen.getByRole('button', { name: 'Save to notebook' })).toBeDisabled();
  });

  test('a lesson history keeps the question one text link away', () => {
    saveLastLesson('physics', 'black-holes', 'Black Holes');
    renderUniverse();

    fireEvent.click(screen.getByRole('button', { name: /or answer today’s question/i }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });
});
