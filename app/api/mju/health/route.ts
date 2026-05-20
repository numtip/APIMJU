import { NextResponse } from 'next/server';
import { mjuHealthCheck } from '../../../../lib/mju-api';
import { checkStorageHealth } from '../../../../lib/access-requests';
import { logAction } from '../../../../lib/server-logger';

export async function GET() {
  const [upstream, storage] = await Promise.allSettled([
    mjuHealthCheck(),
    checkStorageHealth(),
  ]);

  const upstreamResult = upstream.status === 'fulfilled' ? upstream.value : null;
  const storageResult =
    storage.status === 'fulfilled' ? storage.value : { status: 'corrupt' as const };

  const overallOk = upstreamResult?.ok === true && storageResult.status === 'ok';

  const body = {
    status: overallOk ? 'ok' : 'degraded',
    mode: 'local-json-dev',
    storage: {
      status: storageResult.status,
      ...(storageResult.status === 'ok' && 'count' in storageResult
        ? { count: storageResult.count }
        : {}),
    },
    upstream: upstreamResult?.ok ? 'ok' : 'unavailable',
    ts: new Date().toISOString(),
  };

  logAction('health.check', { storageStatus: storageResult.status, upstreamOk: upstreamResult?.ok ?? false });

  return NextResponse.json(body, {
    status: overallOk ? 200 : 503,
    headers: { 'Cache-Control': 'no-store' },
  });
}
