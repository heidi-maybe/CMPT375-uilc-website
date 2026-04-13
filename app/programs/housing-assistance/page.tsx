/**
 * Housing Assistance Page
 * Route: /programs/housing-assistance
 * Team: HELP
 */

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/shared/Breadcrumb";
import Card from "@/components/shared/Card";

export const metadata: Metadata = {
  title: "Housing Assistance",
  description: "Learn about UILC's housing assistance program.",
};

const HOUSING_DATA = [
  {
    title: "The Housing Authority of the County of Salt Lake",
    description: "Providing and developing quality affordable housing opportunities for families and individuals since 1970.",
    href: "https://housingconnect.org/",
  },
  {
    title: "The Housing Authority of Salt Lake City",
    description: "Federally funded agency providing rent subsidies and affordable housing through Section 8.",
    href: "https://www.haslcutah.org/",
  },
  {
    title: "The Housing Authority of West Valley City",
    description: "Administers the Section 8 Housing Choice Voucher program within Salt Lake County.",
    href: "https://www.slco.org",
  },
  {
    title: "UILC Housing List",
    description: "A maintained list of housing resources to help all of our consumers find accessible options.",
    href: "https://uilc.org/housing-list.pdf",
  }
];

export default function HousingAssistancePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: "Programs", href: "/programs" }, { label: "Housing Assistance" }]} />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-8">Housing Assistance</h1>
      <p className="text-lg text-[var(--color-gray-600)] mb-8">
        Housing assistance programs available in Salt Lake County.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {HOUSING_DATA.map((item, index) => (
          <Card key={index} className="p-0 overflow-hidden flex flex-col border-[var(--color-gray-200)]">

            <div className="bg-[var(--color-primary-dark)] h-48 flex items-center justify-center text-white/20 uppercase tracking-widest text-sm">
              Image Here
            </div>

            <div className="p-6 flex flex-col flex-grow bg-white">
              <h2 className="text-xl font-bold mb-2">{item.title}</h2>
              <p className="text-[var(--color-gray-600)] mb-6 flex-grow">{item.description}</p>

              <Link
                href={item.href}
                className="bg-[var(--color-secondary)] text-white text-center py-2 px-6 rounded font-bold hover:bg-[var(--color-secondary-dark)] transition-colors w-full sm:w-fit"
              >
                Read More
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
