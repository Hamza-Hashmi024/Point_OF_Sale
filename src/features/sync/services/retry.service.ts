const BASE_RETRY_DELAY_MS = 30_000;
const MAX_RETRY_DELAY_MS = 15 * 60_000;

export function getNextRetryAt(attempts: number, now = new Date()) {
  const delay = Math.min(
    BASE_RETRY_DELAY_MS * 2 ** Math.max(0, attempts - 1),
    MAX_RETRY_DELAY_MS,
  );

  return new Date(now.getTime() + delay).toISOString();
}

export function canRetry(attempts: number, maxAttempts: number) {
  return attempts < maxAttempts;
}
