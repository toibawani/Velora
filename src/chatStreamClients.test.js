/**
 * A reply that ends in an error must not also be reported as finished: the
 * screens treat "done" as a good answer and record it.
 */
import { streamMindReply } from './minds/api';
import { streamLanguageReply } from './languages/api';

jest.mock('./backend/supabaseClient', () => ({ getAccessToken: jest.fn() }));

const { getAccessToken } = require('./backend/supabaseClient');

const errorStream = () => {
  const chunks = [new Uint8Array([1])];
  return {
    ok: true,
    body: { getReader: () => ({ read: async () => (chunks.length ? { value: chunks.pop() } : { done: true }) }) },
  };
};

const originalFetch = global.fetch;
const originalDecoder = global.TextDecoder;

beforeEach(() => {
  getAccessToken.mockResolvedValue('token');
  global.fetch = jest.fn(async () => errorStream());
  global.TextDecoder = class {
    decode() {
      return 'data: {"type":"error","message":"no"}\n\n';
    }
  };
});

afterEach(() => {
  global.fetch = originalFetch;
  global.TextDecoder = originalDecoder;
});

test.each([
  ['Minds', streamMindReply, { slug: 'plato', message: 'hi' }],
  ['Languages', streamLanguageReply, { language: 'Persian', level: 'A0', message: 'hi' }],
])('%s: an error event is not followed by done', async (_name, stream, request) => {
  const onDone = jest.fn();
  const onError = jest.fn();
  await stream(request, { onDone, onError });
  expect(onError).toHaveBeenCalledTimes(1);
  expect(onDone).not.toHaveBeenCalled();
});
