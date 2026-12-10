/**
 * The routed Learn library opens the newest lessons, not just the old five.
 *
 * The inventory proves a lesson is written. It does not prove that
 * /learn/:field/:discipline/:topic reaches it, and those are different claims:
 * the route needs a field id, a discipline id and a slug from the Atlas, and a
 * topic whose resolution names a subject the router cannot rebuild would pass
 * every data test and still show "Nothing written here yet" on the page.
 *
 * So this mounts the real LessonPage at the real path for every written topic
 * in the three fields added last, using the same routeForLesson() bridge the
 * app uses for "pick up where you left off".
 */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import LessonPage from './LessonPage';
import { routeForLesson } from '../data/learnTree';
import { CURRICULUM } from '../data/curriculum';

const open = (to) =>
  render(
    <MemoryRouter initialEntries={[to]}>
      <Routes>
        <Route path="/learn/:fieldId/:disciplineId/:topicSlug" element={<LessonPage />} />
      </Routes>
    </MemoryRouter>
  );

const written = (subject) =>
  CURRICULUM[subject].modules
    .flatMap((module) => module.topics)
    .filter((topic) => topic.sections && topic.sections.length > 0);

beforeEach(() => {
  localStorage.clear();
});

describe.each(['literature', 'political-science', 'geography'])(
  'the routed lesson page for %s',
  (subject) => {
    const topics = written(subject);

    test('has written topics to check', () => {
      expect(topics.length).toBeGreaterThan(0);
    });

    test.each(topics.map((topic) => [topic.id, topic.title]))(
      '%s reaches the lesson at its own route',
      (_id, title) => {
        const route = routeForLesson(
          subject,
          written(subject).find((topic) => topic.title === title).id
        );
        expect({ title, routed: Boolean(route) }).toEqual({ title, routed: true });

        open(route.to);
        expect(screen.getByRole('heading', { name: title })).toBeInTheDocument();
        expect(screen.queryByText(/Nothing written here yet/i)).not.toBeInTheDocument();
      }
    );
  }
);

test('an unwritten topic in a written field still says so', () => {
  open('/learn/literature/literary-forms/haiku');
  expect(screen.getByText(/Nothing written here yet/i)).toBeInTheDocument();
});
