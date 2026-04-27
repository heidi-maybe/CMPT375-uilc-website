"use client";

import Breadcrumb from "@/components/shared/Breadcrumb";
import Infocard from "@/components/shared/Infocard";
import Link from "next/link";
import Image from "next/image";

// Relative imports from app/programs/page.tsx to the root images folder
import advocacyIcon from "../../images/advocacy.svg";
import techIcon from "../../images/assitive-technology.svg";
import communityIcon from "../../images/community-integration.svg";
import equipmentIcon from "../../images/equipment-loan-bank.svg";
import trainingIcon from "../../images/independent-living-training.svg";
import transitionIcon from "../../images/nursing-home-transition.svg";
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
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Programs & Services" },
          ]}
        />
      </div>

      <header className="w-full max-w-[65%] h-auto border-b-[5px] border-[var(--color-primary-dark)] pb-2">
          <h1 className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-4xl md:text-5xl font-black text-[var(--color-gray-900)] inline-block">
            Programs & Services
          </h1>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 h-1 w-full max-w-4xl bg---color-primary-dark" />

        <div id="top" className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">
          <aside className="lg:sticky lg:top-24 self-start">
            <div>
              <div className="mb-5">
                <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-gray-900)] border-b-[3px] border-[var(--color-secondary)] pb-2 inline-block">
                  Jump to
                </h2>
              </div>
              <div className="mt-2 mb-6">
                <div className="h-[4px] w-[160px] bg---color-secondary-light" />
              </div>

              <nav aria-label="Quick look navigation">
                <ul className="space-y-4">
                  {services.map((service) => (
                    <li key={service.id}>
                      <a
                        href={`#${service.id}`}
                        className="text-lg font-semibold underline underline-offset-2"
                      >
                        {service.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>

          <section className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-8 justify-items-center">
            {services.map((service) => (
              <div id={service.id} key={service.id} className="scroll-mt-28">
                <Infocard
                  title={service.title}
                  iconSrc={service.icon.src}
                  iconAlt={service.title}
                >
                  {service.description}
                </Infocard>
              </div>
            ))}
          </section>
        </div>
      </div>

      <div className="py-8">
        <div className="flex justify-center items-center">
          <Image
            src="/images/up-arrow.png"
            alt="Up arrow in a circle."
            width={30}
            height={30}
            className=""
          />
        </div>
        <div className="flex justify-center items-center">
        <Link href="#top" onClick={(e) => scrollToSection(e, 'top')} className="text-[var(--color-primary)] text-xl font-medium underline">
          Scroll to top
        </Link>
        </div>
      </div>
    </>
  );
}