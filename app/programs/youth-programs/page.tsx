/**
 * Equipment Loans Page
 * Route: /equipment-loans
 * Team: HELP
 *
 * Utility link (persistent in header).
 * NOTE: Also appears in Programs & Services glossary (/programs#assistive-equipment-loans).
 * This may serve as a shortcut to that section or a standalone page.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Youth Programs",
  description: "Learn about UILC's youth programs.",
};

export default function YouthProgramsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Programs", href: "/programs" },
          { label: "Youth Programs" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Youth Programs
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Assists students with disabilities ages 14 to 22 gain independent living skills for successful transition from high school to community participation.
      </p>
        <p className="text-lg text-gray-600 mb-4">
            Some topics this program teaches are:
        </p>
        <ul className="list-disc ml-8 mb-8 text-lg text-gray-600 space-y-1">
            <li>Life skills</li>
            <li>Money and time management</li>
            <li>Dating and shopping</li>
            <li>How to look for and maintain a job</li>
            <li>Community safety</li>
            <li>Completing forms for jobs</li>
            <li>General hygiene</li>
            <li>Riding the bus, trax, and reading bus schedules</li>
        </ul>
        <p className="text-lg text-gray-600">
        These skills are taught on location in high school classrooms and post-high school classrooms.        </p>
    </div>
  );
}

       
