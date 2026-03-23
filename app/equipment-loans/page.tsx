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
  title: "Equipment Loans",
  description: "Learn about UILC's assistive equipment loan program.",
};

export default function EquipmentLoansPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Equipment Loans" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Equipment Loans
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        UILC provides assistive equipment loans to help individuals with disabilities
        maintain their independence.
      </p>

      {/* TODO: HELP team - Add equipment catalog, loan process info, request form */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Equipment Loans content coming soon</p>
        <p className="text-gray-400 mt-2">HELP team: Build equipment catalog and loan info here</p>
      </div>
    </div>
  );
}
