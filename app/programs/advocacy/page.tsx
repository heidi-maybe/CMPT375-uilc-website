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
  title: "Advocacy",
  description: "Learn about UILC&apos;s advocacy program.",
};

export default function AdvocacyPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Programs", href: "/programs" },
          { label: "Advocacy" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Advocacy
      </h1>
      <p className="text-lg text-gray-600 mb-8">
       Advocacy is central to Utah Center for Independent Living&apos;s mission. UILC offers both individual, group, and systems advocacy. Individual advocacy is assisting an individual with a disability to protect his or her rights or to fight for the needed resources. Systems advocacy advances civil rights and equals access for all persons with disabilities on the local, state, and federal levels
      </p>
      <p className="text-lg text-gray-600 mb-8">
       <strong className="text-gray-900">Individual Advocacy</strong> is done by teaching the individual self-advocacy skills. Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations
       </p>
      <p className="text-lg text-gray-600 mb-8">
       <strong className="text-gray-900">Systems Advocacy</strong> is done when UILC works for a positive change in the community. Through public awarness acitivites, UILC works to promote and affect changes on the local, state, and federal level.
       </p>


    </div>
  );
}
