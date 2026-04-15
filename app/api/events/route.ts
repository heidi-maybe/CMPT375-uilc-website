// app/api/events/route.ts

import { NextResponse } from "next/server";
import { getUpcomingEvents } from "@/lib/google-calendar";

export async function GET() {
  try {
    const events = await getUpcomingEvents();
    return NextResponse.json(events);
  } catch (error) {
    console.error("Failed to fetch calendar events:", error);
    return NextResponse.json(
      { error: "Failed to fetch events" },
      { status: 500 }
    );
  }
}
