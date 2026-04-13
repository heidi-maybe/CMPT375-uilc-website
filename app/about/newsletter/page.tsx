/**
 * Newsletter Page
 * Route: /about/newsletter
 * Team: LEARN
 *
 * Newsletter signup form and archive of latest issues.
 * CTA: newsletter signup form.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Subscribe to the UILC newsletter and browse past issues.",
};

export default function NewsletterPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Newsletter" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Newsletter
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Stay connected with the latest news, events, and stories from UILC.
      </p>

      {/* TODO: LEARN team - Add newsletter signup form and issue archive */}
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Newsletter content coming soon</p>
        <p className="text-gray-400 mt-2">LEARN team: Add signup form and newsletter archive here</p>
      </div>
    </div>
  );
}
