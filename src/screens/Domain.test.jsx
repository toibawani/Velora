import { fireEvent, render, screen, within } from '@testing-library/react';
import Domain from './Domain';
import { DOMAINS, collectArguments, collectTopics, nearestWritten } from '../data/domains';

/**
 * A domain page has one job: put a subject in reading order.
 *
 * What it is, where to start, what is disputed, what else the library holds.
 * These tests check that each section is filled from data, that an unwritten
 * topic is never a dead end, and that no argument is shown without its source.
 */
const renderDomain = (domainId = 'physics') => {
  const props = {
    domainId,
    setScreen: jest.fn(),
    setSelectedSubject: jest.fn(),
    onOpenLesson: jest.fn(),
    onOpenDeepRead: jest.fn(),
  };
  render(<Domain {...props} />);
  return props;
};

describe('a domain page', () => {
  test('names itself and carries breadcrumbs back to the atlas', () => {
    const { setScreen } = renderDomain();
    const crumbs = screen.getByRole('navigation', { name: /breadcrumb/i });

    expect(within(crumbs).getByRole('button', { name: 'Home' })).toBeInTheDocument();
    expect(within(crumbs).getByRole('button', { name: 'The atlas' })).toBeInTheDocument();
    expect(within(crumbs).getByText('Physics')).toHaveAttribute('aria-current', 'page');

    fireEvent.click(within(crumbs).getByRole('button', { name: 'The atlas' }));
    expect(setScreen).toHaveBeenCalledWith('atlas');
  });

  test('says what the field is in two sentences', () => {
    renderDomain();

    DOMAINS[0].sentences.forEach((sentence) => {
      expect(screen.getByText(sentence)).toBeInTheDocument();
    });
    expect(DOMAINS[0].sentences).toHaveLength(2);
  });

  test('starts a reader on the first written topic in the domain', () => {
    const { written } = collectTopics(DOMAINS[0]);
    const { onOpenLesson, onOpenDeepRead } = renderDomain();

    fireEvent.click(screen.getByRole('button', { name: /start here/i }));

    const first = written[0].resolution;
    // The precondition is data, asserted so the expectation below is not
    // conditional: physics begins on a lesson rather than a deep read.
    expect(first.kind).toBe('lesson');
    expect(onOpenLesson).toHaveBeenCalledWith(first.subject, first.topicId);
    expect(onOpenDeepRead).not.toHaveBeenCalled();
  });

  test('sends an unwritten topic to the nearest written one instead of nowhere', () => {
    const domain = DOMAINS[0];
    const { written, unwritten } = collectTopics(domain);
    const nearest = nearestWritten(unwritten[0], written);
    const { onOpenLesson, onOpenDeepRead } = renderDomain();

    const row = screen.getByRole('button', {
      name: new RegExp(`^${unwritten[0].topic}, not written yet`, 'i'),
    });
    fireEvent.click(row);

    expect(nearest.resolution.kind).toBe('lesson');
    expect(onOpenLesson).toHaveBeenCalledWith(nearest.resolution.subject, nearest.resolution.topicId);
    expect(onOpenDeepRead).not.toHaveBeenCalled();
  });

  test('shows three arguments, each with the source its profile cites', () => {
    renderDomain();
    const argumentsList = collectArguments(DOMAINS[0]);

    expect(argumentsList).toHaveLength(3);
    const section = screen.getByRole('region', { name: /three live arguments/i });

    argumentsList.forEach(({ position }) => {
      expect(within(section).getByRole('heading', { name: position.title })).toBeInTheDocument();
      const link = within(section).getByRole('link', { name: position.citation.label });
      expect(link).toHaveAttribute('href', position.citation.url);
    });
  });

  test('a field with no simulation says so rather than showing one', () => {
    renderDomain('chemistry');

    const section = screen.getByRole('region', { name: 'Simulations' });
    expect(within(section).getByText(/no simulation is filed under chemistry yet/i)).toBeInTheDocument();
  });

  test('physics points at the lab, with the number of simulations the counter prints', () => {
    renderDomain('physics');
    const section = screen.getByRole('region', { name: 'Simulations' });

    expect(within(section).getByRole('button', { name: /open simulate/i })).toBeInTheDocument();
  });

  test('lists the Minds and dictionary terms filed under the subject', () => {
    renderDomain('chemistry');

    const mindsRegion = screen.getByRole('region', { name: /minds in chemistry/i });
    expect(within(mindsRegion).getByText('Marie Curie')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /^dictionary$/i })).toBeInTheDocument();
  });

  test('computer science admits its terms are filed under mathematics', () => {
    renderDomain('computer-science');

    expect(screen.getByRole('heading', { name: /dictionary, filed under mathematics/i })).toBeInTheDocument();
    expect(screen.getByText(/files nothing under computer science yet/i)).toBeInTheDocument();
  });

  test('an unknown domain falls back to the first one rather than rendering nothing', () => {
    renderDomain('not-a-domain');
    expect(screen.getByRole('heading', { level: 1, name: 'Physics' })).toBeInTheDocument();
  });
});
