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
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">OUR STORY</h2>
          </header>
          <h3 className="text-2xl md:text-2xl font-semibold text-[var(--color-gray-900)] mb-4">
            Rooted in community. Driven by belief.
          </h3>
          <p className="text-[var(--color-gray-900)] leading-relaxed mb-4">
            The Utah Independent Living Center was founded in 1981 on a simple but powerful belief — that people with disabilities have the right to live independently, make their own choices, and participate fully in their communities. We opened our doors in 1982 and have been serving Salt Lake, Summit, and Tooele Counties ever since.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed mb-4">
            We are one of six Centers for Independent Living in Utah and part of a nationwide network of 400+ CILs authorized by the Rehabilitation Act of 1973. From the beginning, UILC has been disability-led and peer-driven — because we believe the people closest to the experience are best equipped to lead the way.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed mb-4">
            Over 40 years later, that belief hasn't changed. What started as a small community organization has grown into a vital resource for thousands of Utahns — offering free services, advocacy, and peer support that help people live life on their own terms.
          </p>
        </section>

        <section className="mt-8">
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">OUR MISSION</h2>
          </header>
          <h3 className="text-2xl md:text-2xl font-semibold text-[var(--color-gray-900)] mb-4">
            Empowering people to live without limits.
          </h3>
          <p className="text-[var(--color-gray-900)] leading-relaxed mb-4">
            Our mission is to empower people with disabilities to live independently and participate fully in their communities — at no cost, without barriers, and without anyone telling them what their life should look like.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed mb-4">
            We do this through free services, peer support, skills training, advocacy, and community connection. We meet people where they are and walk alongside them as they define and pursue their own vision of independence.
          </p>
        </section>

        <section className="mt-8">
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">OUR VISION</h2>
          </header>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            A Utah where every person with a disability has the resources, support, and opportunity to live fully and independently — on their own terms.
          </p>
        </section>

        <section className="mt-8">
          <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">OUR VALUES</h2>
          </header>
          <h3 className="text-2xl md:text-2xl font-semibold text-[var(--color-gray-900)] mb-4">
            Guided by the independent living philosophy.
          </h3>
          <p className="text-[var(--color-gray-900)] leading-relaxed mb-4">
            The independent living movement was built by disabled people, for disabled people. These core values shape everything we do.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            <strong>Self-determination:</strong> You are the expert on your own life. We support your goals — not ours. Every service, every interaction, and every decision at UILC starts with that.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            <strong>Disability-led:</strong> At least 51% of our staff and board are people with disabilities. This isn't just a federal requirement — it's who we are. Lived experience isn't a bonus here, it's the foundation.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            <strong>Full inclusion:</strong> We believe every person belongs fully in their community — not in an institution, not on the margins, but right in the middle of everyday life.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            <strong>Peer support:</strong> Some of the most powerful guidance comes from someone who has been there. Peer support is at the heart of everything we do.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            <strong>Systems change:</strong> We don't just help individuals navigate barriers — we work to tear those barriers down. Through advocacy, public policy, and grassroots organizing, we fight for a world that works for everyone.
          </p>
        </section>
      </div>
    </>
  );
}
