/**
 * Our Team Page
 * Route: /about/team
 * Team: LEARN
 *
 * Staff bios, photos, and roles.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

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
      { name: "Justin Arftsen", title: "Executive Director", ext: "Ext. 202", email: "justina@uilc.org" },
      { name: "Kim Melchie", title: "Executive Director", ext: "Ext. 207", email: "kimm@uilc.org" },
      { name: "Tina Stuart", title: "Fiscal Officer/Transition Coordinator", phone: "Phone: (440) 841-7365", email: "tinas@uilc.org" },
      { name: "Jon Bigelow", title: "IL Program and Resource/Fiscal Manager", ext: "Ext. 273", email: "jonb@uilc.org" },
      { name: "Kathy Self", title: "Grants Manager", ext: "Ext. 21", email: "kathys@uilc.org" },
      { name: "Heather Juarez", title: "Executive and Office Manager", ext: "Ext. 20", email: "heatherj@uilc.org" },
    ],
  },
  {
    name: "Deaf Services",
    members: [
      { name: "Sari Williams", title: "Deaf Acquired IL Specialist", phone: "ASL Video Phone: (385) 346-9501", email: "sariw@uilc.org" },
    ],
  },
  {
    name: "CIP IL Specialist",
    members: [
      { name: "Sariah Dewiskin", title: "CIP IL Specialist", ext: "Ext. 219", email: "sariahe@uilc.org" },
    ],
  },
  {
    name: "Nursing Home Transition Program",
    members: [
      { name: "Toni Mekoff", title: "Transition and Outreach Specialist", ext: "Ext. 209", email: "tonim@uilc.org" },
    ],
  },
  {
    name: "Youth Services",
    members: [
      { name: "Annabelle Durham", title: "Independent Living Specialist", ext: "Ext. 621", email: "annabelled@uilc.org" },
      { name: "Kayla Williams", title: "Youth Transition Specialist", ext: "Ext. 124", email: "kaylaw@uilc.org" },
      { name: "KG Dyler", title: "Youth Transition Specialist", ext: "Ext. 621", email: "kgd@uilc.org" },
      { name: "Ryan Barnett", title: "Youth Transition Specialist", ext: "Ext. 108", email: "ryanb@uilc.org" },
    ],
  },
  {
    name: "Outreach & Independent Living Program",
    members: [
      { name: "Andy Andersen", title: "Independent Living Services Coordinator", email: "andya@uilc.org" },
      { name: "Susan Andersen", title: "Independent Living Services Specialist", ext: "Ext. 108", email: "susana@uilc.org" },
      { name: "Louann Dittmyer", title: "Independent Living Skills Instructor", ext: "Ext. 205", email: "louannd@uilc.org" },
    ],
  },
  {
    name: "Assistive Technology Program",
    members: [
      { name: "NAME", title: "Assistive Technology Coordinator", ext: "Ext. 215", email: "info@uilc.org" },
    ],
  },
  {
    name: "Loan Bank Program",
    members: [
      { name: "Tiffany Montoya", title: "Equipment Loan Bank/Driver Dispatcher", ext: "Ext. 201", email: "tiffanym@uilc.org" },
    ],
  },
  {
    name: "Driver",
    members: [
      { name: "Nick Reaves", title: "Driver/Community Response", ext: "Ext. 208", email: "nickr@uilc.org" },
    ],
  },
  {
    name: "Tooele Branch",
    members: [
      { name: "Teressa Perkins", title: "Independent Living Specialist/Tooele Specialist", phone: "Phone: (435) 843-7353", email: "tooele@uilc.org" },
    ],
  },
];

function StaffCard({ member }: { member: StaffMember }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-[250px] h-[250px] flex-shrink-0 bg-gray-200 rounded overflow-hidden">
        {member.image ? (
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-24 h-24 text-gray-400" fill="currentColor">
              <circle cx="50" cy="35" r="20" />
              <ellipse cx="50" cy="85" rx="35" ry="25" />
            </svg>
          </div>
        )}
      </div>
      <div className="pt-2">
        <p className="font-semibold text-[var(--color-gray-900)]">{member.name}</p>
        <p className="text-sm text-gray-600">{member.title}</p>
        {member.ext && <p className="text-sm text-gray-500">{member.ext}</p>}
        {member.phone && <p className="text-sm text-gray-500">{member.phone}</p>}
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Team" },
        ]}
      />

      <h1 className="text-4xl font-bold text-[var(--color-gray-900)] mt-6 mb-2">
        Our Team
      </h1>
      <hr className="border-t-2 border-[var(--color-primary)] w-64 mb-10" />

      <div className="space-y-12">
        {departments.map((dept) => (
          <div key={dept.name}>
            <h2 className="text-xl font-semibold text-[var(--color-gray-900)] mb-2">
              {dept.name}
            </h2>
            <hr className="border-t-2 border-[var(--color-secondary)] w-48 mb-6" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {dept.members.map((member) => (
                <StaffCard key={member.name} member={member} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}