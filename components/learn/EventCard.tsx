// components/learn/EventCard.tsx
'use client';

// Displays a single calendar event. Uses the shared Card component.
// Formats dates in a human-readable way for the UILC audience.

import Card from '@/components/shared/Card';
import Badge from '@/components/shared/Badge';
import type { CalendarEvent, CalendarSource } from '@/lib/google-calendar';

interface EventCardProps {
    event: CalendarEvent;
}

const SOURCE_LABELS: Record<CalendarSource, string> = {
    slc: 'SLC',
    tooele: 'Tooele',
};

// Detects all-day events: Google Calendar uses date-only strings (no "T") for all-day events.
function isAllDayEvent(dateStr: string): boolean {
    return !!dateStr && !dateStr.includes('T');
}

function formatEventDate(isoString: string, allDay: boolean): string {
    if (!isoString) return 'Date TBD';

    const date = new Date(isoString);

    if (allDay) {
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    }

    return date.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
}

function formatTimeRange(start: string, end: string, allDay: boolean): string {
    if (allDay) return 'All Day';

    const startTime = new Date(start).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
    });
    const endTime = new Date(end).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
    });

    return `${startTime} – ${endTime}`;
}

export function EventCard({ event }: EventCardProps) {
    const allDay = isAllDayEvent(event.start);

    return (
        <Card variant="bordered" className="flex flex-col gap-3 p-5">
            <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-semibold">{event.title}</h3>
                <div className="flex gap-1.5">
                    {allDay && <Badge variant="default">All Day</Badge>}
                    <Badge variant={event.source === 'slc' ? 'primary' : 'secondary'}>
                        {SOURCE_LABELS[event.source]}
                    </Badge>
                </div>
            </div>

            <div className="flex flex-col gap-1 text-sm text-gray-600">
                <p>
                    <strong>Date:</strong>{' '}
                    {formatEventDate(event.start, allDay)}
                </p>
                <p>
                    <strong>Time:</strong>{' '}
                    {formatTimeRange(event.start, event.end, allDay)}
                </p>
                {event.location && (
                    <p>
                        <strong>Location:</strong> {event.location}
                    </p>
                )}
            </div>

            {event.description && (
                <p className="text-sm text-gray-700">{event.description}</p>
            )}
        </Card>
    );
}
