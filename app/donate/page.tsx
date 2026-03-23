/**
 * Donate Page
 * Route: /donate
 * Team: SUPPORT
 *
 * Utility link (persistent in header).
 * NOTE: Also appears as a section in Get Involved (/get-involved#donate).
 * This page may redirect to /get-involved#donate or serve as a standalone donation page.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support the Utah Independent Living Center with a donation.",
};

export default function DonatePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Donate" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Donate
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Your generous support helps us empower people with disabilities to live independently.
      </p>

      {/* TODO: SUPPORT team - Add donation form/options, impact stats */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Donation page coming soon</p>
        <p className="text-gray-400 mt-2">SUPPORT team: Build donation form and impact info here</p>
      </div>
    </div>
  );
}
