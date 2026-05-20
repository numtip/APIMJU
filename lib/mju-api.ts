/* Server-side adapter for MJU API
   - Uses environment variables: MJU_API_BASE_URL, MJU_API_TOKEN
   - Adds timeout (AbortController) and basic error mapping
   - Do NOT expose token to clients
*/

export async function mjuFetch<T = any>(path: string, options?: RequestInit & { timeoutMs?: number }): Promise<T> {
  const base = process.env.MJU_API_BASE_URL;
  const token = process.env.MJU_API_TOKEN;

  if (!base) throw new Error('MJU_API_BASE_URL is not set');
  if (!token) throw new Error('MJU_API_TOKEN is not set');

  const url = new URL(path, base).toString();

  const controller = new AbortController();
  const timeout = options?.timeoutMs ?? 5000;
  const timer = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${token}`,
        ...(options?.headers as Record<string, string> | undefined),
      },
      signal: controller.signal,
    });

    const text = await res.text();
    let data: any = undefined;
    try {
      data = text ? JSON.parse(text) : null;
    } catch (_e) {
      data = text;
    }

    if (!res.ok) {
      const err: any = new Error('MJU API responded with error');
      err.status = res.status;
      err.body = data;
      throw err;
    }

    return data as T;
  } catch (err) {
    if ((err as any)?.name === 'AbortError') {
      const timeoutErr: any = new Error('MJU API request timed out');
      timeoutErr.status = 504;
      throw timeoutErr;
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

// Lightweight helper: health check wrapper
export async function mjuHealthCheck() {
  try {
    const data = await mjuFetch<any>('/', { method: 'GET' });
    return { ok: true, status: 200, body: data };
  } catch (err: any) {
    return { ok: false, status: err?.status ?? 502, body: err?.body ?? err?.message };
  }
}
