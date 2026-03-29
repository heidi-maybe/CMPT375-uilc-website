/**
 * Get Involved Page
 * Route: /get-involved
 * Team: SUPPORT
 *
 * NOT a dropdown. Single scrollable page with sections:
 *   - Donate (#donate)
 *   - Volunteer (#volunteer)
 *   - Partner (#partner)
 *   - Advocate (#advocate)
 *
 * NOTE: The utility nav "Donate" link may point to the #donate section here.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import LinkButton from "@/components/shared/LinkButton";
import Card from "@/components/shared/Card"
import Image from 'next/image';

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Support the Utah Independent Living Center through donations, volunteering, partnerships, and advocacy.",
};

export default function GetInvolvedPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Get Involved" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Get Involved
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        There are many ways to support the Utah Independent Living Center and our community.
      </p>

      {/* ── DONATE ───────────────────────────────────────────────────────────
           TODO: teammate — fill this section out
      ──────────────────────────────────────────────────────────────────────── */}
      <section id="donate" className="scroll-mt-20 py-12 border-b border-[var(--color-gray-200)]">
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2 ">
          Donate
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-6" />
        <video className="bg-black w-full"></video>
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mt-6 mb-2">
          Specific Donations
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-secondary-light)] mb-6" />
        <div className="inline flex">
          <div className="flex flex-wrap gap-6">
            <div><Image src="" alt="donation1" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px] p-0"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
            <div><Image src="" alt="donation2" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
            <div><Image src="" alt="donation3" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
            <div><Image src="" alt="donation4" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
            <div><Image src="" alt="donation5" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
            <div><Image src="" alt="donation6" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>

          </div>
        </div>
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mt-6 mb-2">
          General Donations
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-secondary-light)] mb-6" />
          <div className="flex flex-wrap gap-6">
            <div><img className="bg-[var(--color-primary-dark)] h-50 w-full"></img><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
          </div>

      </section>

      {/* ── VOLUNTEER ────────────────────────────────────────────────────────
           TODO: teammate — fill this section out
      ──────────────────────────────────────────────────────────────────────── */}
      <section id="volunteer" className="scroll-mt-20 py-12 border-b border-[var(--color-gray-200)]">
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Volunteer
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-6" />
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <p className="text-gray-500 text-lg font-medium">Volunteer content coming soon</p>
          <p className="text-gray-400 mt-2">SUPPORT team: Build the volunteer section here</p>
        </div>
      </section>

      {/* ── PARTNER ──────────────────────────────────────────────────────────
           TODO: teammate — fill this section out
      ──────────────────────────────────────────────────────────────────────── */}
      <section id="partner" className="scroll-mt-20 py-12 border-b border-[var(--color-gray-200)]">
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Partner
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-6" />
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
          <p className="text-gray-500 text-lg font-medium">Partner content coming soon</p>
          <p className="text-gray-400 mt-2">SUPPORT team: Build the partner section here</p>
        </div>
      </section>

      {/* ── ADVOCATE — Evan's section ────────────────────────────────────── */}
      <section id="advocate" className="scroll-mt-20 py-12">

        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Advocacy
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-10" />

        {/* Sub-section 1: Advocacy */}
        <div className="mb-16">
          <p className="text-[var(--color-gray-600)] leading-relaxed mb-4">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex 
            sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis 
            convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla 
            lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. 
            Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra 
            inceptos himenaeos.
          </p>
          <p className="text-[var(--color-gray-600)] leading-relaxed mb-4">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae 
            pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean 
            sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa 
            nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. 
            Ad litora torquent per conubia nostra inceptos himenaeos.
          </p>
          <p className="text-[var(--color-gray-600)] leading-relaxed mb-8">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae 
            pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean 
            sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa 
            nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. 
            Ad litora torquent per conubia nostra inceptos himenaeos.
          </p>
          <LinkButton href="/app/about/advocacy" variant="primary">
            Learn More
          </LinkButton>
        </div>
      </section>
    </div>
  );
}