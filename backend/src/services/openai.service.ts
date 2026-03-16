import OpenAI from 'openai';
import { config } from '../config';
import { InternalError, UnauthorizedError, ForbiddenError, RateLimitError } from '../errors';

const isQuotaOrRateLimitMessage = (msg: string) => {
  const m = msg.toLowerCase();
  return (
    m.includes('quota') ||
    m.includes('insufficient_quota') ||
    m.includes('exceeded your current quota') ||
    m.includes('rate limit')
  );
};

const isRetryable = (err: unknown) =>
  err instanceof OpenAI.APIError &&
  (err.status === 408 || err.status === 409 || err.status === 429 || (err.status ?? 0) >= 500);

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const withRetry = async <T>(fn: () => Promise<T>) => {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === maxAttempts || !isRetryable(err)) throw err;
      const backoff = 250 * Math.pow(2, attempt - 1);
      await sleep(backoff);
    }
  }

  throw new Error('retry failed');
};

class OpenAIService {
  private client: OpenAI;
  private readonly AGENT_INSTRUCTIONS =
    'You are a helpful AI agent inside a minimal fullstack chat app. ' +
    'Answer concisely, ask clarifying questions when needed, and prefer actionable steps.';

  constructor() {
    if (!config.openaiApiKey) {
      throw new InternalError(
        'OPENAI_API_KEY is not configured. Set it in backend/.env (or environment) to enable the AI agent.'
      );
    }
    this.client = new OpenAI({ apiKey: config.openaiApiKey, maxRetries: 0 });
  }

  async chat(message: string): Promise<string> {
    try {
      const response = await withRetry(() =>
        this.client.chat.completions.create({
          model: config.openaiModel,
          messages: [
            { role: 'system', content: this.AGENT_INSTRUCTIONS },
            { role: 'user', content: message },
          ],
        })
      );

      return response.choices[0]?.message?.content ?? '';
    } catch (err) {
      this.handleOpenAIError(err);
    }
  }

  private handleOpenAIError(err: unknown): never {
    if (err instanceof OpenAI.APIError) {
      if (err.status === 429) {
        const hint = isQuotaOrRateLimitMessage(err.message)
          ? 'OpenAI вернул 429: похоже, исчерпана квота/лимит на аккаунте или проекте. Проверь биллинг и лимиты (rate limits).'
          : 'OpenAI вернул 429 (Rate Limit). Подожди и попробуй снова.';

        const retryAfter = (err.headers as any)?.['retry-after'];
        const message = retryAfter ? `${hint} Retry-After: ${retryAfter}s` : hint;
        throw new RateLimitError(message);
      }

      if (err.status === 401) {
        throw new UnauthorizedError('OpenAI: неверный API ключ (401). Проверь OPENAI_API_KEY.');
      }

      if (err.status === 403) {
        throw new ForbiddenError('OpenAI: нет прав/доступ запрещён (403).');
      }

      throw new InternalError(`OpenAI error (${err.status ?? 'unknown'}): ${err.message}`);
    }

    const message = err instanceof Error ? err.message : 'Unknown error';
    throw new InternalError(message);
  }
}

export const openaiService = new OpenAIService();
