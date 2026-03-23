/**
 * Contact Us Page
 * Route: /contact
 * Team: ALL
 *
 * Utility link (persistent in header).
 * Phone, email, location, hours.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the Utah Independent Living Center.",
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Contact Us" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Contact Us
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        We&apos;d love to hear from you. Reach out by phone, email, or visit us in person.
      </p>

      {/* TODO: ALL teams - Add contact form, phone, email, location map, hours */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Contact page coming soon</p>
        <p className="text-gray-400 mt-2">Add phone, email, location, and hours here</p>
      </div>
    </div>
  );
}
