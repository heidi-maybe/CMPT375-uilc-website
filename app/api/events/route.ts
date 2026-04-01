// app/api/events/route.ts
// Public API route — returns upcoming events from Google Calendar.

import { NextResponse } from 'next/server';
import { getUpcomingEvents } from '@/lib/google-calendar';

export async function GET() {
    try {
        const events = await getUpcomingEvents();

        return NextResponse.json(events, {
            headers: {
                // Cache at the CDN level for 5 minutes
                'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600',
            },
        });
    } catch (error) {
        console.error('[API /events] Error:', error);
        return NextResponse.json(
            { error: 'Unable to load events. Please try again later.' },
            { status: 500 }
        );
    }
}
