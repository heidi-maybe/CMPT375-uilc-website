// components/learn/EventCard.tsx
'use client';

// Displays a single calendar event. Uses the shared Card component.
// Formats dates in a human-readable way for the UILC audience.

import Card from '@/components/shared/Card';
import Badge from '@/components/shared/Badge';
import type { CalendarEvent } from '@/lib/google-calendar';

interface EventCardProps {
    event: CalendarEvent;
}

// Formats an ISO date string into a readable format.
// Example: "Saturday, April 5, 2026 at 10:00 AM"
function formatEventDate(isoString: string, isAllDay: boolean): string {
    if (!isoString) return 'Date TBD';

    const date = new Date(isoString);

    if (isAllDay) {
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

// Formats a time range like "10:00 AM – 12:00 PM"
function formatTimeRange(start: string, end: string, isAllDay: boolean): string {
    if (isAllDay) return 'All Day';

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
    return (
        <Card variant="bordered" className="flex flex-col gap-3 p-5">
            <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-semibold">{event.title}</h3>
                {event.isAllDay && <Badge variant="default">All Day</Badge>}
            </div>

            <div className="flex flex-col gap-1 text-sm text-gray-600">
                <p>
                    <strong>Date:</strong>{' '}
                    {formatEventDate(event.startDateTime, event.isAllDay)}
                </p>
                <p>
                    <strong>Time:</strong>{' '}
                    {formatTimeRange(event.startDateTime, event.endDateTime, event.isAllDay)}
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
