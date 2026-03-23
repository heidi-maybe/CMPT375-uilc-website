/**
 * Calendar Page
 * Route: /calendar
 * Team: HELP
 *
 * Utility link (persistent in header with icon).
 * Events, classes, community outings.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Calendar",
  description: "View upcoming events, classes, and community outings at UILC.",
};

export default function CalendarPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Calendar" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Calendar
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Upcoming events, classes, and community outings.
      </p>

      {/* TODO: HELP team - Add event calendar, class schedule, community outings */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Calendar coming soon</p>
        <p className="text-gray-400 mt-2">HELP team: Build event calendar here</p>
      </div>
    </div>
  );
}
