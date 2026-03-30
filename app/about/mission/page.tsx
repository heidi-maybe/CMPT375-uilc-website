/**
 * Our Mission & History
 *
 * This page demonstrates how to compose shared components into a real page.
 * Use this as a reference when building your team's pages.
 * 
 * Route: /about/mission
 * Team: LEARN
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import Link from "next/link";
import Button from "@/components/shared/Button";

// -- Page metadata (Next.js App Router pattern) --
// This sets the browser tab title to "Our Mission & History | UILC"
// because layout.tsx uses the template "%s | UILC"
export const metadata: Metadata = {
  title: "Our Mission & History",
  description:
    "Learn about UILC's mission to empower people with disabilities and our history of service in Utah.",
};

const quickLinks = [
  { label: "Main Office (SLC)", href: "/contact" },
  { label: "Staff Members", href: "/about/team" },
  { label: "Board of Directors", href: "/about/board" },
  { label: "Donate", href: "/donate" },
  { label: "Tooele Office", href: "/contact" },
];

const coreServices = [
  "Peer Support",
  "Information & Referral",
  "Independent Living Skills",
  "Training",
  "Advocacy",
];

export default function MissionPage() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Our Mission & History" },
          ]}
        />
      </div>

      <header className="w-full max-w-[65%] h-auto border-b-[5px] border-[var(--color-primary-dark)] pb-2">
        <h1 className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-4xl md:text-5xl font-black text-[var(--color-gray-900)] inline-block">
          Mission & History
        </h1>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_180px] gap-6 items-center">
          
          <div className="w-full bg-[var(--color-gray-900)] aspect-video flex items-center justify-center text-white text-sm">
            Add video here
          </div>

          <div className="flex flex-col gap-3">
            {quickLinks.map((link) => (
              <Link key={link.label} href={link.href}>
                <Button variant="primary" size="md" className="w-full">
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <section className="mt-8">
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">Who Are We</h2>
          </header>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            The Utah Independent Living Center (UILC) is part of a nationwide
            network of community-based, non-residential organizations that
            empower people with disabilities to live independently and
            participate fully in their communities.
          </p>
        </section>

        <section className="mt-8">
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">History</h2>
          </header>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            The UILC was established in 1981 and opened its doors to serve
            people with disabilities in April of 1982. The UILC was the first
            Center for Independent Living in the State of Utah. The center was
            founded on the belief that all people matter and should have the
            opportunity to control their own lives with the same opportunity and
            civil rights afforded to everyone else.
          </p>
        </section>

        <section className="mt-8">
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">Philosophy</h2>
          </header>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            The Independent Living Movement has historical roots in the social
            justice movement, and of other self-empowerment movements in the
            early 1960s. Control over one&apos;s life and choosing for one&apos;s
            self are central themes in the Independent Living Movement. These
            are the foundation for services available at the Utah Independent
            Living Center.
          </p>
        </section>

        <section className="mt-8">
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">Eligibility</h2>
          </header>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            A person must have a physical or mental disability which impairs
            activities of daily living and a reasonable expectation must exist
            that UILC&apos;s services will increase independence.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            Our services are provided at no cost. We are funded through State
            and Federal Grants and private donations.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            UILC is a 501(c)3 private, non-profit agency. Financial donations
            are gladly accepted. Most donations are tax deductible.
          </p>
        </section>

        <section className="mt-8">
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">Our Core Services</h2>
          </header>

          <ul className="list-disc pl-6 text-[var(--color-gray-900)] leading-relaxed mb-4">
            {coreServices.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>

          <p className="text-[var(--color-gray-900)] leading-relaxed mb-4">
            We provide our services both at the individual and community levels.
            All services are demand-driven, through our consumers.
          </p>

          <p className="text-[var(--color-gray-900)] leading-relaxed mb-4">
            Controlling one&apos;s life and minimizing dependence on other are
            central themes in the Independent Living movement. Thus, consumers
            have a say in the services they receive from the UILC. Eliminating
            barriers in the community enables people with disabilities to be
            active participants.
          </p>

          <p className="text-[var(--color-gray-900)] leading-relaxed">
            Our services assist people with disabilities to achieve increased
            independence, and include both family and community integration.
            Community advocacy is an essential component of our independent
            living program.
          </p>
        </section>
      </div>
    </>
  );
}
