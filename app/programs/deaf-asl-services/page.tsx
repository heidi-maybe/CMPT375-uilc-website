/**
 * Deaf ASL Services Page
 * Route: /deaf-asl-services
 * Team: HELP
 *
 * Utility link (persistent in header).
 * NOTE: Also appears in Programs & Services glossary (/programs#deaf-asl-services).
 * This may serve as a shortcut to that section or a standalone page.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Deaf ASL Services",
  description: "Learn about UILC's deaf and ASL services.",
};

export default function DeafASLServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Programs", href: "/programs" },
          { label: "Deaf ASL Services" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Deaf ASL Services
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Services for folks who are deaf or hard of hearing, including ASL services.
      </p>

      {/* TODO: HELP team - Add equipment catalog, loan process info, request form */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Deaf ASL Services content coming soon</p>
        <p className="text-gray-400 mt-2">HELP team: Build page here</p>
      </div>
    </div>
  );
}
