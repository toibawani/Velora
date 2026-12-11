import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import LanguageLesson from './LanguageLesson';
import { saveResume, loadState, setClock } from '../languages/tutor/store';

const LESSON = 'persian-words-you-know';

function mount() {
  return render(
    <MemoryRouter initialEntries={[`/languages/persian/lessons/${LESSON}`]}>
      <Routes>
        <Route path="/languages/:langId/lessons/:lessonId" element={<LanguageLesson />} />
        <Route path="/languages/:langId" element={<p>Course home</p>} />
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  window.localStorage.clear();
  setClock(() => Date.UTC(2026, 11, 11, 9, 0, 0));
});

describe('lesson player', () => {
  it('shows the start screen with the can-do goal and a Draft tag', async () => {
    mount();
    expect(await screen.findByText('Guests in English')).toBeInTheDocument();
    expect(screen.getAllByText(/Draft/).length).toBeGreaterThan(0);
    expect(screen.getByText(/You can recognize Persian words/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Start' })).toBeInTheDocument();
  });

  it('offers to resume where the learner stopped', async () => {
    saveResume('persian', LESSON, 2, 10);
    mount();
    expect(await screen.findByRole('button', { name: /Resume at step ۳/ })).toBeInTheDocument();
  });

  it('walks from the start screen into the first step', async () => {
    mount();
    fireEvent.click(await screen.findByRole('button', { name: 'Start' }));
    expect(await screen.findByRole('progressbar', { name: 'Lesson progress' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Close lesson' })).toBeInTheDocument();
  });

  it('saves the step index as the lesson moves', async () => {
    mount();
    fireEvent.click(await screen.findByRole('button', { name: 'Start' }));
    await screen.findByRole('progressbar', { name: 'Lesson progress' });
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }));
    await waitFor(() => expect(loadState('persian').lessons[LESSON].stepIndex).toBe(1));
  });

  it('checks an answer and shows the reason', async () => {
    const { container } = mount();
    fireEvent.click(await screen.findByRole('button', { name: 'Start' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Continue' }));
    // Second step is a listen-pick: choose one option and check it.
    const option = container.querySelector('.lt-option');
    expect(option).not.toBeNull();
    fireEvent.click(option);
    fireEvent.click(screen.getByRole('button', { name: 'Check' }));
    expect(await screen.findByText(/That is right\.|Not this one\./)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Continue' })).toBeInTheDocument();
  });
});
