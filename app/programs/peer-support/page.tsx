/**
 * Peer Support Program Page
 * Route: /programs/peer-support
 * Team: HELP
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Peer Support",
  description: "Learn about UILC's peer support programs.",
};

export default function PeerSupportPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Programs", href: "/programs" },
          { label: "Peer Support" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Peer Support
      </h1>

      <h2 className="text-xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        What do we provide?
      </h2>
      <p className="text-lg text-[var(--color-gray-600)] mb-8">Training in skills such as:</p>
      <ul className="list-disc ml-8 mb-8 text-lg text-[var(--color-gray-600)] space-y-1">
        <li>Life skills</li>
        <li>Bus Training</li>
        <li>Cooking Skills</li>
        <li>Budgeting</li>
        <li>One-On-One training</li>
        <li>Resource Navigation</li>
      </ul>
      <p className="text-lg text-[var(--color-gray-600)] mb-8">We also provide help finding resources and navigating applications for:</p>
      <ul className="list-disc ml-8 mb-8 text-lg text-[var(--color-gray-600)] space-y-1">
        <li>Housing</li>
        <li>Assistive Technology</li>
        <li>Transition Services</li>
      </ul>
    </div>
  );
}
