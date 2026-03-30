/**
 * Programs & Services Page
 * Route: /programs
 * Team: HELP
 *
 * NOT a dropdown. Glossary/directory pattern with search bar + alpha sidebar.
 * Contains scroll-to anchors for each program/service:
 *   - Advocacy (#advocacy)---
 *   - Advocacy and Rights (#advocacy-and-rights)
 *   - Assistive Equipment Loans (#assistive-equipment-loans)
 *   - Assistive Technology (#assistive-technology)
 *   - Benefits & Info Counseling (#benefits-info-counseling)
 *   - Classes & Community Outings (#classes-community-outings)
 *   - Community Integration (#community-integration)---
 *   - Deaf & ASL Services (#deaf-asl-services)---
 *   - Housing Assistance (#housing-assistance)---
 *   - Independent Living Training (#independent-living-training)---
 *   - Nursing Home Transition (#nursing-home-transition) ---
 *   - Peer Support (#peer-support) ---
 *   - Youth Programs (#youth-programs)---
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Programs & Services",
  description: "Explore UILC's programs and services for people with disabilities.",
};

export default function ProgramsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Programs & Services" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Programs & Services
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Explore the full range of programs and services UILC offers to support
        independent living.
      </p>

      {/* TODO: HELP team - Build glossary/directory pattern with:
           - Search bar for filtering programs
           - Alphabetical sidebar navigation
           - Scroll-to anchor sections for each program (see anchor IDs in file header)
      */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Programs & Services directory coming soon</p>
        <p className="text-gray-400 mt-2">HELP team: Build glossary with search bar and alpha sidebar here</p>
      </div>
    </div>
  );
}
