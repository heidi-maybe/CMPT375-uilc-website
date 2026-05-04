/**
 * About Us - Landing Page
 * Route: /about
 * Team: LEARN
 *
 * Entry point for the About Us section.
 * Subpages: /about/mission, /about/team, /about/board, /about/advocacy, /about/newsletter
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import LinkButton from "@/components/shared/LinkButton";
import Section from "@/components/shared/Section";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about UILC, its history, philosophy, eligibility, and core services.",
};

const quickLinks = [
  { label: "Our Mission & History", href: "/about/mission" },
  { label: "Our Team", href: "/about/team" },
  { label: "Board of Directors", href: "/about/board" },
  { label: "Advocacy", href: "/about/advocacy" },
  { label: "Newsletter", href: "/about/newsletter" },
];

export default function AboutPage() {
  return (
    <>
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us" },
          ]}
        />

        <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
          <h1 className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
            About Us
          </h1>
        </header>

        <p className="mt-6 text-[var(--color-gray-900)] leading-relaxed">
          The Utah Independent Living Center (UILC) is part of a nationwide network of community-based, non-residential organizations that empower people with disabilities to live independently and participate fully in their communities.
        </p>
      </div>
      <Section id="learn-more" background="light" aria-label="Learn more about UILC" className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
        <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">Learn More</h2>
        </header>
        <div className="flex items-center gap-4 flex-wrap">
          {quickLinks.map((link) => (
            <LinkButton key={link.label} href={link.href} variant="primary" size="lg">
              {link.label}
            </LinkButton>
          ))}
        </div>
      </Section>
    </>
  );
}
