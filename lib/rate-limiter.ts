// lib/rate-limiter.ts
// In-memory per-IP rate limiter. Dev/staging only. Resets on server restart.
// 10 submissions per 10 minutes per IP address.

const LIMIT = 10;
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes

// Map from IP → array of submission timestamps within the window
const store = new Map<string, number[]>();

export function checkRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
  retryAfterMs?: number;
} {
  const now = Date.now();
  // Retain only timestamps within the current window
  const window = (store.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);

  if (window.length >= LIMIT) {
    const oldest = window[0];
    const retryAfterMs = WINDOW_MS - (now - oldest);
    store.set(ip, window);
    return { allowed: false, remaining: 0, retryAfterMs };
  }

  window.push(now);
  store.set(ip, window);
  return { allowed: true, remaining: LIMIT - window.length };
}

// Periodically prune IPs with fully-expired windows to avoid memory growth.
// Runs every 15 minutes.
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamps] of store.entries()) {
    const fresh = timestamps.filter((t) => now - t < WINDOW_MS);
    if (fresh.length === 0) {
      store.delete(ip);
    } else {
      store.set(ip, fresh);
    }
  }
}, 15 * 60 * 1000);
