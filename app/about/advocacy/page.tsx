/**
 * Advocacy Page
 * Route: /about/advocacy
 * Team: LEARN
 *
 * UILC's advocacy efforts for disability rights and accessibility.
 * NOTE: Advocacy also appears in the Programs & Services glossary (HELP team).
 * This page focuses on UILC's broader advocacy mission and initiatives.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Advocacy",
  description: "Learn about UILC's advocacy work for disability rights and accessibility.",
};

export default function AdvocacyPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Advocacy" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Advocacy
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Our advocacy efforts champion disability rights and promote accessibility in our communities.
      </p>

      {/* TODO: LEARN team - Add advocacy content, campaigns, legislative updates */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Advocacy content coming soon</p>
        <p className="text-gray-400 mt-2">LEARN team: Build advocacy content here</p>
      </div>
    </div>
  );
}
