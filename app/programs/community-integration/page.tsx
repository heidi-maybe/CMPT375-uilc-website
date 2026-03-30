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
  title: "Community Integration",
  description: "Learn about UILC&apos;s community integration program.",
};

export default function CommunityIntegrationPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Programs", href: "/programs" },
          { label: "Community Integration" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Community Integration
      </h1>
      <p className="text-lg text-gray-600 mb-8">
       Opportunities are provided for persons with disabilities to participate in recreational and leisure activities in the community. Trips are organized to community activities and events in order for persons with disabilities to interact with people in their community while learning how to use and access community resources.
      </p>
      <h1 className="text-xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Other program activities include:
      </h1>
      <ul className="list-disc ml-8 mb-8 text-lg text-gray-600 space-y-1">
        <li>community outings *</li>
        <li>bowling</li>
        <li>home arts</li>
        <li>walking/fishing</li>
      </ul>
   
        <p className="text-lg text-gray-600 mb-8">
         If you are interested in coming to any of the classes, please contact us. 
         </p>

        <p className="text-lg text-gray-600 mb-8">
        *TRAX If you do NOT have a Paratransit pass, bring money for fare: $2.50 each way (exact change). If you absolutely can&apos;t ride TRAX, please call UILC.
        </p>

    </div>
  );
}
