// lib/server-logger.ts
// Minimal structured server-side logger.
// IMPORTANT: Never pass secrets, tokens, passwords, or full PII to this logger.

type SafeMeta = Record<string, string | number | boolean | undefined>;

export function logAction(action: string, meta: SafeMeta = {}): void {
  const entry = {
    ts: new Date().toISOString(),
    action,
    ...meta,
  };
  // console.log is captured by Next.js server output and Vercel logs
  console.log(`[APIMJU] ${JSON.stringify(entry)}`);
}

export function logError(action: string, err: unknown, meta: SafeMeta = {}): void {
  const message =
    err instanceof Error ? err.message : typeof err === 'string' ? err : 'unknown error';
  logAction(`${action}.error`, { error: message, ...meta });
}
