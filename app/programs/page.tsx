"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import Infocard from "@/components/shared/Infocard";
import type { StaticImageData } from "next/image";
import Image from "next/image";
import Link from "next/link";

import advocacyIcon from "@/images/advocacy.svg";
import techIcon from "@/images/assitive-technology.svg";
import communityIcon from "@/images/community-integration.svg";
import equipmentIcon from "@/images/equipment-loan-bank.svg";
import trainingIcon from "@/images/independent-living-training.svg";
import transitionIcon from "@/images/nursing-home-transition.svg";
import youthIcon from "@/images/youth-programs.svg";
import peerIcon from "@/images/peer-support.svg";
import referralsIcon from "@/images/information-and-referrals.svg";

type Service = {
  id: string;
  title: string;
  description: string;
  icon: StaticImageData;
};

const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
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
    title: "Nursing Home Transition",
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
      "We help youth with disabilities ages 14–22 build independence and job skills through school programs, classes, and a summer program with real-world experiences.",
    icon: youthIcon,
  },
];

export default function ProgramsPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Programs & Services" },
        ]}
      />

      <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
        <h1 id="top" className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
          Programs & Services
        </h1>
      </header>

      <p className="mt-6 max-w-3xl text-lg text-[var(--color-gray-700)] leading-relaxed">
        Every UILC service is free. Browse our full list of programs below — or
        jump straight to the one you&rsquo;re looking for.
      </p>

      {/* Pill index — replaces the old sticky sidebar */}
      <nav
        aria-label="Jump to a program"
        className="mt-8 flex flex-wrap gap-2 sm:gap-3"
      >
        {services.map((service) => (
          <a
            key={service.id}
            href={`#${service.id}`}
            className="inline-flex items-center px-4 py-2 rounded-full border border-[var(--color-primary)] text-sm font-semibold text-[var(--color-primary)] bg-white hover:bg-[var(--color-primary)] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
          >
            {service.title}
          </a>
        ))}
      </nav>

      <section className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            id={service.id}
            className="scroll-mt-28"
          >
            <Infocard
              title={service.title}
              iconSrc={service.icon}
            >
              {service.description}
            </Infocard>
          </div>
        ))}

        <div className="col-span-full flex items-center justify-center min-h-[10vh]">
          <div className="text-center">
            <Image
              src="/images/up-arrow.png"
              alt="Up arrow in a circle."
              width={28}
              height={28}
              className="mx-auto mb-1"
            />

            <Link
              href="#top"
              onClick={(e) => scrollToSection(e, "top")}
              className="text-[var(--color-primary)] text-lg font-medium underline"
            >
              Scroll to top
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
