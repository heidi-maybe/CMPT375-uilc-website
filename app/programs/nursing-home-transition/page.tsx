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
  title: "Nursing Home Transition",
  description: "Learn about UILC's nursing home transition program.",
};

export default function NursingHomeTransitionPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Programs", href: "/programs" },
          { label: "Nursing Home Transition" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Nursing Home Transition
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        This program provides services to people living in nursing homes who want to move out into the community. Services available also help divert individuals living in the community from having to enter a nursing home. The program identifies the needs of participants, helping them make the transition and connects them to appropriate agencies and support systems in the community.
      </p>

      {/* TODO: HELP team - Add equipment catalog, loan process info, request form */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Nursing Home Transition content coming soon</p>
        <p className="text-gray-400 mt-2">HELP team: Build equipment catalog and loan info here</p>
      </div>
    </div>
  );
}
