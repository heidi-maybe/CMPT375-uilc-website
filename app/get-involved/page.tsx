/**
 * Get Involved Page
 * Route: /get-involved
 * Team: SUPPORT
 *
 * NOT a dropdown. Single scrollable page with sections:
 *   - Donate (#donate)
 *   - Volunteer (#volunteer)
 *   - Partner (#partner)
 *   - Advocate (#advocate)
 *
 * NOTE: The utility nav "Donate" link may point to the #donate section here.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Support the Utah Independent Living Center through donations, volunteering, partnerships, and advocacy.",
};

export default function GetInvolvedPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Get Involved" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Get Involved
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        There are many ways to support the Utah Independent Living Center and our community.
      </p>

      {/* TODO: SUPPORT team - Build scrollable sections for:
           - Donate (#donate)
           - Volunteer (#volunteer)
           - Partner (#partner)
           - Advocate (#advocate)
      */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Get Involved content coming soon</p>
        <p className="text-gray-400 mt-2">SUPPORT team: Build donate, volunteer, partner, and advocate sections here</p>
      </div>
    </div>
  );
}
