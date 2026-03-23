/**
 * Our Team Page
 * Route: /about/team
 * Team: LEARN
 *
 * Staff bios, photos, and roles.
 * TODO: Build out with staff member cards, photos, and role descriptions.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the dedicated staff of the Utah Independent Living Center.",
};

export default function TeamPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Team" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Our Team
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Meet the dedicated staff who make our work possible every day.
      </p>

      {/* TODO: LEARN team - Add staff member cards with photos, names, titles, and bios */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Team content coming soon</p>
        <p className="text-gray-400 mt-2">LEARN team: Build staff member cards here</p>
      </div>
    </div>
  );
}
