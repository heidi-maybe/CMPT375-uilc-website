/**
 * Our Team Page
 * Route: /about/team
 * Team: LEARN
 *
 * Staff bios, photos, and roles.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Team",
  description: "Meet the dedicated staff of the Utah Independent Living Center.",
};

interface StaffMember {
  name: string;
  title: string;
  ext?: string;
  email?: string;
  phone?: string;
  image?: string;
}

/**
 * Headshots are hidden until real photos arrive (placeholder graphics look
 * worse than no photo at all). Each member entry already carries an `image`
 * path so flipping this to true plus dropping real photos at /public/images/
 * is enough to re-enable.
 */
const SHOW_HEADSHOTS = false;

interface Department {
  name: string;
  members: StaffMember[];
}

const departments: Department[] = [
  {
    name: "Leadership & Administrative",
    members: [
      { name: "Justin Anfinsen", title: "Executive Director", ext: "Ext. 202", email: "justina@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Kim Meichle", title: "Assistant Director", ext: "Ext. 207", email: "kimm@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Kathy Self", title: "Program Director", ext: "Ext. 21", email: "kathys@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Jan Bigelow", title: "IL Program Manager, Office Manager", ext: "Ext. 273", email: "janb@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Heather Devlin-Juarez", title: "Communications & Development Manager", ext: "Ext. 20", email: "heatherj@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Tiffany Montoya", title: "Receptionist", email: "tiffanym@uilc.org", image: "/images/headshot-placeholder.png" }
    ],
  },
  {
    name: "Independent Living",
    members: [

      { name: "Andy Andersen", title: "Independent Living Coordinator, Housing", email: "andya@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Jena van Frankenhijsen", title: "Independent Living Specialist", image: "/images/headshot-placeholder.png", email: "jenaf@uilc.org" },
      { name: "Nick Reeves", title: "Loan Bank Specialist / Transportation", ext: "Ext. 208", email: "nickr@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Sariah Dowdakin", title: "Community Integration Specialist", ext: "Ext. 219", email: "sariahe@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Sari Williams", title: "Peer Support / Deaf Specialist", phone: "ASL Video Phone: (385) 346-9501", email: "sariw@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Steve Rydalch", title: "Assistive Technology Coordinator", image: "/images/headshot-placeholder.png", email: "stever@uilc.org" },
      { name: "Susan Andersen", title: "Independent Living Specialist", ext: "Ext. 108", email: "susana@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Toni Makoff", title: "Nursing Home Transition", ext: "Ext. 209", email: "tonim@uilc.org", image: "/images/headshot-placeholder.png" },

    ],
  },

  {
    name: "Youth",
    members: [
      { name: "Annabelle Durham", title: "Youth Specialist", ext: "Ext. 621", email: "annabelled@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Kayla Williams", title: "Youth Specialist", ext: "Ext. 124", email: "kaylaw@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Kathy Self", title: "Youth Program Director", ext: "Ext. 21", email: "kathys@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "KG Oyler", title: "Youth Specialist", ext: "Ext. 621", image: "/images/headshot-placeholder.png", email: "kgo@uilc.org" },
      { name: "Ryan Barnett", title: "Youth Specialist", ext: "Ext. 108", email: "ryanb@uilc.org", image: "/images/headshot-placeholder.png" },
    ],
  },


  {
    name: "Tooele Office",
    members: [
      { name: "Teresa Perkins", title: "Independent Living Specialist", phone: "Phone: (435) 843-7353", email: "tooele@uilc.org", image: "/images/headshot-placeholder.png" },
      { name: "Tina Stuart", title: "Office Manager", email: "tinas@uilc.org", image: "/images/headshot-placeholder.png" },

    ],
  },
];

function StaffCard({ member }: { member: StaffMember }) {
  return (
    <div className="flex items-start gap-4">
      {SHOW_HEADSHOTS && (
        <div className="flex-shrink-0 bg-[var(--color-gray-200)] rounded overflow-hidden">
          {member.image ? (
            <Image
              src={member.image}
              alt={member.name}
              width={250}
              height={250}
              className="object-cover"
            />
          ) : (
            <div className="w-[250px] h-[250px] flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-24 h-24 text-[var(--color-gray-400)]" fill="currentColor">
                <circle cx="50" cy="35" r="20" />
                <ellipse cx="50" cy="85" rx="35" ry="25" />
              </svg>
            </div>
          )}
        </div>
      )}
      <div className="pt-2">
        <p className="font-semibold text-[var(--color-gray-900)]">{member.name}</p>
        <p className="text-sm text-[var(--color-gray-600)]">{member.title}</p>
        {member.ext && <p className="text-sm text-[var(--color-gray-500)]">{member.ext}</p>}
        {member.phone && <p className="text-sm text-[var(--color-gray-500)]">{member.phone}</p>}
        {member.email && (
          <a href={`mailto:${member.email}`} className="text-sm text-[var(--color-primary)] hover:underline">
            {member.email}
          </a>
        )}
      </div>
    </div>
  );
}

export default function TeamPage() {
  return (
    <>
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Our Team" },
          ]}
        />

        <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
          <h1 className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
            Our Team
          </h1>
        </header>

        <div className="mt-8 space-y-12">
          {departments.map((dept) => (
            <div key={dept.name}>
              <header className="border-b-[3px] border-[var(--color-secondary-light)] pb-2 mb-4">
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
                  {dept.name}
                </h2>
              </header>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {dept.members.map((member) => (
                  <StaffCard key={member.name} member={member} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
