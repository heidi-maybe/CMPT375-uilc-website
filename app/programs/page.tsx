"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import { useMemo, useState } from "react";
import Infocard from "@/components/shared/Infocard";

// Relative imports from app/programs/page.tsx to the root images folder
import advocacyIcon from "../../images/advocacy.svg";
import techIcon from "../../images/assitive-technology.svg";
import benefitsIcon from "../../images/benefits-counseling.svg";
import communityIcon from "../../images/community-integration.svg";
import classesIcon from "../../images/classes-outings.svg";
import equipmentIcon from "../../images/equipment-loan-bank.svg";
import housingIcon from "../../images/housing-assistance.svg";
import trainingIcon from "../../images/independent-living-training.svg";
import transitionIcon from "../../images/nursing-home-transition.svg";
import placeholderIcon from "../../images/need-image.svg";
import youthIcon from "../../images/youth-programs.svg";
import peerIcon from "../../images/peer-support.svg";
import { StaticImageData } from "next/dist/shared/lib/image-external";

type Service = {
  id: string;
  title: string;
  description: string;
  icon: StaticImageData; 
};

const services: Service[] = [
  {
    id: "advocacy",
    title: "Advocacy",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: advocacyIcon,
  },
  {
    id: "assistive-technology",
    title: "Assistive Technology",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: techIcon,
  },
  {
    id: "benefits-counseling",
    title: "Benefits & Counseling",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: benefitsIcon,
  },
  {
    id: "community-integration",
    title: "Community Integration",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: communityIcon,
  },
  {
    id: "classes-outings",
    title: "Classes & Outings",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: classesIcon,
  },
  {
    id: "deaf-asl-services",
    title: "Deaf & ASL Services",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: placeholderIcon,
  },
  {
    id: "equipment-loan-bank",
    title: "Equipment Loan Bank",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: equipmentIcon,
  },
  {
    id: "housing-assistance",
    title: "Housing Assistance",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: housingIcon,
  },
  {
    id: "independent-living-training",
    title: "Independent Living Training",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: trainingIcon,
  },
  {
    id: "nursing-home-transition",
    title: "Nursing Home Transition",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: transitionIcon,
  },
  {
    id: "peer-support",
    title: "Peer Support",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: peerIcon,
  },
  {
    id: "youth-programs",
    title: "Youth Programs",
    description: "Individuals learn how to communicate and negotiate with agencies, service providers, employers, and others in order to obtain needed benefits, services, or accommodations.",
    icon: youthIcon,
  },
];

export default function ProgramsPage() {
  const [search, setSearch] = useState("");

  const filteredServices = useMemo(() => {
    const query = search.toLocaleLowerCase().trim();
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
      <p className="text-lg text-[var(--color-gray-600)] mb-8">
        Explore UILCs programs and services for people with disabilities.
      </p>

      <div className="mb-8">
        <label htmlFor="service-search" className="sr-only">
          Search programs and services
        </label>
        <input
          id="service-search"
          type="text"
          placeholder="Search programs and services..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-[var(--color-gray-300)] px-4 py-3 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
        <aside>
          <h2 className="font-bold mb-4">Quick Look</h2>
          <ul className="space-y-2 text-sm">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href={`#${service.id}`}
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
                  iconSrc={service.icon.src}
                  iconAlt={service.title}
                >
                  {service.description}
                </Infocard>
              </div>
            ))
          ) : (
            <p className="text-[var(--color-gray-500)] text-lg">No matching services found.</p>
          )}
        </section>
      </div>
    </div>
  );
}