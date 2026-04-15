// app/calendar/EventList.tsx
"use client";

import { useState } from "react";

type FilterOption = "all" | "slc" | "tooele";

const CALENDAR_IDS = {
  slc: "uilc@uilc.org",
  tooele:
    "c_fpbmd6q9n2rnnr0o1ujv8425to@group.calendar.google.com",
};

// Google Calendar embed colors (hex without #)
const CALENDAR_COLORS = {
  slc: "0B8043",
  tooele: "7986CB",
};

const FILTER_LABELS: Record<FilterOption, string> = {
  all: "All Locations",
  slc: "Salt Lake City",
  tooele: "Tooele",
};

function buildEmbedUrl(filter: FilterOption): string {
  const base = "https://calendar.google.com/calendar/embed";
  const params = new URLSearchParams();

  params.set("ctz", "America/Denver");
  params.set("showTitle", "0");
  params.set("showPrint", "0");
  params.set("showCalendars", "0");
  params.set("showTz", "0");

  if (filter === "all" || filter === "slc") {
    params.append("src", CALENDAR_IDS.slc);
    params.append("color", `#${CALENDAR_COLORS.slc}`);
  }
  if (filter === "all" || filter === "tooele") {
    params.append("src", CALENDAR_IDS.tooele);
    params.append("color", `#${CALENDAR_COLORS.tooele}`);
  }

  return `${base}?${params.toString()}`;
}

export default function EventList() {
  const [filter, setFilter] = useState<FilterOption>("all");

  return (
    <div>
      {/* Location filter toggle */}
      <div
        className="flex flex-wrap gap-2 mb-6"
        role="group"
        aria-label="Filter events by location"
      >
        {(Object.keys(FILTER_LABELS) as FilterOption[]).map((option) => (
          <button
            key={option}
            onClick={() => setFilter(option)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filter === option
                ? "bg-[var(--color-primary)] text-white"
                : "bg-[var(--color-gray-100)] text-[var(--color-gray-700)] hover:bg-[var(--color-gray-200)]"
            }`}
            aria-pressed={filter === option}
          >
            {FILTER_LABELS[option]}
          </button>
        ))}
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-4 text-sm text-[var(--color-gray-600)]">
        {(filter === "all" || filter === "slc") && (
          <div className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ backgroundColor: `#${CALENDAR_COLORS.slc}` }}
            />
            Salt Lake City
          </div>
        )}
        {(filter === "all" || filter === "tooele") && (
          <div className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ backgroundColor: `#${CALENDAR_COLORS.tooele}` }}
            />
            Tooele
          </div>
        )}
      </div>

      {/* Google Calendar embed */}
      <div className="w-full rounded-lg overflow-hidden border border-[var(--color-gray-200)]">
        <iframe
          key={filter}
          src={buildEmbedUrl(filter)}
          className="w-full border-0"
          height="600"
          title="UILC Events Calendar"
        />
      </div>
    </div>
  );
}
