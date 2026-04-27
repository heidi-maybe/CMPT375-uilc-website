// TEMPORARY debug route — delete after diagnosing the empty equipment page.
// Surfaces the same Airtable call the page makes, with the actual error
// instead of silently returning [].

import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME || 'Equipment';

  const env = {
    apiKeyLength: apiKey?.length ?? 0,
    apiKeyPrefix: apiKey ? apiKey.slice(0, 4) : null,
    baseIdLength: baseId?.length ?? 0,
    baseIdPrefix: baseId ? baseId.slice(0, 4) : null,
    tableName,
    nodeVersion: process.version,
  };

  if (!apiKey || !baseId) {
    return NextResponse.json({ stage: 'missing-env', env }, { status: 500 });
  }

  const url = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}?maxRecords=2`;

  try {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${apiKey}` },
      cache: 'no-store',
    });
    const bodyText = await res.text();
    return NextResponse.json({
      stage: 'fetched',
      env,
      status: res.status,
      bodyLength: bodyText.length,
      bodyPreview: bodyText.slice(0, 600),
    });
  } catch (error) {
    return NextResponse.json({
      stage: 'fetch-threw',
      env,
      errorName: (error as Error).name,
      errorMessage: (error as Error).message,
      errorStack: (error as Error).stack?.slice(0, 1000),
    }, { status: 500 });
  }
}
