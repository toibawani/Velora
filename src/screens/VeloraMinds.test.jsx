import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import VeloraMinds from './VeloraMinds';
import { MIND_BY_ID } from '../data/minds';

describe('Velora Minds', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('opens on the library with every thinker and the honesty note', () => {
    render(<VeloraMinds setScreen={() => {}} />);

    expect(screen.getByRole('heading', { level: 1, name: /Velora Minds/i })).toBeInTheDocument();
    expect(screen.getByText(/reconstructions/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Open Albert Einstein/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Open Marie Curie/i })).toBeInTheDocument();
  });

  test('opening a thinker shows the researched profile and the conversation', () => {
    render(<VeloraMinds setScreen={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /Open Albert Einstein/i }));

    expect(screen.getByRole('heading', { level: 1, name: 'Albert Einstein' })).toBeInTheDocument();
    // The profile is rendered through the inline glossary, so its text is split
    // across term buttons. Assert the whole paragraph's text content instead of
    // matching a single text node.
    const paragraphWith = (text) =>
      screen.getByText((_, node) => node.tagName === 'P' && node.textContent === text);
    expect(paragraphWith(MIND_BY_ID.einstein.profile.method)).toBeInTheDocument();
    expect(paragraphWith(MIND_BY_ID.einstein.profile.limits)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Put something to Albert/i })).toBeInTheDocument();
  });

  test('a starter question produces a sourced reply, not a quotation', () => {
    render(<VeloraMinds setScreen={() => {}} initialFigureId="einstein" />);
    fireEvent.click(screen.getByText('Do you think time actually exists, or is it a human invention?'));

    expect(screen.getAllByText(/Simultaneity is not a fact about the world/i).length).toBeGreaterThanOrEqual(1);
    const links = screen.getAllByRole('link');
    expect(links.some((link) => /1905/i.test(link.textContent))).toBe(true);
    expect(screen.getByText(/Position: Simultaneity/i)).toBeInTheDocument();
  });

  test('a reply offers the next question and a scaffold to explain it back', () => {
    render(<VeloraMinds setScreen={() => {}} initialFigureId="einstein" />);
    fireEvent.click(screen.getByText('Do you think time actually exists, or is it a human invention?'));

    expect(screen.getByText(/A question to take further/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Put it back to Albert/i }));
    expect(screen.getAllByText(/A question to take further/i).length).toBeGreaterThanOrEqual(2);

    fireEvent.click(screen.getAllByRole('button', { name: /^Say it back$/i })[0]);
    fireEvent.change(screen.getByLabelText(/Explain this answer in your own words/i), {
      target: { value: 'The claim is that simultaneity depends on the frame. It follows from the constancy of light. The limit is that causal order stays absolute.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Save to my notes/i }));

    expect(screen.getByText(/Saved on this device/i)).toBeInTheDocument();
    const stored = JSON.parse(window.localStorage.getItem('velora_mind_note_einstein')).data;
    expect(stored).toHaveLength(1);
    expect(stored[0].text).toMatch(/simultaneity depends on the frame/i);
  });

  test('switching mode changes the shape of the next reply', () => {
    render(<VeloraMinds setScreen={() => {}} initialFigureId="bohr" />);
    fireEvent.click(screen.getByRole('tab', { name: /Teach me/i }));

    const input = screen.getByLabelText(/Type your question for Niels Bohr/i);
    fireEvent.change(input, { target: { value: 'What does complementarity mean?' } });
    fireEvent.click(screen.getByLabelText('Send question'));

    expect(screen.getByText(/First, the claim/i)).toBeInTheDocument();
    expect(screen.getByText(/Teach mode/i)).toBeInTheDocument();
  });

  test('a debate shows both positions, their sources and the fault line', () => {
    render(<VeloraMinds setScreen={() => {}} />);
    fireEvent.click(screen.getAllByRole('button', { name: /Read the disagreement/i })[0]);

    expect(screen.getByRole('heading', { level: 1, name: /Is quantum mechanics complete/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /The fault line/i })).toBeInTheDocument();
    expect(screen.getAllByText(/Bell/i).length).toBeGreaterThanOrEqual(1);
  });

  test('a profile shows the reading shelf behind the positions', () => {
    render(<VeloraMinds setScreen={() => {}} initialFigureId="einstein" />);

    expect(screen.getByRole('heading', { name: /Reading shelf/i })).toBeInTheDocument();
    const links = screen.getAllByRole('link');
    expect(links.some((link) => /1905/i.test(link.textContent))).toBe(true);
  });

  test('the seminar room puts one question to three thinkers, with sources and a fault to argue about', () => {
    render(<VeloraMinds setScreen={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /Convene a seminar/i }));

    expect(screen.getByRole('heading', { level: 1, name: /The Seminar/i })).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /Open the seminar/i })[0]);

    expect(screen.getByRole('heading', { name: /Can we know the world as it is/i })).toBeInTheDocument();
    // Every speaker is named and every answer carries a documented position.
    expect(screen.getByRole('button', { name: 'Albert Einstein' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Niels Bohr' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Friedrich Nietzsche' })).toBeInTheDocument();
    expect(screen.getAllByText(/^Position:/).length).toBeGreaterThanOrEqual(3);
    expect(screen.getAllByRole('link').length).toBeGreaterThanOrEqual(3);
    // The second and third replies argue with the one before them.
    expect(screen.getAllByText(/both speaking about|has answered from/i).length).toBeGreaterThanOrEqual(2);
    // The room states the fault line and collects the documents behind it.
    expect(screen.getByRole('heading', { name: /The fault line/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /The shelf for this question/i })).toBeInTheDocument();
  });

  test('a written verdict is kept on this device and read back', () => {
    render(<VeloraMinds setScreen={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /Convene a seminar/i }));
    fireEvent.click(screen.getAllByRole('button', { name: /Open the seminar/i })[0]);

    fireEvent.change(screen.getByLabelText(/Your verdict on/i), {
      target: { value: 'Bohr wins on measurement, but he cannot say what the apparatus is made of.' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Save the verdict/i }));

    expect(screen.getByText(/Saved on this device/i)).toBeInTheDocument();
    expect(screen.getByText(/Bohr wins on measurement/i)).toBeInTheDocument();
    expect(JSON.parse(window.localStorage.getItem('velora_seminar_verdicts')).data).toHaveLength(1);
  });

  test('the atlas control returns to the app', () => {
    const setScreen = jest.fn();
    render(<VeloraMinds setScreen={setScreen} />);
    fireEvent.click(screen.getByRole('button', { name: /Atlas/i }));
    expect(setScreen).toHaveBeenCalledWith('universe');
  });
});
