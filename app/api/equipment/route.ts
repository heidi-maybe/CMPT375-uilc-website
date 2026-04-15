// app/api/equipment/route.ts
// Public API route — returns available equipment from Airtable.
// No authentication required for read access.

import { NextResponse } from 'next/server';
import { getAvailableEquipment } from '@/lib/airtable';

export async function GET() {
  try {
    const equipment = await getAvailableEquipment();

    // Cache for 60 seconds to reduce Airtable API calls.
    // stale-while-revalidate serves cached data while fetching fresh data in the background.
    return NextResponse.json(equipment, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=120',
      },
    });
  } catch (error) {
    console.error('[API /equipment] Unexpected error:', error);

    // Return a generic message — never leak internal error details to the client
    return NextResponse.json(
      { error: 'Unable to load equipment. Please try again later.' },
      { status: 500 }
    );
  }
}