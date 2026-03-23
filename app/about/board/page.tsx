/**
 * Board of Directors Page
 * Route: /about/board
 * Team: LEARN
 *
 * Board member bios and roles.
 * TODO: Build out with board member profiles.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Board of Directors",
  description: "Meet the Board of Directors of the Utah Independent Living Center.",
};

export default function BoardPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Board of Directors" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Board of Directors
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Our board members guide the strategic direction of UILC.
      </p>

      {/* TODO: LEARN team - Add board member profiles with names, titles, and bios */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Board of Directors content coming soon</p>
        <p className="text-gray-400 mt-2">LEARN team: Build board member profiles here</p>
      </div>
    </div>
  );
}
