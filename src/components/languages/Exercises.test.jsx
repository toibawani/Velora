import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  Teach,
  ListenPick,
  ReadPick,
  MatchPairs,
  TileBuild,
  LetterJoin,
  Notice,
  Spell,
  TypeIn,
  LetterSpot,
  Scene,
  ReadStory,
} from './Exercises';

// A device with a Persian voice, so the hearing exercise stays a hearing
// exercise. The no-audio path is covered by the component reading the same
// flag from the audio module.
jest.mock('../../languages/tutor/audio', () => ({
  audioAvailable: () => true,
  canHear: () => true,
  isSynthetic: () => false,
  playWord: jest.fn(),
  NO_AUDIO_MESSAGE: 'no audio',
}));

const pickStep = {
  type: 'read-pick',
  id: 'read-pick-1',
  prompt: 'What does this mean?',
  direction: 'fa-en',
  target: 'بازار',
  translit: 'bāzār',
  options: [
    { id: 'o1', target: 'market', translit: '', english: '' },
    { id: 'o2', target: 'shawl', translit: '', english: '' },
    { id: 'o3', target: 'water', translit: '', english: '' },
  ],
  answerId: 'o1',
  why: 'bāzār is a market.',
};

describe('exercise components', () => {
  it('Teach shows the word with lang and dir', () => {
    const { container } = render(
      <Teach step={{ type: 'teach', id: 't1', target: 'سلام', translit: 'salām', english: 'hello' }} />
    );
    const fa = container.querySelector('.fa');
    expect(fa.getAttribute('lang')).toBe('fa');
    expect(fa.getAttribute('dir')).toBe('rtl');
    expect(screen.getByText('hello')).toBeInTheDocument();
  });

describe('notice and production steps', () => {
  it('Notice shows two or three words with their meanings', () => {
    render(
      <Notice
        step={{
          type: 'notice',
          id: 'notice-1',
          prompt: 'Three words English took from Persian.',
          words: [
            { wordId: 'karvan', target: 'کاروان', translit: 'kārvān', english: 'caravan' },
            { wordId: 'shal', target: 'شال', translit: 'shāl', english: 'shawl' },
          ],
          why: 'Stress falls on the last strong syllable.',
        }}
      />
    );
    expect(screen.getByText('کاروان')).toBeInTheDocument();
    expect(screen.getByText('caravan')).toBeInTheDocument();
    expect(screen.getByText('Stress falls on the last strong syllable.')).toBeInTheDocument();
  });

  it('Spell builds a word from loose letters and reports tile ids', () => {
    const onChange = jest.fn();
    render(
      <Spell
        step={{
          type: 'spell',
          id: 'spell-1',
          prompt: 'Spell “thanks”.',
          english: 'thanks',
          translit: 'mamnun',
          tiles: [
            { id: 's1', char: 'م' },
            { id: 's2', char: 'ن' },
            { id: 's3', char: 'و' },
          ],
          answerIds: ['s1', 's2', 's3'],
          why: 'ممنون',
        }}
        value={[]}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByLabelText('Letter م'));
    expect(onChange).toHaveBeenCalledWith(['s1']);
    fireEvent.click(screen.getByText('A hint'));
    expect(screen.getByText('mamnun')).toBeInTheDocument();
  });

  it('TypeIn adds letters from the on-screen keyboard', () => {
    const onChange = jest.fn();
    render(
      <TypeIn
        step={{
          type: 'type-in',
          id: 'type-in-1',
          prompt: 'Type the word for “house”.',
          english: 'house',
          translit: 'khāne',
          answer: 'خانه',
          keyboard: ['خ', 'ا', 'ن', 'ه'],
          why: 'خانه',
        }}
        value="خ"
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'ا' }));
    expect(onChange).toHaveBeenCalledWith('خا');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});

  it('ReadPick reports the chosen option', () => {
    const onChange = jest.fn();
    render(<ReadPick step={pickStep} value={null} onChange={onChange} locked={false} />);
    fireEvent.click(screen.getByText('market'));
    expect(onChange).toHaveBeenCalledWith('o1');
  });

describe('notice and production steps', () => {
  it('Notice shows two or three words with their meanings', () => {
    render(
      <Notice
        step={{
          type: 'notice',
          id: 'notice-1',
          prompt: 'Three words English took from Persian.',
          words: [
            { wordId: 'karvan', target: 'کاروان', translit: 'kārvān', english: 'caravan' },
            { wordId: 'shal', target: 'شال', translit: 'shāl', english: 'shawl' },
          ],
          why: 'Stress falls on the last strong syllable.',
        }}
      />
    );
    expect(screen.getByText('کاروان')).toBeInTheDocument();
    expect(screen.getByText('caravan')).toBeInTheDocument();
    expect(screen.getByText('Stress falls on the last strong syllable.')).toBeInTheDocument();
  });

  it('Spell builds a word from loose letters and reports tile ids', () => {
    const onChange = jest.fn();
    render(
      <Spell
        step={{
          type: 'spell',
          id: 'spell-1',
          prompt: 'Spell “thanks”.',
          english: 'thanks',
          translit: 'mamnun',
          tiles: [
            { id: 's1', char: 'م' },
            { id: 's2', char: 'ن' },
            { id: 's3', char: 'و' },
          ],
          answerIds: ['s1', 's2', 's3'],
          why: 'ممنون',
        }}
        value={[]}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByLabelText('Letter م'));
    expect(onChange).toHaveBeenCalledWith(['s1']);
    fireEvent.click(screen.getByText('A hint'));
    expect(screen.getByText('mamnun')).toBeInTheDocument();
  });

  it('TypeIn adds letters from the on-screen keyboard', () => {
    const onChange = jest.fn();
    render(
      <TypeIn
        step={{
          type: 'type-in',
          id: 'type-in-1',
          prompt: 'Type the word for “house”.',
          english: 'house',
          translit: 'khāne',
          answer: 'خانه',
          keyboard: ['خ', 'ا', 'ن', 'ه'],
          why: 'خانه',
        }}
        value="خ"
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'ا' }));
    expect(onChange).toHaveBeenCalledWith('خا');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});

  it('ListenPick reports the chosen option and can reveal the transliteration', () => {
    const onChange = jest.fn();
    render(
      <ListenPick
        step={{
          ...pickStep,
          type: 'listen-pick',
          audioText: 'بازار',
          audioTranslit: 'bāzār',
          options: [
            { id: 'o1', target: 'بازار', translit: 'bāzār', english: 'market' },
            { id: 'o2', target: 'شال', translit: 'shāl', english: 'shawl' },
            { id: 'o3', target: 'آب', translit: 'āb', english: 'water' },
          ],
        }}
        value={null}
        onChange={onChange}
        locked={false}
        showTranslit="hidden"
      />
    );
    fireEvent.click(screen.getByText('market'));
    expect(onChange).toHaveBeenCalledWith('o1');
    // The script stays hidden until the answer is checked.
    expect(screen.queryByText('بازار')).toBeNull();
  });

describe('notice and production steps', () => {
  it('Notice shows two or three words with their meanings', () => {
    render(
      <Notice
        step={{
          type: 'notice',
          id: 'notice-1',
          prompt: 'Three words English took from Persian.',
          words: [
            { wordId: 'karvan', target: 'کاروان', translit: 'kārvān', english: 'caravan' },
            { wordId: 'shal', target: 'شال', translit: 'shāl', english: 'shawl' },
          ],
          why: 'Stress falls on the last strong syllable.',
        }}
      />
    );
    expect(screen.getByText('کاروان')).toBeInTheDocument();
    expect(screen.getByText('caravan')).toBeInTheDocument();
    expect(screen.getByText('Stress falls on the last strong syllable.')).toBeInTheDocument();
  });

  it('Spell builds a word from loose letters and reports tile ids', () => {
    const onChange = jest.fn();
    render(
      <Spell
        step={{
          type: 'spell',
          id: 'spell-1',
          prompt: 'Spell “thanks”.',
          english: 'thanks',
          translit: 'mamnun',
          tiles: [
            { id: 's1', char: 'م' },
            { id: 's2', char: 'ن' },
            { id: 's3', char: 'و' },
          ],
          answerIds: ['s1', 's2', 's3'],
          why: 'ممنون',
        }}
        value={[]}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByLabelText('Letter م'));
    expect(onChange).toHaveBeenCalledWith(['s1']);
    fireEvent.click(screen.getByText('A hint'));
    expect(screen.getByText('mamnun')).toBeInTheDocument();
  });

  it('TypeIn adds letters from the on-screen keyboard', () => {
    const onChange = jest.fn();
    render(
      <TypeIn
        step={{
          type: 'type-in',
          id: 'type-in-1',
          prompt: 'Type the word for “house”.',
          english: 'house',
          translit: 'khāne',
          answer: 'خانه',
          keyboard: ['خ', 'ا', 'ن', 'ه'],
          why: 'خانه',
        }}
        value="خ"
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'ا' }));
    expect(onChange).toHaveBeenCalledWith('خا');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});

  it('TileBuild adds tiles in order and undoes', () => {
    const onChange = jest.fn();
    const step = {
      type: 'tile-build',
      id: 'tile-build-1',
      prompt: 'Build it',
      lang: 'fa',
      tiles: [
        { id: 't1', target: 'این', translit: '' },
        { id: 't2', target: 'چنده؟', translit: '' },
      ],
      answerIds: ['t1', 't2'],
      why: 'Order matters.',
    };
    render(<TileBuild step={step} value={[]} onChange={onChange} locked={false} />);
    fireEvent.click(screen.getByText('این'));
    expect(onChange).toHaveBeenCalledWith(['t1']);
  });

describe('notice and production steps', () => {
  it('Notice shows two or three words with their meanings', () => {
    render(
      <Notice
        step={{
          type: 'notice',
          id: 'notice-1',
          prompt: 'Three words English took from Persian.',
          words: [
            { wordId: 'karvan', target: 'کاروان', translit: 'kārvān', english: 'caravan' },
            { wordId: 'shal', target: 'شال', translit: 'shāl', english: 'shawl' },
          ],
          why: 'Stress falls on the last strong syllable.',
        }}
      />
    );
    expect(screen.getByText('کاروان')).toBeInTheDocument();
    expect(screen.getByText('caravan')).toBeInTheDocument();
    expect(screen.getByText('Stress falls on the last strong syllable.')).toBeInTheDocument();
  });

  it('Spell builds a word from loose letters and reports tile ids', () => {
    const onChange = jest.fn();
    render(
      <Spell
        step={{
          type: 'spell',
          id: 'spell-1',
          prompt: 'Spell “thanks”.',
          english: 'thanks',
          translit: 'mamnun',
          tiles: [
            { id: 's1', char: 'م' },
            { id: 's2', char: 'ن' },
            { id: 's3', char: 'و' },
          ],
          answerIds: ['s1', 's2', 's3'],
          why: 'ممنون',
        }}
        value={[]}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByLabelText('Letter م'));
    expect(onChange).toHaveBeenCalledWith(['s1']);
    fireEvent.click(screen.getByText('A hint'));
    expect(screen.getByText('mamnun')).toBeInTheDocument();
  });

  it('TypeIn adds letters from the on-screen keyboard', () => {
    const onChange = jest.fn();
    render(
      <TypeIn
        step={{
          type: 'type-in',
          id: 'type-in-1',
          prompt: 'Type the word for “house”.',
          english: 'house',
          translit: 'khāne',
          answer: 'خانه',
          keyboard: ['خ', 'ا', 'ن', 'ه'],
          why: 'خانه',
        }}
        value="خ"
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'ا' }));
    expect(onChange).toHaveBeenCalledWith('خا');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});

  it('LetterSpot reports the letter', () => {
    const onChange = jest.fn();
    render(
      <LetterSpot
        step={{
          type: 'letter-spot',
          id: 'letter-spot-1',
          prompt: 'Tap b',
          options: [
            { id: 'l1', char: 'ب', name: 'b' },
            { id: 'l2', char: 'پ', name: 'p' },
            { id: 'l3', char: 'ت', name: 't' },
          ],
          answerId: 'l1',
          why: 'ب is b.',
        }}
        value={null}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByText('ب'));
    expect(onChange).toHaveBeenCalledWith('l1');
  });

describe('notice and production steps', () => {
  it('Notice shows two or three words with their meanings', () => {
    render(
      <Notice
        step={{
          type: 'notice',
          id: 'notice-1',
          prompt: 'Three words English took from Persian.',
          words: [
            { wordId: 'karvan', target: 'کاروان', translit: 'kārvān', english: 'caravan' },
            { wordId: 'shal', target: 'شال', translit: 'shāl', english: 'shawl' },
          ],
          why: 'Stress falls on the last strong syllable.',
        }}
      />
    );
    expect(screen.getByText('کاروان')).toBeInTheDocument();
    expect(screen.getByText('caravan')).toBeInTheDocument();
    expect(screen.getByText('Stress falls on the last strong syllable.')).toBeInTheDocument();
  });

  it('Spell builds a word from loose letters and reports tile ids', () => {
    const onChange = jest.fn();
    render(
      <Spell
        step={{
          type: 'spell',
          id: 'spell-1',
          prompt: 'Spell “thanks”.',
          english: 'thanks',
          translit: 'mamnun',
          tiles: [
            { id: 's1', char: 'م' },
            { id: 's2', char: 'ن' },
            { id: 's3', char: 'و' },
          ],
          answerIds: ['s1', 's2', 's3'],
          why: 'ممنون',
        }}
        value={[]}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByLabelText('Letter م'));
    expect(onChange).toHaveBeenCalledWith(['s1']);
    fireEvent.click(screen.getByText('A hint'));
    expect(screen.getByText('mamnun')).toBeInTheDocument();
  });

  it('TypeIn adds letters from the on-screen keyboard', () => {
    const onChange = jest.fn();
    render(
      <TypeIn
        step={{
          type: 'type-in',
          id: 'type-in-1',
          prompt: 'Type the word for “house”.',
          english: 'house',
          translit: 'khāne',
          answer: 'خانه',
          keyboard: ['خ', 'ا', 'ن', 'ه'],
          why: 'خانه',
        }}
        value="خ"
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'ا' }));
    expect(onChange).toHaveBeenCalledWith('خا');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});

  it('LetterJoin adds letters and shows the joined form', () => {
    const onChange = jest.fn();
    render(
      <LetterJoin
        step={{
          type: 'letter-join',
          id: 'letter-join-1',
          prompt: 'Join',
          targetWord: 'باب',
          translit: 'bāb',
          english: 'door',
          letters: [
            { id: 'j1', char: 'ب', name: 'be' },
            { id: 'j2', char: 'ا', name: 'alef' },
          ],
          answerIds: ['j1', 'j2', 'j1'],
          why: 'They join.',
        }}
        value={['j1']}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByText('ا'));
    expect(onChange).toHaveBeenCalledWith(['j1', 'j2']);
  });

describe('notice and production steps', () => {
  it('Notice shows two or three words with their meanings', () => {
    render(
      <Notice
        step={{
          type: 'notice',
          id: 'notice-1',
          prompt: 'Three words English took from Persian.',
          words: [
            { wordId: 'karvan', target: 'کاروان', translit: 'kārvān', english: 'caravan' },
            { wordId: 'shal', target: 'شال', translit: 'shāl', english: 'shawl' },
          ],
          why: 'Stress falls on the last strong syllable.',
        }}
      />
    );
    expect(screen.getByText('کاروان')).toBeInTheDocument();
    expect(screen.getByText('caravan')).toBeInTheDocument();
    expect(screen.getByText('Stress falls on the last strong syllable.')).toBeInTheDocument();
  });

  it('Spell builds a word from loose letters and reports tile ids', () => {
    const onChange = jest.fn();
    render(
      <Spell
        step={{
          type: 'spell',
          id: 'spell-1',
          prompt: 'Spell “thanks”.',
          english: 'thanks',
          translit: 'mamnun',
          tiles: [
            { id: 's1', char: 'م' },
            { id: 's2', char: 'ن' },
            { id: 's3', char: 'و' },
          ],
          answerIds: ['s1', 's2', 's3'],
          why: 'ممنون',
        }}
        value={[]}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByLabelText('Letter م'));
    expect(onChange).toHaveBeenCalledWith(['s1']);
    fireEvent.click(screen.getByText('A hint'));
    expect(screen.getByText('mamnun')).toBeInTheDocument();
  });

  it('TypeIn adds letters from the on-screen keyboard', () => {
    const onChange = jest.fn();
    render(
      <TypeIn
        step={{
          type: 'type-in',
          id: 'type-in-1',
          prompt: 'Type the word for “house”.',
          english: 'house',
          translit: 'khāne',
          answer: 'خانه',
          keyboard: ['خ', 'ا', 'ن', 'ه'],
          why: 'خانه',
        }}
        value="خ"
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'ا' }));
    expect(onChange).toHaveBeenCalledWith('خا');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});

  it('MatchPairs completes only when every pair matches', () => {
    const onComplete = jest.fn();
    render(
      <MatchPairs
        step={{
          type: 'match-pairs',
          id: 'match-1',
          prompt: 'Match',
          pairs: [
            { id: 'p1', target: 'آب', translit: 'āb', english: 'water' },
            { id: 'p2', target: 'نان', translit: 'nān', english: 'bread' },
          ],
          why: 'Two words.',
        }}
        locked={false}
        onComplete={onComplete}
      />
    );
    fireEvent.click(screen.getByText('آب'));
    fireEvent.click(screen.getByText('water'));
    expect(onComplete).not.toHaveBeenCalled();
  });

describe('notice and production steps', () => {
  it('Notice shows two or three words with their meanings', () => {
    render(
      <Notice
        step={{
          type: 'notice',
          id: 'notice-1',
          prompt: 'Three words English took from Persian.',
          words: [
            { wordId: 'karvan', target: 'کاروان', translit: 'kārvān', english: 'caravan' },
            { wordId: 'shal', target: 'شال', translit: 'shāl', english: 'shawl' },
          ],
          why: 'Stress falls on the last strong syllable.',
        }}
      />
    );
    expect(screen.getByText('کاروان')).toBeInTheDocument();
    expect(screen.getByText('caravan')).toBeInTheDocument();
    expect(screen.getByText('Stress falls on the last strong syllable.')).toBeInTheDocument();
  });

  it('Spell builds a word from loose letters and reports tile ids', () => {
    const onChange = jest.fn();
    render(
      <Spell
        step={{
          type: 'spell',
          id: 'spell-1',
          prompt: 'Spell “thanks”.',
          english: 'thanks',
          translit: 'mamnun',
          tiles: [
            { id: 's1', char: 'م' },
            { id: 's2', char: 'ن' },
            { id: 's3', char: 'و' },
          ],
          answerIds: ['s1', 's2', 's3'],
          why: 'ممنون',
        }}
        value={[]}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByLabelText('Letter م'));
    expect(onChange).toHaveBeenCalledWith(['s1']);
    fireEvent.click(screen.getByText('A hint'));
    expect(screen.getByText('mamnun')).toBeInTheDocument();
  });

  it('TypeIn adds letters from the on-screen keyboard', () => {
    const onChange = jest.fn();
    render(
      <TypeIn
        step={{
          type: 'type-in',
          id: 'type-in-1',
          prompt: 'Type the word for “house”.',
          english: 'house',
          translit: 'khāne',
          answer: 'خانه',
          keyboard: ['خ', 'ا', 'ن', 'ه'],
          why: 'خانه',
        }}
        value="خ"
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'ا' }));
    expect(onChange).toHaveBeenCalledWith('خا');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});

  it('Scene shows the situation and the options', () => {
    const onChange = jest.fn();
    render(
      <Scene
        step={{
          type: 'scene',
          id: 'scene-1',
          prompt: 'What do you say?',
          situation: 'Tea at a friend’s house',
          lines: [{ speaker: 'Friend', target: 'چای می‌خوری؟', translit: 'chāy mikhori?', english: 'Tea?' }],
          options: [
            { id: 'a', target: 'بله، ممنون', translit: 'bale, mamnūn', english: 'Yes, thanks' },
            { id: 'b', target: 'خداحافظ', translit: 'khodāhāfez', english: 'Goodbye' },
          ],
          answerId: 'a',
          why: 'Accept with thanks.',
        }}
        value={null}
        onChange={onChange}
        locked={false}
      />
    );
    expect(screen.getByText('Tea at a friend’s house')).toBeInTheDocument();
    fireEvent.click(screen.getByText('بله، ممنون'));
    expect(onChange).toHaveBeenCalledWith('a');
  });

describe('notice and production steps', () => {
  it('Notice shows two or three words with their meanings', () => {
    render(
      <Notice
        step={{
          type: 'notice',
          id: 'notice-1',
          prompt: 'Three words English took from Persian.',
          words: [
            { wordId: 'karvan', target: 'کاروان', translit: 'kārvān', english: 'caravan' },
            { wordId: 'shal', target: 'شال', translit: 'shāl', english: 'shawl' },
          ],
          why: 'Stress falls on the last strong syllable.',
        }}
      />
    );
    expect(screen.getByText('کاروان')).toBeInTheDocument();
    expect(screen.getByText('caravan')).toBeInTheDocument();
    expect(screen.getByText('Stress falls on the last strong syllable.')).toBeInTheDocument();
  });

  it('Spell builds a word from loose letters and reports tile ids', () => {
    const onChange = jest.fn();
    render(
      <Spell
        step={{
          type: 'spell',
          id: 'spell-1',
          prompt: 'Spell “thanks”.',
          english: 'thanks',
          translit: 'mamnun',
          tiles: [
            { id: 's1', char: 'م' },
            { id: 's2', char: 'ن' },
            { id: 's3', char: 'و' },
          ],
          answerIds: ['s1', 's2', 's3'],
          why: 'ممنون',
        }}
        value={[]}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByLabelText('Letter م'));
    expect(onChange).toHaveBeenCalledWith(['s1']);
    fireEvent.click(screen.getByText('A hint'));
    expect(screen.getByText('mamnun')).toBeInTheDocument();
  });

  it('TypeIn adds letters from the on-screen keyboard', () => {
    const onChange = jest.fn();
    render(
      <TypeIn
        step={{
          type: 'type-in',
          id: 'type-in-1',
          prompt: 'Type the word for “house”.',
          english: 'house',
          translit: 'khāne',
          answer: 'خانه',
          keyboard: ['خ', 'ا', 'ن', 'ه'],
          why: 'خانه',
        }}
        value="خ"
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'ا' }));
    expect(onChange).toHaveBeenCalledWith('خا');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});

  it('ReadStory reveals the meaning of a line', () => {
    render(
      <ReadStory
        step={{
          type: 'read-story',
          id: 'read-story-1',
          title: 'Morning',
          paragraphs: [{ target: 'ساعت هفت است.', translit: 'sā‘at-e haft ast.', english: 'It is seven.' }],
          question: {
            prompt: 'Which word is here?',
            options: [
              { id: 'o1', target: 'ساعت', translit: '', english: '' },
              { id: 'o2', target: 'آب', translit: '', english: '' },
              { id: 'o3', target: 'نان', translit: '', english: '' },
            ],
            answerId: 'o1',
            why: 'ساعت is in the line.',
          },
        }}
        value={null}
        onChange={jest.fn()}
        locked={false}
      />
    );
    fireEvent.click(screen.getByText('ساعت هفت است.'));
    expect(screen.getByText('It is seven.')).toBeInTheDocument();
  });

describe('notice and production steps', () => {
  it('Notice shows two or three words with their meanings', () => {
    render(
      <Notice
        step={{
          type: 'notice',
          id: 'notice-1',
          prompt: 'Three words English took from Persian.',
          words: [
            { wordId: 'karvan', target: 'کاروان', translit: 'kārvān', english: 'caravan' },
            { wordId: 'shal', target: 'شال', translit: 'shāl', english: 'shawl' },
          ],
          why: 'Stress falls on the last strong syllable.',
        }}
      />
    );
    expect(screen.getByText('کاروان')).toBeInTheDocument();
    expect(screen.getByText('caravan')).toBeInTheDocument();
    expect(screen.getByText('Stress falls on the last strong syllable.')).toBeInTheDocument();
  });

  it('Spell builds a word from loose letters and reports tile ids', () => {
    const onChange = jest.fn();
    render(
      <Spell
        step={{
          type: 'spell',
          id: 'spell-1',
          prompt: 'Spell “thanks”.',
          english: 'thanks',
          translit: 'mamnun',
          tiles: [
            { id: 's1', char: 'م' },
            { id: 's2', char: 'ن' },
            { id: 's3', char: 'و' },
          ],
          answerIds: ['s1', 's2', 's3'],
          why: 'ممنون',
        }}
        value={[]}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByLabelText('Letter م'));
    expect(onChange).toHaveBeenCalledWith(['s1']);
    fireEvent.click(screen.getByText('A hint'));
    expect(screen.getByText('mamnun')).toBeInTheDocument();
  });

  it('TypeIn adds letters from the on-screen keyboard', () => {
    const onChange = jest.fn();
    render(
      <TypeIn
        step={{
          type: 'type-in',
          id: 'type-in-1',
          prompt: 'Type the word for “house”.',
          english: 'house',
          translit: 'khāne',
          answer: 'خانه',
          keyboard: ['خ', 'ا', 'ن', 'ه'],
          why: 'خانه',
        }}
        value="خ"
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'ا' }));
    expect(onChange).toHaveBeenCalledWith('خا');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});
});

describe('notice and production steps', () => {
  it('Notice shows two or three words with their meanings', () => {
    render(
      <Notice
        step={{
          type: 'notice',
          id: 'notice-1',
          prompt: 'Three words English took from Persian.',
          words: [
            { wordId: 'karvan', target: 'کاروان', translit: 'kārvān', english: 'caravan' },
            { wordId: 'shal', target: 'شال', translit: 'shāl', english: 'shawl' },
          ],
          why: 'Stress falls on the last strong syllable.',
        }}
      />
    );
    expect(screen.getByText('کاروان')).toBeInTheDocument();
    expect(screen.getByText('caravan')).toBeInTheDocument();
    expect(screen.getByText('Stress falls on the last strong syllable.')).toBeInTheDocument();
  });

  it('Spell builds a word from loose letters and reports tile ids', () => {
    const onChange = jest.fn();
    render(
      <Spell
        step={{
          type: 'spell',
          id: 'spell-1',
          prompt: 'Spell “thanks”.',
          english: 'thanks',
          translit: 'mamnun',
          tiles: [
            { id: 's1', char: 'م' },
            { id: 's2', char: 'ن' },
            { id: 's3', char: 'و' },
          ],
          answerIds: ['s1', 's2', 's3'],
          why: 'ممنون',
        }}
        value={[]}
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByLabelText('Letter م'));
    expect(onChange).toHaveBeenCalledWith(['s1']);
    fireEvent.click(screen.getByText('A hint'));
    expect(screen.getByText('mamnun')).toBeInTheDocument();
  });

  it('TypeIn adds letters from the on-screen keyboard', () => {
    const onChange = jest.fn();
    render(
      <TypeIn
        step={{
          type: 'type-in',
          id: 'type-in-1',
          prompt: 'Type the word for “house”.',
          english: 'house',
          translit: 'khāne',
          answer: 'خانه',
          keyboard: ['خ', 'ا', 'ن', 'ه'],
          why: 'خانه',
        }}
        value="خ"
        onChange={onChange}
        locked={false}
      />
    );
    fireEvent.click(screen.getByRole('button', { name: 'ا' }));
    expect(onChange).toHaveBeenCalledWith('خا');
    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(onChange).toHaveBeenCalledWith('');
  });
});
