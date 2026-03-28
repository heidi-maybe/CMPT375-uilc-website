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
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Advocacy" },
          ]}
        />
      </div>
      
      <div className="w-full max-w-[65%] h-auto relative border-b-[5px] border-[var(--color-primary-dark)] pb-2">
        <h1 className="max-w-[986px] mx-auto px-4 sm:px-6 lg:px-8 text-4xl md:text-5xl font-black text-black">
          Advocacy
        </h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-lg text-gray-600 mb-8">
          Our advocacy efforts champion disability rights and promote accessibility in our communities.
        </p>
      </div>
    </>
  );
}
