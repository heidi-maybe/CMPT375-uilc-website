"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import { useMemo, useState } from "react";
import Infocard from "@/components/shared/Infocard";
import QuickLook from "@/components/shared/QuickLook";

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
import deafIcon from "../../images/deaf-and-asl.svg";
import youthIcon from "../../images/youth-programs.svg";
import peerIcon from "../../images/peer-support.svg";
import referralsIcon from "../../images/information-and-referrals.svg";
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
   description:
     "Our Advocacy initiatives help people with disabilities protect their rights and access essential community resources.",
   icon: advocacyIcon,
 },
 {
   id: "assistive-technology",
   title: "Assistive Technology",
   description:
     "We help individuals to access and fund customized assistive technology.",
   icon: techIcon,
 },
 {
   id: "community-integration",
   title: "Community Integration",
   description:
     "Recreational and social activities that build community connection and develop skills to access local resources.",
   icon: communityIcon,
 },
 {
   id: "equipment-loan",
   title: "Equipment Loan",
   description:
     "Individuals can access short-term loans from our extensive inventory of assistive equipment.",
   icon: equipmentIcon,
 },
 {
   id: "independent-living-skills",
   title: "Independent Living Skills",
   description:
     "We offer classes to build skills, connect with peers, and receive support to live more independently.",
   icon: trainingIcon,
 },
 {
   id: "information-and-referrals",
   title: "Information & Referrals",
   description:
     "We connect members to vital resources, including: food, transportation, healthcare, housing, and legal support.",
   icon: referralsIcon,
 },
 {
   id: "nursing-home-transition",
   title: "Nursing Home Transition & Diversion",
   description:
     "Supports individuals in nursing homes transition to independent life and assists those at risk of entering institutional care.",
   icon: transitionIcon,
 },
 {
   id: "peer-support",
   title: "Peer Support",
   description:
     "Provides peer support that helps individuals participate fully in community life and access the resources they need.",
   icon: peerIcon,
 },
 {
   id: "youth-programs",
   title: "Youth Programming",
   description:
     "We serve youth with disabilities ages 14–22 across Salt Lake, Summit, and Tooele Counties. We meet young people where they are — going directly into schools to teach independent living skills, and offering our own hands-on classes and social activities that build confidence, community, and job readiness. Our annual summer program for ages 16–22 takes it further with real-world experiences in bus training, job exploration, and community connection.",
   icon: youthIcon,
 },
];

export default function ProgramsPage() {
  const [search, setSearch] = useState("");

  const filteredServices = useMemo(() => {
    const query = search.toLowerCase().trim();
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
          className="w-full rounded-lg border border-[var(--color-gray-300)] px-4 py-3 text-lg"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
        <QuickLook
          items={services.map((service) => ({
            id: service.id,
            title: service.title,
          }))}
        />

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
            <p className="text-[var(--color-gray-500)] text-lg">
              No matching services found.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}  