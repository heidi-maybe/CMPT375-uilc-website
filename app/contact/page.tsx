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
import ContactForm from "@/components/learn/ContactForm";
import ContactInfo from "@/components/shared/ContactInfo";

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


      {/* Main Contact Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left Column: Contact Details (4/12 width) */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-4">
              Get in Touch
            </h2>
            <p className="text-[var(--color-gray-600)]">
              Have questions about our services in Salt Lake, Tooele, or Summit counties?
              Reach out and our team will get back to you shortly.
            </p>
          </div>

          {/* Use your shared ContactInfo component here */}
          <div className="bg-white p-6 rounded-xl border border-[var(--color-gray-200)] shadow-sm">
            <ContactInfo />
          </div>

          {/* Optional: Add a small note about response times */}
          <p className="text-sm text-[var(--color-gray-500)] italic">
            Typical response time: Within 1-2 business days.
          </p>
        </div>

        {/* Right Column: The Form (7/12 width) */}
        <div className="lg:col-span-7 bg-[var(--color-gray-50)] p-8 rounded-xl border border-[var(--color-gray-200)]">
          <h3 className="text-xl font-semibold text-[var(--color-gray-900)] mb-6">
            Send an Inquiry
          </h3>
          <ContactForm />
        </div>

      </div>

    </div>
  );
}
