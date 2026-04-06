/**
 * Donate Page
 * Route: /donate
 * Team: SUPPORT
 *
 * Utility link (persistent in header).
 * NOTE: Also appears as a section in Get Involved (/get-involved#donate).
 * This page may redirect to /get-involved#donate or serve as a standalone donation page.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import  Section  from '@/components/shared/Section';
import { DonationWidget } from '@/components/support/DonationWidget';

export const metadata: Metadata = {
  title: "Donate",
  description: "Support the Utah Independent Living Center with a donation.",
};

export default function DonatePage() {
  // The form ID comes from an environment variable so it can differ
  // between staging and production Bonterra accounts.
  const formId = process.env.NEXT_PUBLIC_BONTERRA_FORM_ID || '';

  return (
    <Section background="white">

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Donate" },
        ]}
      />

      <h1 className="mb-4 text-3xl font-bold">Support Our Mission</h1>
      <p className="mb-8 max-w-2xl text-gray-700">
        Your donation helps the Utah Independent Living Center provide essential
        services to people with disabilities in Salt Lake, Tooele, and Summit
        counties. Every gift makes a difference — thank you for your generosity.
      </p>

      {formId ? (
        <DonationWidget formId={formId} />
      ) : (
        <p className="text-gray-600">
          Online donations are temporarily unavailable. Please call{' '}
          <a href="tel:8014665900" className="underline">
            (801) 466-5900
          </a>{' '}
          to make a gift.
        </p>
      )}

      <div className="mt-8 rounded border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
        <p>
          The Utah Independent Living Center is a 501(c)(3) nonprofit
          organization. Your donation is tax-deductible to the extent allowed
          by law.
        </p>
      </div>
    </Section>
  );
}