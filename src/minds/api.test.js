import { TextDecoder, TextEncoder } from 'util';
import { streamMindReply, MindsApiError } from './api';

const mockGetAccessToken = jest.fn();
jest.mock('../backend/supabaseClient', () => ({
  backendEnabled: false,
  supabase: null,
  getAccessToken: (...args) => mockGetAccessToken(...args),
}));

global.TextDecoder = TextDecoder;

const sseResponse = (body) => {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(body);
  let sent = false;
  return {
    ok: true,
    status: 200,
    body: {
      getReader: () => ({
        read: async () => {
          if (sent) return { done: true, value: undefined };
          sent = true;
          return { done: false, value: bytes };
        },
      }),
    },
  };
};

const baseArgs = { slug: 'einstein', message: 'hello', history: [] };

beforeEach(() => {
  mockGetAccessToken.mockResolvedValue('fixture-token');
});

afterEach(() => {
  jest.restoreAllMocks();
  delete global.fetch;
});

test('an explicit error event is reported once and never followed by onDone', async () => {
  global.fetch = jest.fn().mockResolvedValue(
    sseResponse('data: {"type":"error","message":"The Mind could not answer just now.","code":"upstream"}\n\n')
  );
  const onError = jest.fn();
  const onDone = jest.fn();
  await streamMindReply(baseArgs, { onError, onDone, onMeta: jest.fn(), onDelta: jest.fn() });
  expect(onError).toHaveBeenCalledTimes(1);
  expect(onError.mock.calls[0][0]).toBeInstanceOf(MindsApiError);
  expect(onError.mock.calls[0][0].message).toMatch(/could not answer/i);
  expect(onDone).not.toHaveBeenCalled();
});

test('a malformed stream with no valid JSON still finishes through onDone once', async () => {
  global.fetch = jest.fn().mockResolvedValue(sseResponse('data: {not json}\n\ndata: {"type":"done"}\n\n'));
  const onDone = jest.fn();
  const onError = jest.fn();
  await streamMindReply(baseArgs, { onDone, onError });
  expect(onDone).toHaveBeenCalledTimes(1);
  expect(onError).not.toHaveBeenCalled();
});

test('a stream that ends with no done and no error is reported as done', async () => {
  global.fetch = jest.fn().mockResolvedValue(sseResponse('data: {"type":"delta","text":"partial"}\n\n'));
  const onDelta = jest.fn();
  const onDone = jest.fn();
  await streamMindReply(baseArgs, { onDelta, onDone });
  expect(onDelta).toHaveBeenCalledWith('partial');
  expect(onDone).toHaveBeenCalledTimes(1);
});

test('an abort during fetch stays silent rather than reporting a network error', async () => {
  const abortError = new Error('aborted');
  abortError.name = 'AbortError';
  global.fetch = jest.fn().mockRejectedValue(abortError);
  const onError = jest.fn();
  await streamMindReply(baseArgs, { onError });
  expect(onError).not.toHaveBeenCalled();
});
