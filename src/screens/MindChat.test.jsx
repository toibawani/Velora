import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import MindChat from './MindChat';
import { MINDS } from '../minds/roster';
import { AuthProvider } from '../auth/AuthContext';
import { streamMindReply } from '../minds/api';

jest.mock('../backend/supabaseClient', () => ({
  backendEnabled: false,
  supabase: null,
  getAccessToken: jest.fn().mockResolvedValue(''),
}));

jest.mock('../minds/api', () => {
  const actual = jest.requireActual('../minds/api');
  return { ...actual, streamMindReply: jest.fn() };
});

const mockLoadMindChat = jest.fn();
jest.mock('../minds/chatStore', () => {
  const actual = jest.requireActual('../minds/chatStore');
  return { ...actual, loadMindChat: (...args) => mockLoadMindChat(...args) };
});

const plato = MINDS.find((mind) => mind.slug === 'plato');
const LESSON = 'deep-dives:the-biology-of-regeneration-in-axolotls';
const ROUTE = '/learn/deep-dives/deep-dives/the-biology-of-regeneration-in-axolotls';
const URL = `/minds/plato?lesson=${encodeURIComponent(LESSON)}&route=${encodeURIComponent(ROUTE)}`;

const open = () =>
  render(
    <AuthProvider>
      <MemoryRouter initialEntries={[URL]}>
        <MindChat mind={plato} onBack={() => {}} />
      </MemoryRouter>
    </AuthProvider>
  );

beforeEach(() => {
  jest.clearAllMocks();
  window.localStorage.clear();
  streamMindReply.mockResolvedValue(undefined);
});

test('shows the lesson card and starter when an earlier conversation exists', async () => {
  mockLoadMindChat.mockResolvedValue([
    { role: 'user', content: 'What is justice?', ts: 1 },
    { role: 'assistant', content: 'A city writ large.', ts: 2 },
  ]);
  open();

  expect(await screen.findByText('A city writ large.')).toBeInTheDocument();
  expect(await screen.findByText('Arguing about a lesson')).toBeInTheDocument();

  const starter = screen.getByRole('button', { name: 'Argue with me about this lesson' });
  expect(starter).toBeInTheDocument();
  expect(starter.closest('.minds-lesson-card')).toHaveClass('minds-lesson-card--returning');
  expect(screen.getAllByText('The Biology of Regeneration in Axolotls').length).toBeGreaterThan(1);
  expect(screen.getByRole('link', { name: 'Back to the lesson' }).getAttribute('href')).toBe(ROUTE);
  expect(screen.queryByText('Begin anywhere')).not.toBeInTheDocument();

  fireEvent.click(starter);
  await waitFor(() => expect(streamMindReply).toHaveBeenCalled());
  const [request] = streamMindReply.mock.calls[0];
  expect(request.message).toBe('Argue with me about this lesson.');
  expect(request.lesson.title).toBe('The Biology of Regeneration in Axolotls');
});

test('an empty conversation still shows the lesson card and the openers', async () => {
  mockLoadMindChat.mockResolvedValue([]);
  open();

  expect(await screen.findByText('Arguing about a lesson')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Argue with me about this lesson' })).toBeInTheDocument();
  expect(screen.getByText('Begin anywhere')).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: 'Argue with me about this lesson' }).closest('.minds-lesson-card')
  ).not.toHaveClass('minds-lesson-card--returning');
});
