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

  const headerStyle = "relative text-black text-4xl font-[900] leading-[100%] pb-4 mb-10 " +
    "after:content-[''] after:absolute after:bottom-0 after:h-1 after:bg-[var(--color-secondary)] " +
    "after:w-screen after:left-1/2 after:-translate-x-1/2"

  return (
    <div className="overflow-x-hidden w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8  ">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Board of Directors" },
          ]}
        />
        <section className="mt-8 mb-16">
          <h1 className="relative font-[900] text-black text-5xl leading-[100%] pb-4 mb-10
                       after:content-[''] after:absolute after:bottom-0 after:h-1 after:bg-primary 
                       after:w-screen after:left-1/2 after:-translate-x-1/2">
            Board of Directors
          </h1>
          <div className="w-full h-[500px] overflow-hidden shadow-xl mb-12">
            <img
              src="/images/board-of-directors.png"
              alt="UILC Board of Directors"
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-lg text-gray-600 mb-8">
            Meets monthly, providing governance and direction for the Utah Independent Living Center.
            Membership must be at least 51% people with disabilities.
          </p>
          <p className="text-lg text-gray-600 mb-8">We meet the 2nd Thursday of every month, at 4:00 PM in the UILC meeting Room.  If you or someone you know is interested in joining the UILC board, contact Justin at 801-466-5565.</p>
        </section>


        <section>
          <h2 className={headerStyle}>
            Board Members
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 justify-items-center">
            {boardMembers.map((member) => (
              <div key={member.id} className="flex flex-col items-center">
                <div className="w-[250px] h-[250px] aspect-square overflow-hidden rounded-lg bg-gray-100 mb-4 shadow-sm border border-gray-200">
                  <img
                    src={member.img}
                    alt={member.name}

                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>


                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-[var(--color-gray-800)] font-medium italic">{member.role}</p>
                <p className="text-[var(--color-gray-800)] font-medium italic">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>


      </div>
    </div>
  );
}
