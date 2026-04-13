/**
 * Board of Directors Page
 * Route: /about/board
 * Team: LEARN
 *
 * Board member bios and roles.
 * TODO: Build out with board member profiles.
 */

import type { Metadata } from 'next';
import Breadcrumb from "@/components/shared/Breadcrumb";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Board of Directors",
  description: "Meet the Board of Directors of the Utah Independent Living Center.",
};

export default function BoardPage() {
  const boardMembers = [
    { id: 1, name: "Nedra Carrol", role: "Role Title", bio: "Bio", img: "/images/headshot-placeholder.png" },
    { id: 2, name: "David Ruster", role: "Role Title", bio: "Bio", img: "/images/headshot-placeholder.png" },
    { id: 3, name: "Christine Pettey", role: "Role Title", bio: "Bio", img: "/images/headshot-placeholder.png" },
    { id: 4, name: "Kent Ryan", role: "Role Title", bio: "Bio", img: "/images/headshot-placeholder.png" },
    { id: 5, name: "Julie Beckstead", role: "Role Title", bio: "Bio", img: "/images/headshot-placeholder.png" },
    { id: 6, name: "Shelby Hintze", role: "Role Title", bio: "Bio", img: "/images/headshot-placeholder.png" },
    { id: 7, name: "Andy Barlow", role: "Role Title", bio: "Bio", img: "/images/headshot-placeholder.png" },
    { id: 8, name: "Stacey Cummings", role: "Role Title", bio: "Bio", img: "/images/headshot-placeholder.png" },
    { id: 9, name: "Howard Wilkerson", role: "Role Title", bio: "Bio", img: "/images/headshot-placeholder.png" },
  ];


  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8  ">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Board of Directors" },
          ]}
        />
      </div>
      <section>
        <header className="w-full max-w-[65%] h-auto border-b-[5px] border-[var(--color-primary-dark)] pb-2">
          <h1 className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-4xl md:text-5xl font-black text-[var(--color-gray-900)] inline-block">
            Board of Directors
          </h1>
        </header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8  ">
          <div className="overflow-hidden shadow-xl mb-12">
            <Image
              src="/images/board-of-directors.png"
              alt="UILC Board of Directors"
              width={1215}
              height={500}
              className="object-cover"
            />
          </div>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            Meets monthly, providing governance and direction for the Utah Independent Living Center.
            Membership must be at least 51% people with disabilities.
          </p>
          <p className="text-[var(--color-gray-900)] leading-relaxed">
            We meet the 2nd Thursday of every month, at 4:00 PM in the UILC meeting Room.  If you or someone you know is interested in joining the UILC board, contact Justin at <a href="tel:801-466-5565">801-466-5565</a>.
          </p>
        </div>
      </section>


      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8  ">
        <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
            Board Members
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 justify-items-center">
          {boardMembers.map((member) => (
            <div key={member.id} className="flex flex-col items-center">
              <div className="aspect-square overflow-hidden rounded-lg bg-[var(--color-gray-100)] mb-4 shadow-sm border border-[var(--color-gray-200)]">
                <Image
                  src={member.img}
                  alt={member.name}
                  width={250}
                  height={250}
                  className="object-cover"
                />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-gray-900)]">
                {member.name}
              </h3>
              <p className="text-[var(--color-gray-800)] font-medium italic">
                {member.role}
              </p>
              <p className="text-[var(--color-gray-800)] font-medium italic">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
