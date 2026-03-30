/**
 * Independent Living Training Page
 * Route: /programs/independent-living-training
 * Team: HELP
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Independent Living Training",
  description: "Learn about UILC's independent living training program.",
};

export default function IndependentLivingTrainingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Programs", href: "/programs" },
          { label: "Independent Living Training" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Independent Living Training
      </h1>
      <p className="text-lg text-[var(--color-gray-600)] mb-8">
        Provides skills training to enhance the independence of adults with disabilities in their homes, families, and communities. The program provides classes in cooking, assertiveness, relationships, financial management, adjustment to disability, and others as consumer needs dictate. Persons with disabilities can also get help finding accessible housing, receive peer support, and work individually with staff.
      </p>
      <p className="text-lg text-[var(--color-gray-600)] mb-8">
        One-on-one IL Skills and Advocacy is available. Please contact Louann for more information.
      </p>

      <h2 className="text-2xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        UILC Calendar
      </h2>

      <p className="text-lg text-[var(--color-gray-600)] mb-8">
        For DESCRIPTIONS of the classes,{" "}
        <Link
          href="/calendar"
          className="text-[var(--color-primary)] font-semibold underline hover:text-[var(--color-secondary)]"
        >
          click here
        </Link>.
      </p>

      <p className="text-lg text-[var(--color-gray-600)] mb-8">
        Classes and outings are subject to change without notice.
      </p>
      <p className="text-lg text-[var(--color-gray-600)] mb-8">
        Want to come to a class? Before attending any group, class, or outing you must meet with an UILC staff member.
      </p>
      <p className="text-lg text-[var(--color-gray-600)] mb-8">
        Need transportation? For information on UILC transportation, Flextrans, and the mainline bus and TRAX routes, please contact UILC staff. Transportation on the UILC Van for all classes and outings is available for people without other transportation options on a first come, first serve basis.
      </p>
      <p className="text-lg text-[var(--color-gray-600)] mb-8">
        Need Deaf or Hard of Hearing services? Contact Carole for information on the Deaf Expansion Program, including times and dates for the monthly Deaf Expansion Cooking Class! 801-466-5565 (TTY)
      </p>
    </div>
  );
}
