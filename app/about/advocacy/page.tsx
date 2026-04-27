/**
 * Advocacy Page
 * Route: /about/advocacy
 * Team: LEARN
 *
 * UILC's advocacy efforts for disability rights and accessibility.
 * NOTE: Advocacy also appears in the Programs & Services glossary (HELP team).
 * This page focuses on UILC's broader advocacy mission and initiatives.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Advocacy",
  description: "Learn about UILC's advocacy work for disability rights and accessibility.",
};

export default function AdvocacyPage() {
  return (
    <>
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Advocacy" },
          ]}
        />

        <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
          <h1 className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
            Advocacy
          </h1>
        </header>

        <div className="mt-8">
          <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
            <div className="min-w-[200] max-w-[500]">
              <Image
              src="/images/sample-advocacy.png"
              alt="Group of people, some in wheelchairs, holding up signs advocating for disability rights."
              width={500}
              height={500}
              className="w-full h-auto"
              />
            </div>
            <div>
              <p className="text-[var(--color-gray-900)] mb-4 leading-relaxed">
                Advocacy is central to Utah Center for Independent Living&apos;s mission. UILC offers both individual, group, and systems advocacy. Individual advocacy is assisting an individual with a disability to protect his or her rights or to fight for the needed resources. Systems advocacy advances civil rights and equals access for all persons with disabilities on the local, state, and federal levels.
              </p>
              <p className="text-[var(--color-gray-900)] mb-4 leading-relaxed">
                Individual Advocacy is done by teaching the individual self-advocacy skills. Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations.
              </p>
              <p className="text-[var(--color-gray-900)] mb-4 leading-relaxed">
                Systems Advocacy is done when UILC works for a positive change in the community. Through public awareness activities, UILC works to promote and affect changes on the local, state, and federal level.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
