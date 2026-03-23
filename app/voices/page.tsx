/**
 * Voices & Stories Page
 * Route: /voices
 * Team: ALL
 *
 * NEW page - format TBD. Client noted "One Page ?" - needs discussion.
 * Likely a collection of community stories, testimonials, and voices.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Voices & Stories",
  description: "Hear from the community members served by the Utah Independent Living Center.",
};

export default function VoicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Voices & Stories" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Voices & Stories
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Real stories from the people and communities we serve.
      </p>

      {/* TODO: ALL teams - Build out stories/testimonials page (format TBD) */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Voices & Stories content coming soon</p>
        <p className="text-gray-400 mt-2">Format TBD - community stories and testimonials</p>
      </div>
    </div>
  );
}
