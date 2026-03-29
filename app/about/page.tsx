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
import Link from "next/link";
import Button from "@/components/shared/Button";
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us" },
          ]}
        />
      </div>

      <header className="w-full max-w-[65%] h-auto border-b-[5px] border-[var(--color-primary-dark)] pb-2">
        <h1 className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-4xl md:text-5xl font-black text-black inline-block">
          About Us
        </h1>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-black leading-relaxed">
          The Utah Independent Living Center (UILC) is part of a nationwide network of community-based, non-residential organizations that empower people with disabilities to live independently and participate fully in their communities.
        </p>
      </div>
      <Section id="light-example" background="light" aria-label="Light section example">
        <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-black">Learn More</h2>
        </header>
        <div className="flex items-center gap-4 flex-wrap">
          {quickLinks.map((link) => (
            <Link key={link.label} href={link.href}>
              <Button variant="primary" size="md">
                {link.label}
              </Button>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
