"use client";
/**
 * Programs & Services Page
 * Route: /programs
 * Team: HELP
 *
 * NOT a dropdown. Glossary/directory pattern with search bar + alpha sidebar.
 * Contains scroll-to anchors for each program/service:
 *   - Advocacy (#advocacy)
 *   - Advocacy and Rights (#advocacy-and-rights)
 *   - Assistive Equipment Loans (#assistive-equipment-loans)
 *   - Assistive Technology (#assistive-technology)
 *   - Benefits & Info Counseling (#benefits-info-counseling)
 *   - Classes & Community Outings (#classes-community-outings)
 *   - Community Integration (#community-integration)
 *   - Deaf & ASL Services (#deaf-asl-services)
 *   - Housing Assistance (#housing-assistance)
 *   - Independent Living Training (#independent-living-training)
 *   - Nursing Home Transition (#nursing-home-transition)
 *   - Peer Support (#peer-support)
 *   - Youth Programs (#youth-programs)
 */

//import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import { useMemo, useState } from "react";
import Infocard from "@/components/shared/Infocard";

type Service = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

const services: Service[] = [
  {
    id: "advocacy",
    title: "Advocacy",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/advocacy.svg",
  },
  {
    id: "assistive-technology",
    title: "Assistive Technology",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/assistive-technology.svg",
  },
  {
    id: "benefits-counseling",
    title: "Benefits & Counseling",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/benefits-counseling.svg",
  },
  {
    id: "community-integration",
    title: "Community Integration",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/community-integration.svg",
  },
  {
    id: "classes-outings",
    title: "Classes & Outings",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/classes-outings.svg",
  },
  {
    id: "deaf-asl-services",
    title: "Deaf & ASL Services",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/deaf-asl-services.svg",
  },
  {
    id: "equipment-loan-bank",
    title: "Equipment Loan Bank",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/equipment-loan-bank.svg",
  },
  {
    id: "housing-assistance",
    title: "Housing Assistance",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/housing-assistance.svg",
  },
  {
    id: "independent-living-training",
    title: "Independent Living Training",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/independent-living-training.svg",
  },
  {
    id: "nursing-home-transition",
    title: "Nursing Home Transition",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/nursing-home-transition.svg",
  },
  {
    id: "peer-support",
    title: "Peer Support",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/peer-support.svg",
  },
  {
    id: "youth-programs",
    title: "Youth Programs",
    description: "Individuals learn how to communicate and negotiate with agencies, service " +
    "providers, employers, and others in order to obtain needed benefits, services, or accomodations.",
    icon: "/images/youth-programs.svg",
  },
]

export default function ProgramsPage() {
  const [search, setSearch] = useState("");

  const filteredServices = useMemo(() => {
    const query = search. toLocaleLowerCase().trim();

    if (!query) return services;

    return services.filter(
      (service) =>
        service.title.toLowerCase().includes(query) ||
        service.description.toLowerCase().includes(query)
    );
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Programs & Services" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Programs & Services
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Explore UILC's programs and services for people with disabilities.
      </p>

      {/* TODO: HELP team - Build glossary/directory pattern with:
           - Search bar for filtering programs
           - Alphabetical sidebar navigation
           - Scroll-to anchor sections for each program (see anchor IDs in file header)
      */}
      {/*
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <p className="text-gray-500 text-lg font-medium">Programs & Services directory coming soon</p>
        <p className="text-gray-400 mt-2">HELP team: Build glossary with search bar and alpha sidebar here</p>
      </div>
      */}

      <div className="mb-8">
        <label htmlFor="service-search" className="search-only">
          Search programs and services
        </label>
        <input
          id="service-search"
          type="text"
          placeholder="Search programs and services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
        <aside>
          <h2 className="font-bold mb-4">Quick Look</h2>
          <ul className="space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href={'#${service.id}'}
                  className="text-[var(--color-primary)] hover:underline"
                  >
                    {service.title}
                  </a>
              </li>
            ))}
          </ul>
        </aside>

        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredServices.length > 0 ? (
            filteredServices.map((service) => (
              <div id={service.id} key={service.id}>
                <Infocard
                  title={service.title}
                  iconSrc={service.icon}
                  iconAlt={service.title}
                >
                  {service.description}
                </Infocard>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-lg">No matching services found.</p>
          )}
        </section>
      </div>
    </div>
  );
}
