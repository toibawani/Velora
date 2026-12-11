import { startSession, recordCheck, proceed, reveal, isFinished, sessionProgress, currentId } from './session';

const steps = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];

describe('lesson session', () => {
  it('starts at the requested step', () => {
    expect(startSession(steps, 2).index).toBe(2);
    expect(startSession(steps, 99).index).toBe(2);
  });

  it('resolves a right answer and moves on', () => {
    let session = startSession(steps);
    session = recordCheck(session, { correct: true });
    expect(session.resolved).toEqual(['a']);
    session = proceed(session);
    expect(currentId(session)).toBe('b');
  });

  it('re-queues a miss at the end', () => {
    let session = startSession(steps);
    session = recordCheck(session, { correct: false });
    session = proceed(session);
    expect(session.queue).toEqual(['b', 'c', 'a']);
    expect(session.index).toBe(1);
  });

  it('re-queues a miss twice, then lets the lesson end', () => {
    let session = startSession([{ id: 'a' }, { id: 'b' }]);
    session = recordCheck(session, { correct: false });
    session = proceed(session);
    session = recordCheck(session, { correct: false });
    session = proceed(session);
    session = recordCheck(session, { correct: false });
    session = proceed(session);
    expect(session.queue).toEqual(['b', 'a']);
  });

  it('re-queues "I don\'t know" without counting an attempt', () => {
    let session = startSession(steps);
    session = reveal(session, { target: 'بازار', why: 'a market' });
    expect(session.attempts).toEqual({});
    session = proceed(session);
    expect(session.queue[session.queue.length - 1]).toBe('a');
  });

  it('finishes when the queue is done', () => {
    let session = startSession([{ id: 'a' }]);
    session = recordCheck(session, { correct: true });
    session = proceed(session);
    expect(isFinished(session)).toBe(true);
  });

  it('reports progress on unique steps', () => {
    let session = startSession(steps);
    session = recordCheck(session, { correct: true });
    session = proceed(session);
    session = recordCheck(session, { correct: false });
    session = proceed(session);
    expect(sessionProgress(session)).toBeCloseTo(1 / 3);
  });
});
