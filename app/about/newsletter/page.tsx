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
import Button from "@/components/shared/Button";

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

      <h1 className="text-4xl font-bold text-[var(--color-gray-900)] mt-6 mb-2">
        Newsletter
      </h1>
      <hr className="border-t-2 border-[var(--color-primary)] w-64 mb-8" />

      {/* Preview Section */}
      <div className="flex flex-col items-center text-center py-8 border border-gray-200 rounded-lg mb-12">
        <img
          src="/images/current-logo.png"
          alt="Utah Independent Living Center logo"
          className="h-16 mb-4"
        />
        <div className="flex items-center gap-6 mb-6">
          <Button variant="primary">Preview of Latest Issue</Button>
          <span className="text-gray-500 text-sm">Q1 2025</span>
        </div>
        <h2 className="text-2xl font-bold text-[var(--color-gray-900)] mb-2">
          Welcome to the UILC newsletter!
        </h2>
        <p className="text-gray-600 mb-6 max-w-lg">
          Stay updated with UILC news, community events, resources, and program updates.
        </p>
        <Button variant="primary">Subscribe</Button>
      </div>

      {/* Archive Section */}
      <div>
        <h2 className="text-2xl font-bold text-[var(--color-gray-900)] mb-2">
          Archive of Latest Issues
        </h2>
        <hr className="border-t-2 border-[var(--color-secondary)] w-64 mb-6" />
        <ul className="space-y-2 list-disc list-inside text-[var(--color-primary)]">
          <li><a href="#" className="hover:underline">Link to past issue</a></li>
          <li><a href="#" className="hover:underline">Link to past issue</a></li>
          <li><a href="#" className="hover:underline">Link to past issue</a></li>
        </ul>
      </div>
    </div>
  );
}
