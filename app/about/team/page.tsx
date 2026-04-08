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

interface Department {
  name: string;
  members: StaffMember[];
}

const departments: Department[] = [
  {
    name: "Administration and Management",
    members: [
      { name: "Justin Arftsen", title: "Executive Director", ext: "Ext. 202", email: "justina@uilc.org", image:"/images/headshot-placeholder.png"},
      { name: "Kim Melchie", title: "Executive Director", ext: "Ext. 207", email: "kimm@uilc.org", image:"/images/headshot-placeholder.png"},
      { name: "Tina Stuart", title: "Fiscal Officer/Transition Coordinator", phone: "Phone: (440) 841-7365", email: "tinas@uilc.org", image:"/images/headshot-placeholder.png"},
      { name: "Jon Bigelow", title: "IL Program and Resource/Fiscal Manager", ext: "Ext. 273", email: "jonb@uilc.org", image:"/images/headshot-placeholder.png"},
      { name: "Kathy Self", title: "Grants Manager", ext: "Ext. 21", email: "kathys@uilc.org", image:"/images/headshot-placeholder.png"},
      { name: "Heather Juarez", title: "Executive and Office Manager", ext: "Ext. 20", email: "heatherj@uilc.org", image:"/images/headshot-placeholder.png"},
    ],
  },
  {
    name: "Deaf Services",
    members: [
      { name: "Sari Williams", title: "Deaf Acquired IL Specialist", phone: "ASL Video Phone: (385) 346-9501", email: "sariw@uilc.org", image:"/images/headshot-placeholder.png"},
    ],
  },
  {
    name: "CIP IL Specialist",
    members: [
      { name: "Sariah Dewiskin", title: "CIP IL Specialist", ext: "Ext. 219", email: "sariahe@uilc.org", image:"/images/headshot-placeholder.png"},
    ],
  },
  {
    name: "Nursing Home Transition Program",
    members: [
      { name: "Toni Mekoff", title: "Transition and Outreach Specialist", ext: "Ext. 209", email: "tonim@uilc.org", image:"/images/headshot-placeholder.png"},
    ],
  },
  {
    name: "Youth Services",
    members: [
      { name: "Annabelle Durham", title: "Independent Living Specialist", ext: "Ext. 621", email: "annabelled@uilc.org", image:"/images/headshot-placeholder.png"},
      { name: "Kayla Williams", title: "Youth Transition Specialist", ext: "Ext. 124", email: "kaylaw@uilc.org", image:"/images/headshot-placeholder.png"},
      { name: "KG Dyler", title: "Youth Transition Specialist", ext: "Ext. 621", email: "kgd@uilc.org", image:"/images/headshot-placeholder.png"},
      { name: "Ryan Barnett", title: "Youth Transition Specialist", ext: "Ext. 108", email: "ryanb@uilc.org", image:"/images/headshot-placeholder.png"},
    ],
  },
  {
    name: "Outreach & Independent Living Program",
    members: [
      { name: "Andy Andersen", title: "Independent Living Services Coordinator", email: "andya@uilc.org", image:"/images/headshot-placeholder.png"},
      { name: "Susan Andersen", title: "Independent Living Services Specialist", ext: "Ext. 108", email: "susana@uilc.org", image:"/images/headshot-placeholder.png"},
      { name: "Louann Dittmyer", title: "Independent Living Skills Instructor", ext: "Ext. 205", email: "louannd@uilc.org", image:"/images/headshot-placeholder.png"},
    ],
  },
  {
    name: "Assistive Technology Program",
    members: [
      { name: "NAME", title: "Assistive Technology Coordinator", ext: "Ext. 215", email: "info@uilc.org", image:"/images/headshot-placeholder.png"},
    ],
  },
  {
    name: "Loan Bank Program",
    members: [
      { name: "Tiffany Montoya", title: "Equipment Loan Bank/Driver Dispatcher", ext: "Ext. 201", email: "tiffanym@uilc.org", image:"/images/headshot-placeholder.png"},
    ],
  },
  {
    name: "Driver",
    members: [
      { name: "Nick Reaves", title: "Driver/Community Response", ext: "Ext. 208", email: "nickr@uilc.org", image:"/images/headshot-placeholder.png"},
    ],
  },
  {
    name: "Tooele Branch",
    members: [
      { name: "Teressa Perkins", title: "Independent Living Specialist/Tooele Specialist", phone: "Phone: (435) 843-7353", email: "tooele@uilc.org", image:"/images/headshot-placeholder.png"},
    ],
  },
];

function StaffCard({ member }: { member: StaffMember }) {
  return (
    <div className="flex items-start gap-4">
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
          <div className="w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-24 h-24 text-[var(--color-gray-400)]" fill="currentColor">
              <circle cx="50" cy="35" r="20" />
              <ellipse cx="50" cy="85" rx="35" ry="25" />
            </svg>
          </div>
        )}
      </div>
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Our Team" },
          ]}
          />
      </div>
      <header className="w-full max-w-[65%] h-auto border-b-[5px] border-[var(--color-primary-dark)] pb-2">
          <h1 className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-4xl md:text-5xl font-black text-[var(--color-gray-900)] inline-block">
            Our Team
          </h1>
      </header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-12">
          {departments.map((dept) => (
            <div key={dept.name}>
              <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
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
