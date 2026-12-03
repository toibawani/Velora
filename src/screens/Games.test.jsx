import React from 'react';
import { render, screen, fireEvent, within, cleanup } from '@testing-library/react';
import GameHub, { CLASSIC_GAMES } from './Games';
import { QUIZ_QUESTIONS } from '../games/QuantumQuiz';
import { DUEL_PAIRS } from '../games/DefinitionDuel';
import { PUZZLES } from '../games/WordPuzzle';
import { SCRABBLE_LEVELS } from '../games/ConceptScrabble';
import { CHAINS } from '../games/KnowledgeChain';
import { recordGameResult } from '../utils/gameResults';

describe('the games room chrome', () => {
  test('names the two rooms once each, with one current room', () => {
    render(<GameHub setScreen={() => {}} />);

    const nav = screen.getByRole('navigation', { name: /games rooms/i });
    const rooms = within(nav).getAllByRole('button');
    expect(rooms.map((room) => room.textContent.trim())).toEqual([
      'Brain games',
      'Concept puzzles',
    ]);
    expect(rooms.filter((room) => room.getAttribute('aria-current') === 'page')).toHaveLength(1);
  });

  /*
   * Play and Simulate were two doors into a laboratory.
   *
   * The hub carried a third room, "Physics simulations", which opened the same
   * kind of page the Simulate tab opens. Two tabs leading to a laboratory made
   * the bar ambiguous and left the simulations with two homes. This asserts the
   * room is gone, so it cannot come back as a quiet convenience.
   */
  test('the games room offers no way into the simulations', () => {
    render(<GameHub setScreen={() => {}} />);

    const nav = screen.getByRole('navigation', { name: /games rooms/i });
    expect(within(nav).queryByRole('button', { name: /simulat/i })).toBeNull();
    // And nothing else in the room names them either.
    expect(screen.queryByText(/physics simulations/i)).toBeNull();
  });

  // `color="--text-secondary"` is a token name, not a colour, so every card
  // icon rendered with an invalid stroke and nothing was drawn.
  test('every card icon inherits ink instead of a token name in an attribute', () => {
    render(<GameHub setScreen={() => {}} />);

    const icons = screen.getAllByTestId('game-icon');
    expect(icons.length).toBe(5);
    icons.forEach((icon) => expect(icon).not.toHaveAttribute('color'));
  });

  test('the count sentence lives in the statement, not the sticky bar', () => {
    render(<GameHub setScreen={() => {}} />);

    expect(screen.getByRole('banner')).not.toHaveTextContent(/holding/i);
    expect(screen.getByText(/questions, chains, terms and puzzles/i)).toBeInTheDocument();
  });

  test('the brain room does not add a second way out of the same screen', () => {
    render(<GameHub setScreen={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /brain games/i }));

    expect(screen.queryByRole('button', { name: /^← back$/i })).not.toBeInTheDocument();
    expect(screen.getByText(/three ways to test an idea/i)).toBeInTheDocument();
  });
});

describe('Game hub listings', () => {
  test('every game is described in plain words, without inflated names', () => {
    render(<GameHub setScreen={() => {}} />);

    expect(screen.getByText('Concept Check')).toBeInTheDocument();
    expect(screen.getByText('Knowledge Chain')).toBeInTheDocument();
    expect(screen.getByText('Concept Scrabble')).toBeInTheDocument();

    // These names claimed more than the games delivered.
    expect(screen.queryByText(/Singularity Concept Scrabble/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Cosmic Collapse/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Quantum Concepts Quiz/)).not.toBeInTheDocument();
  });

  // Definition Duel is a 60 second round that was advertised as 8 minutes,
  // and Knowledge Chain has no clock at all but claimed 12.
  test('a duration is only shown for a game that actually has one', () => {
    render(<GameHub setScreen={() => {}} />);

    const durations = screen.getAllByText(/\d+\s*(seconds|mins|minutes)/i);
    durations.forEach((node) => {
      expect(node.textContent).toMatch(/60 seconds/i);
    });
  });

  test('the classic games are what you land on, not the games being drilled', () => {
    render(<GameHub setScreen={() => {}} />);
    expect(screen.getByText('Concept Check')).toBeInTheDocument();
  });

  test('no card advertises a colour outside the warm palette', () => {
    render(<GameHub setScreen={() => {}} />);

    const icons = screen.getAllByTestId('game-icon');
    expect(icons.length).toBeGreaterThan(0);
    // The icon carries its colour as an attribute, so the assertion is on the
    // attribute rather than on a node read out of the tree. An icon with no
    // colour attribute cannot advertise a cool one.
    icons.forEach((icon) => {
      expect(icon).not.toHaveAttribute(
        'color',
        expect.stringMatching(/#?(2563eb|30d5c8|34c759|ff9f0a)/i)
      );
    });
  });
});

/*
 * The insights panel.
 *
 * It used to read "18 Flow Sessions Completed", "4.9/5 Comprehension Rating",
 * "15 Concepts Mastered" and "92% Retention Score". All four were typed out by
 * hand, all four were the same for everyone including someone who had just
 * arrived, and nothing in this app measured any of them - while the hero two
 * elements above claimed "no artificial scoreboards".
 *
 * These tests are here so that panel cannot quietly go back to being flattering.
 */
describe('the insights panel only reports what the device recorded', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('says so when nothing has been recorded, rather than showing zeroes', () => {
    render(<GameHub setScreen={() => {}} />);

    expect(screen.getByText(/Nothing recorded yet/i)).toBeInTheDocument();
    // A row of zeroes still looks like a scoreboard. This is text instead.
    expect(screen.queryByText('Sessions logged')).not.toBeInTheDocument();
  });

  test('shows the real counts once a session has been recorded', () => {
    localStorage.setItem(
      'velora_learning_analytics',
      JSON.stringify({
        totalHoursStudied: 1.5,
        topicTimeDistribution: [
          { topic: 'Free Will', hours: 0.5, subject: 'philosophy' },
          { topic: 'Black Holes', hours: 1, subject: 'physics' },
        ],
        weeklyActivity: [{ day: '2026-01-01', hours: 1.5, sessions: 2 }],
      })
    );

    render(<GameHub setScreen={() => {}} />);

    // Two sessions across two topics, and the hours the device actually stored.
    // Each figure sits in a named group, so the label identifies its own number
    // without reading a sibling node.
    const stat = (label) => within(screen.getByRole('group', { name: label })).getByTestId('stat-value');
    expect(stat('Sessions logged')).toHaveTextContent('2');
    expect(stat('Concepts touched')).toHaveTextContent('2');
    expect(stat('Hours recorded')).toHaveTextContent('1.5');
    expect(screen.queryByText(/Nothing recorded yet/i)).not.toBeInTheDocument();
  });

  test('states that comprehension and retention are not measured', () => {
    render(<GameHub setScreen={() => {}} />);

    // These two numbers were the worst of the four, because no amount of
    // cleverness could make them real. They are not replaced with a subtler
    // invented figure; the panel says they are absent and why.
    expect(screen.getByText(/No comprehension rating and no retention score/i)).toBeInTheDocument();
    expect(screen.queryByText('4.9/5')).not.toBeInTheDocument();
    expect(screen.queryByText('92%')).not.toBeInTheDocument();
    expect(screen.queryByText('15')).not.toBeInTheDocument();
    expect(screen.queryByText('18')).not.toBeInTheDocument();
  });
});

/*
 * Six cards sat in one grid with a difficulty printed on each and no way to use
 * it, so finding the easy ones meant reading all six.
 */
describe('the difficulty filter', () => {
  beforeEach(() => localStorage.clear());

  test('the grid holds every game until a difficulty is chosen', () => {
    render(<GameHub setScreen={() => {}} />);
    expect(screen.getAllByTestId('game-card')).toHaveLength(5);
  });

  test('choosing a difficulty leaves only the games marked with it', () => {
    render(<GameHub setScreen={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: /^Easy/ }));

    const cards = screen.getAllByTestId('game-card');
    expect(cards.length).toBeGreaterThan(0);
    cards.forEach((card) => {
      expect(within(card).getByTestId('game-difficulty')).toHaveTextContent('Easy');
    });
    expect(cards.length).toBeLessThan(5);
  });

  test('every difficulty on a card is offered as a filter', () => {
    render(<GameHub setScreen={() => {}} />);
    // Read from the cards rather than from a list in the test, so a game given
    // a new difficulty cannot be unfilterable.
    const seen = new Set(screen.getAllByTestId('game-difficulty').map((n) => n.textContent));
    seen.forEach((level) => {
      expect(screen.getByRole('button', { name: new RegExp(`^${level}`) })).toBeInTheDocument();
    });
  });

  test('All puts the grid back', () => {
    render(<GameHub setScreen={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /^Easy/ }));
    fireEvent.click(screen.getByRole('button', { name: /^All/ }));
    expect(screen.getAllByTestId('game-card')).toHaveLength(5);
  });

  test('the filter says how many games each difficulty holds', () => {
    render(<GameHub setScreen={() => {}} />);
    const all = screen.getByRole('button', { name: /^All/ });
    expect(all).toHaveTextContent('5');
  });
});

/*
 * Every card said what kind of game it was and nothing about how much of it
 * there is, so "Concept Check" and a fourteen question deck looked the same as
 * a game with three questions in it.
 */
describe('how much there is to do, counted from the decks', () => {
  test('every classic game that has a deck says how big it is', () => {
    render(<GameHub setScreen={() => {}} />);

    ['Concept Check', 'Knowledge Chain', 'Concept Scrabble', 'Definition Duel', 'Concept Puzzle'].forEach(
      (name) => {
        const card = screen
          .getAllByTestId('game-card')
          .find((node) => within(node).queryByText(name));
        expect(within(card).getByTestId('game-length').textContent).toMatch(/^\d+ \w+$/);
      }
    );
  });

  test('the numbers are the decks, not a copy of them', () => {
    // Read from the same exports the games use, so growing a deck moves the
    // card with it rather than leaving the card advertising the old size.
    const byId = Object.fromEntries(CLASSIC_GAMES.map((game) => [game.id, game]));
    expect(byId.quiz.itemCount).toBe(QUIZ_QUESTIONS.length);
    expect(byId.duel.itemCount).toBe(DUEL_PAIRS.length);
    expect(byId.puzzle.itemCount).toBe(PUZZLES.length);
    expect(byId.scrabble.itemCount).toBe(SCRABBLE_LEVELS.length);
    expect(byId.chain.itemCount).toBe(CHAINS.length);
  });

  test('no card in the games room is a simulation', () => {
    // Relativity Lab was the sixth card and the only simulation in the grid. It
    // is behind the Simulate door now, and a card that opened it here would make
    // Play a second door to a laboratory again - which is what the room being
    // removed in the first place was meant to end.
    render(<GameHub setScreen={() => {}} />);
    expect(CLASSIC_GAMES.map((game) => game.id)).not.toContain('relativity');
    CLASSIC_GAMES.forEach((game) => expect(game.type).not.toBe('simulation'));
    expect(screen.queryByText(/relativity/i)).toBeNull();
  });
});

/*
 * A card said nothing about whether its game had ever been finished, so the
 * only way to find out was to open it and look. The score was also thrown away
 * with the round, which made playing again pointless.
 */
describe('what each game has actually produced', () => {
  const cardFor = (name) =>
    screen.getAllByTestId('game-card').find((node) => within(node).queryByText(name));

  beforeEach(() => localStorage.clear());

  test('a game that has never been finished shows no score at all', () => {
    render(<GameHub setScreen={() => {}} />);
    expect(screen.queryAllByTestId('game-best')).toHaveLength(0);
  });

  test('a finished round puts its best score on the card that owns it', () => {
    recordGameResult('puzzle', { score: 1200, max: 1600 });
    render(<GameHub setScreen={() => {}} />);

    const card = cardFor('Concept Puzzle');
    expect(within(card).getByTestId('game-best')).toHaveTextContent('Best 1200 of 1600');
    // And only there: a score that showed up on another card would be a score
    // attributed to a game that did not earn it.
    expect(within(cardFor('Concept Check')).queryByTestId('game-best')).toBeNull();
  });

  test('the best round is the highest, not the last', () => {
    recordGameResult('quiz', { score: 90, max: 140 });
    recordGameResult('quiz', { score: 40, max: 140 });
    render(<GameHub setScreen={() => {}} />);

    expect(within(cardFor('Concept Check')).getByTestId('game-best')).toHaveTextContent('Best 90 of 140');
  });

  test('the game finished most recently is offered again, with its best', () => {
    expect(screen.queryByTestId('games-resume')).toBeNull();

    recordGameResult('chain', { score: 150, max: 400 });
    render(<GameHub setScreen={() => {}} />);

    const strip = screen.getByTestId('games-resume');
    expect(strip).toHaveTextContent('Knowledge Chain');
    expect(strip).toHaveTextContent('best 150 of 400');
  });

  test('the offer says the round was today, not just which game it was', () => {
    // A date beside "last played" makes someone work out whether it was this
    // morning or a fortnight ago.
    recordGameResult('duel', { score: 30, max: 60 });
    render(<GameHub setScreen={() => {}} />);

    expect(screen.getByTestId('games-resume-when')).toHaveTextContent(/today/i);
  });

  test('the picker prefers the one game with nothing recorded yet', () => {
    // With four of five finished, the only card that can teach anything new is
    // the fifth, and it is the one a person choosing by name is least likely to
    // guess. The pool is that single game, so the pick is not luck.
    CLASSIC_GAMES.filter((game) => game.id !== 'chain').forEach((game) =>
      recordGameResult(game.id, { score: 1, max: 2 })
    );
    render(<GameHub setScreen={() => {}} />);

    expect(screen.getByTestId('games-pick-note')).toHaveTextContent(/not finished/i);
    fireEvent.click(screen.getByTestId('games-pick'));

    expect(screen.getByRole('heading', { name: 'Knowledge Chain' })).toBeInTheDocument();
  });

  test('with every game played, the picker still opens one of them', () => {
    CLASSIC_GAMES.forEach((game) => recordGameResult(game.id, { score: 1, max: 2 }));
    render(<GameHub setScreen={() => {}} />);

    expect(screen.getByTestId('games-pick-note')).toHaveTextContent(/games shown/i);
    fireEvent.click(screen.getByTestId('games-pick'));

    // The hub is replaced by a round, whichever game it drew.
    expect(screen.queryByTestId('games-pick')).toBeNull();
    // Every card left in the grid opens on a heading carrying its catalogue
    // name. The relativity lab was the exception - it opened on "One second
    // here, measured from far away" - and it is no longer a card, so the special
    // case that papered over it went with it.
    const names = CLASSIC_GAMES.map((game) => game.name);
    expect(screen.getByRole('heading', { name: new RegExp(names.join('|')) })).toBeInTheDocument();
  });

  test('a filter with nothing in it leaves nothing to pick', () => {
    CLASSIC_GAMES.forEach((game) => recordGameResult(game.id, { score: 1, max: 2 }));
    render(<GameHub setScreen={() => {}} />);
    fireEvent.click(within(screen.getByRole('group', { name: /by progress/i })).getByRole('button', { name: /^Not yet/ }));

    expect(screen.getByTestId('games-pick')).toBeDisabled();
  });

  test('the offer follows the newest round, not the first one recorded', () => {
    recordGameResult('quiz', { score: 90, max: 140 });
    recordGameResult('puzzle', { score: 20, max: 100 });
    render(<GameHub setScreen={() => {}} />);

    expect(screen.getByTestId('games-resume')).toHaveTextContent('Concept Puzzle');
  });

  test('the offer opens the game it names', () => {
    recordGameResult('duel', { score: 30, max: 60 });
    render(<GameHub setScreen={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: /play it again/i }));
    // Opening a game replaces the hub, so the strip goes with it.
    expect(screen.queryByTestId('games-resume')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Definition Duel' })).toBeInTheDocument();
  });

  test('a card says when the best was set, not only what it was', () => {
    recordGameResult('quiz', { score: 90, max: 140 });
    render(<GameHub setScreen={() => {}} />);

    expect(within(cardFor('Concept Check')).getByTestId('game-best')).toHaveTextContent(
      /best set \w{3} \d{1,2}/i,
    );
  });

  test('a new record is marked as one', () => {
    recordGameResult('quiz', { score: 40, max: 140 });
    recordGameResult('quiz', { score: 90, max: 140 });
    render(<GameHub setScreen={() => {}} />);

    expect(within(cardFor('Concept Check')).getByTestId('game-best-new')).toHaveTextContent(
      /new best/i,
    );
    // Only on the game that earned it.
    expect(within(cardFor('Concept Puzzle')).queryByTestId('game-best-new')).toBeNull();
  });

  test('a worse round leaves the badge off, because nothing was beaten', () => {
    recordGameResult('quiz', { score: 90, max: 140 });
    recordGameResult('quiz', { score: 40, max: 140 });
    render(<GameHub setScreen={() => {}} />);

    expect(within(cardFor('Concept Check')).queryByTestId('game-best-new')).toBeNull();
  });

  test('the offer to play again separates the best from the last round', () => {
    recordGameResult('quiz', { score: 90, max: 140 });
    recordGameResult('quiz', { score: 40, max: 140 });
    render(<GameHub setScreen={() => {}} />);

    const strip = screen.getByTestId('games-resume');
    expect(strip).toHaveTextContent('best 90 of 140');
    expect(strip).toHaveTextContent('last round 40');
  });

  test('the number of rounds played is shown, and counted in the singular', () => {
    recordGameResult('duel', { score: 30, max: 60 });
    render(<GameHub setScreen={() => {}} />);
    expect(within(cardFor('Definition Duel')).getByTestId('game-best')).toHaveTextContent('1 round');

    cleanup();
    recordGameResult('duel', { score: 10, max: 60 });
    render(<GameHub setScreen={() => {}} />);
    expect(within(cardFor('Definition Duel')).getByTestId('game-best')).toHaveTextContent('2 rounds');
  });
});

/*
 * The cards said which games had been finished and offered no way to use it, so
 * someone who had played four of six still read all six to find the other two.
 */
describe('filtering by what has been played', () => {
  const cards = () => screen.getAllByTestId('game-card');
  const filter = (label) =>
    fireEvent.click(within(screen.getByRole('group', { name: /by progress/i })).getByRole('button', { name: new RegExp(label) }));

  beforeEach(() => localStorage.clear());

  test('the grid starts with every game, played or not', () => {
    recordGameResult('quiz', { score: 10, max: 140 });
    render(<GameHub setScreen={() => {}} />);

    expect(cards()).toHaveLength(5);
    expect(within(screen.getByRole('group', { name: /by progress/i })).getByRole('button', { name: /^Any/ })).toHaveTextContent('5');
  });

  test('Not yet leaves only the games with no record', () => {
    recordGameResult('quiz', { score: 10, max: 140 });
    recordGameResult('puzzle', { score: 20, max: 100 });
    render(<GameHub setScreen={() => {}} />);

    filter('Not yet');

    expect(cards()).toHaveLength(3);
    expect(cards().every((card) => within(card).queryByTestId('game-best') === null)).toBe(true);
  });

  test('Finished leaves only the games that have one', () => {
    recordGameResult('quiz', { score: 10, max: 140 });
    recordGameResult('puzzle', { score: 20, max: 100 });
    render(<GameHub setScreen={() => {}} />);

    filter('Finished');

    expect(cards()).toHaveLength(2);
    expect(cards().every((card) => within(card).queryByTestId('game-best') !== null)).toBe(true);
  });

  test('the counts are the records, not a list kept here', () => {
    recordGameResult('quiz', { score: 10, max: 140 });
    render(<GameHub setScreen={() => {}} />);

    const group = screen.getByRole('group', { name: /by progress/i });
    expect(within(group).getByRole('button', { name: /^Finished/ })).toHaveTextContent('1');
    expect(within(group).getByRole('button', { name: /^Not yet/ })).toHaveTextContent('4');
  });

  test('the progress and difficulty filters apply together', () => {
    // Concept Check and Knowledge Chain are both Medium, and only one of them
    // has been played.
    recordGameResult('chain', { score: 40, max: 400 });
    render(<GameHub setScreen={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: /^Medium/ }));
    filter('Not yet');

    expect(cards().length).toBeGreaterThan(0);
    cards().forEach((card) => {
      expect(within(card).getByTestId('game-difficulty')).toHaveTextContent('Medium');
      expect(within(card).queryByTestId('game-best')).toBeNull();
    });
    expect(cards().length).toBeLessThan(2);
  });

  test('says so when a filter leaves nothing, rather than showing a blank grid', () => {
    CLASSIC_GAMES.forEach((game) => recordGameResult(game.id, { score: 1, max: 2 }));
    render(<GameHub setScreen={() => {}} />);

    filter('Not yet');

    expect(screen.getByText(/has been finished/i)).toBeInTheDocument();
    expect(screen.queryAllByTestId('game-card')).toHaveLength(0);
  });

  test('an empty grid offers one click back to the whole set', () => {
    // Two filters multiply: Medium and Not yet can leave nothing on the screen
    // with no hint about which of the two rows to undo.
    CLASSIC_GAMES.forEach((game) => recordGameResult(game.id, { score: 1, max: 2 }));
    render(<GameHub setScreen={() => {}} />);

    filter('Not yet');
    fireEvent.click(screen.getByTestId('games-reset-filters'));

    expect(cards()).toHaveLength(CLASSIC_GAMES.length);
    expect(within(screen.getByRole('group', { name: /by progress/i })).getByRole('button', { name: /^Any/ })).toHaveAttribute('aria-pressed', 'true');
  });
});

/*
 * Scores are the only thing the hub itself stores, and the only way to remove
 * them was to clear the whole browser.
 */
describe('forgetting the scores', () => {
  beforeEach(() => localStorage.clear());

  test('nothing is offered while no game has a score', () => {
    render(<GameHub setScreen={() => {}} />);
    expect(screen.queryByTestId('games-records')).toBeNull();
  });

  test('a score can be forgotten, and the cards stop claiming it', () => {
    recordGameResult('quiz', { score: 90, max: 140 });
    render(<GameHub setScreen={() => {}} />);

    fireEvent.click(screen.getByRole('button', { name: /forget game scores/i }));
    // First press only asks.
    expect(screen.getAllByTestId('game-best').length).toBe(1);

    fireEvent.click(screen.getByRole('button', { name: /forget every game score now/i }));

    expect(screen.queryAllByTestId('game-best')).toHaveLength(0);
    expect(screen.queryByTestId('games-records')).toBeNull();
    expect(screen.queryByTestId('games-resume')).toBeNull();
    expect(JSON.parse(localStorage.getItem('velora_game_results')).data).toEqual({});
  });
});

describe('Game hub keyboard access', () => {
  // Each card was a div with an onClick, which is not focusable and has no
  // role, so the whole grid could only be used with a mouse.
  test('every game card is a real button', () => {
    render(<GameHub setScreen={() => {}} />);
    const cards = screen.getAllByTestId('game-card');

    expect(cards).toHaveLength(5);
    ['Concept Check', 'Knowledge Chain', 'Concept Scrabble', 'Definition Duel', 'Concept Puzzle'].forEach(
      (name) => expect(screen.getByRole('heading', { name: new RegExp(name, 'i') })).toBeInTheDocument()
    );

    cards.forEach((card) => {
      expect(card.tagName).toBe('BUTTON');
      expect(card).toHaveAttribute('type', 'button');
    });
  });

  test('a card can be activated from the keyboard', () => {
    render(<GameHub setScreen={() => {}} />);
    const card = screen.getByRole('button', { name: /Concept Check/i });

    // A div with onClick is not focusable, so this was impossible.
    card.focus();
    expect(card).toHaveFocus();
  });

  test('arrow keys move between cards', () => {
    render(<GameHub setScreen={() => {}} />);
    const cards = screen.getAllByTestId('game-card');

    cards[0].focus();
    fireEvent.keyDown(cards[0], { key: 'ArrowRight' });
    expect(cards[1]).toHaveFocus();

    fireEvent.keyDown(cards[1], { key: 'ArrowLeft' });
    expect(cards[0]).toHaveFocus();
  });

  test('Home and End jump to the ends of the grid', () => {
    render(<GameHub setScreen={() => {}} />);
    const cards = screen.getAllByTestId('game-card');

    cards[2].focus();
    fireEvent.keyDown(cards[2], { key: 'End' });
    expect(cards[cards.length - 1]).toHaveFocus();

    fireEvent.keyDown(cards[cards.length - 1], { key: 'Home' });
    expect(cards[0]).toHaveFocus();
  });

  test('the arrows stop at the edges rather than wrapping silently', () => {
    render(<GameHub setScreen={() => {}} />);
    const cards = screen.getAllByTestId('game-card');

    cards[0].focus();
    fireEvent.keyDown(cards[0], { key: 'ArrowLeft' });
    expect(cards[0]).toHaveFocus();
  });

  test('a key that is not a navigation key is left alone', () => {
    render(<GameHub setScreen={() => {}} />);
    const cards = screen.getAllByTestId('game-card');
    cards[0].focus();

    const event = new KeyboardEvent('keydown', { key: 'a', bubbles: true, cancelable: true });
    fireEvent(cards[0], event);
    expect(event.defaultPrevented).toBe(false);
  });

  test('no card is a clickable div', () => {
    render(<GameHub setScreen={() => {}} />);
    screen.getAllByTestId('game-card').forEach((card) => expect(card.tagName).toBe('BUTTON'));
  });

  test('there is no nested button inside the card any more', () => {
    render(<GameHub setScreen={() => {}} />);
    screen.getAllByTestId('game-card').forEach((card) => {
      expect(within(card).queryAllByRole('button')).toHaveLength(0);
    });
  });
});

describe('opening a game from the keyboard', () => {
  test('a number key opens the game in that position', () => {
    render(<GameHub setScreen={() => {}} />);
    fireEvent.keyDown(window, { key: '1' });
    expect(screen.getByRole('heading', { name: 'Concept Check' })).toBeInTheDocument();
  });

  test('the number follows the filtered list, not the source order', () => {
    render(<GameHub setScreen={() => {}} />);
    fireEvent.click(screen.getAllByRole('button', { name: /^Easy/ })[0]);

    // Whatever is first after the Easy filter is what 1 opens.
    fireEvent.keyDown(window, { key: '1' });
    const firstEasy = CLASSIC_GAMES.find((game) => game.difficulty === 'Easy');
    expect(screen.getByRole('heading', { name: firstEasy.name })).toBeInTheDocument();
  });

  test('a number typed into a field is left to the field', () => {
    render(<GameHub setScreen={() => {}} />);
    const field = document.createElement('input');
    document.body.appendChild(field);
    field.focus();

    fireEvent.keyDown(field, { key: '1' });
    expect(screen.getByTestId('games-pick')).toBeInTheDocument();
    field.remove();
  });
});
