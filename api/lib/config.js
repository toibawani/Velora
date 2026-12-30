/**
 * Velora Minds — the one place provider, model and limits are decided.
 *
 * Everything here is server-side. No value in this file may be exposed to the
 * browser, prefixed with REACT_APP_/VITE_/NEXT_PUBLIC_, or logged.
 *
 * Provider and model can be overridden by environment, but the defaults are
 * the contract: if nobody configures anything, Minds talks to Anthropic's
 * claude-sonnet-5-5 and nothing else changes.
 *
 *   MINDS_PROVIDER     anthropic | openai        default anthropic
 *   MINDS_MODEL        any model id              default claude-sonnet-5-5
 *   ANTHROPIC_MODEL    legacy alias for MINDS_MODEL (kept for old deploys)
 *   ANTHROPIC_API_KEY  required for anthropic
 *   OPENAI_API_KEY     required for openai
 *   MINDS_BASE_URL     override for an OpenAI-compatible gateway
 *   MINDS_MAX_TOKENS   reply cap, hard maximum below
 *   MINDS_SUMMARY_TOKENS cap for the rolling-summary call
 */

const HARD_MAX_OUTPUT_TOKENS = 1600;
const DEFAULT_MAX_OUTPUT_TOKENS = 1100;

const PROVIDERS = {
  anthropic: {
    keyEnv: 'ANTHROPIC_API_KEY',
    defaultBaseUrl: 'https://api.anthropic.com',
    defaultModel: 'claude-sonnet-5-5',
  },
  openai: {
    keyEnv: 'OPENAI_API_KEY',
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'openai/gpt-oss-120b',
  },
};

function positiveInt(value, fallback, max) {
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return fallback;
  return Math.min(Math.floor(n), max);
}

function providerName() {
  const requested = String(process.env.MINDS_PROVIDER || 'anthropic').trim().toLowerCase();
  return PROVIDERS[requested] ? requested : 'anthropic';
}

function getConfig() {
  const provider = providerName();
  const entry = PROVIDERS[provider];
  const model =
    String(process.env.MINDS_MODEL || process.env.ANTHROPIC_MODEL || '').trim() ||
    entry.defaultModel;

  return {
    provider,
    model,
    baseUrl: String(process.env.MINDS_BASE_URL || entry.defaultBaseUrl).replace(/\/+$/, ''),
    // Trim whitespace: a key pasted with a trailing space is otherwise sent
    // in the Authorization header and refused as invalid.
    apiKey: String(process.env[entry.keyEnv] || '').trim(),
    keyEnv: entry.keyEnv,
    // OpenAI-compatible gateways here are Groq's free tier: 8,000 tokens per
    // minute for the whole request, input plus output. A shorter default reply
    // leaves room for the prompt; MINDS_MAX_TOKENS still overrides.
    maxOutputTokens: positiveInt(
      process.env.MINDS_MAX_TOKENS,
      provider === 'openai' ? 800 : DEFAULT_MAX_OUTPUT_TOKENS,
      HARD_MAX_OUTPUT_TOKENS
    ),
    // Groq's free tier counts input and output against one small per-minute
    // budget, so the summary is kept shorter there.
    summaryTokens: positiveInt(process.env.MINDS_SUMMARY_TOKENS, provider === 'openai' ? 220 : 400, 500),
  };
}

/** True when the selected provider has a key. Never returns the key itself. */
function isConfigured() {
  return Boolean(getConfig().apiKey);
}

module.exports = {
  getConfig,
  isConfigured,
  HARD_MAX_OUTPUT_TOKENS,
  DEFAULT_MAX_OUTPUT_TOKENS,
  PROVIDERS,
};
