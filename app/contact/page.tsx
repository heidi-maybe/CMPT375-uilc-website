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
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Contact Us" },
          ]}
        />
      </div>
      <section>
        <header className="w-full max-w-[65%] border-b-[5px] border-[var(--color-primary-dark)] pb-2 mt-8 mb-12">
          <h1 className="sm:px-6 lg:px-8 text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
            Contact Us
          </h1>
        </header>

      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {/* Main Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Left Column: Contact Details (4/12 width) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[var(--color-gray-900)] text-xl">
                We&apos;d love to hear from you. Reach out by phone, email, or visit us in person.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-[var(--color-gray-900)] mb-4">
              Main Office:
            </h2>
            {/* Use your shared ContactInfo component here */}
            <div className="bg-white p-6 rounded-xl border border-[var(--color-gray-200)] shadow-sm">
              <ContactInfo
                hours="Monday-Friday, 9:00AM - 4:00PM" />
            </div>

            <h2 className="text-2xl font-bold text-[var(--color-gray-900)] mb-4">
              Tooele Office:
            </h2>

            <div className="bg-white p-6 rounded-xl border border-[var(--color-gray-200)] shadow-sm">
              <ContactInfo
                address="52 North Main Street, Tooele, Utah 84074"
                phone="(435) 843-7353"
                fax="(435) 843-7359"
                hours="Monday-Friday, 8:00AM - 4:00PM" />
            </div>
          </div>

          {/* Right Column: The Form (7/12 width) */}
          <div className="lg:col-span-7 bg-blue-50 p-8 rounded-xl border border-[var(--color-gray-200)]">
            <h3 className="text-2xl font-bold text-[var(--color-gray-900)] mb-6">
              Send an Inquiry
            </h3>
            <p className="text-200 font-semibold text-[var(--color-gray-900)] mb-6">Typical response time: within 1-2 business days.</p>
            <ContactForm />
          </div>
        </div>
      </div>


    </>
  );
}
