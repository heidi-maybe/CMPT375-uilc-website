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
import Image from "next/image";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Subscribe to the UILC newsletter and browse past issues.",
};

export default function NewsletterPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Newsletter" },
          ]}
        />
      </div>
      <header className="w-full max-w-[65%] h-auto border-b-[5px] border-[var(--color-primary-dark)] pb-2">
          <h1 className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-4xl md:text-5xl font-black text-[var(--color-gray-900)] inline-block">
            Newsletter
          </h1>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center text-center py-8 border border-[var(--color-gray-200)] rounded-lg mb-12">
          <Image
            src="/images/current-logo.png"
            alt="Utah Independent Living Center logo"
            width={51}
            height={64}
            className="mb-4"
          />
          <div className="flex items-center gap-6 mb-6">
            <Button variant="primary">Preview of Latest Issue</Button>
            <span className="text-[var(--color-gray-500)] text-sm">Q1 2025</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
            Welcome to the UILC newsletter!
          </h2>
          <p className="text-[var(--color-gray-900)] leading-relaxed py-4">
            Stay updated with UILC news, community events, resources, and program updates.
          </p>
          <Button variant="primary">Subscribe</Button>
        </div>

        <div>
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
              Archive of Latest Issues
            </h2>
          </header>
          <ul className="space-y-2 list-disc list-inside text-[var(--color-primary)]">
            <li><a href="#" className="hover:underline">Link to past issue</a></li>
            <li><a href="#" className="hover:underline">Link to past issue</a></li>
            <li><a href="#" className="hover:underline">Link to past issue</a></li>
          </ul>
        </div>
      </div>
    </>
  );
}
