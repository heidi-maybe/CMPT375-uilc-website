/**
 * Get Involved
 * Route: /get-involved
 *
 * Top: hero image, tagline, three high-level action cards (Donate, Volunteer,
 * Sponsorship) per Figma design. Below: a Volunteer Events list with real
 * mailto: CTAs for committed volunteer roles.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumb from "@/components/shared/Breadcrumb";
import LinkButton from "@/components/shared/LinkButton";

import donateIcon from "@/images/donate-hand-heart.svg";
import volunteerIcon from "@/images/volunteer-hands.svg";
import sponsorshipIcon from "@/images/sponsorship-handshake.svg";

export const metadata: Metadata = {
  title: "Get Involved",
  description:
    "Support the Utah Independent Living Center by donating, volunteering, or sponsoring our work.",
};

const DONATE_URL =
  "https://uilc.networkforgood.com/projects/264990-utah-independent-living-center";

interface ActionCardProps {
  title: string;
  iconSrc: typeof donateIcon;
  body: string;
  buttonText: string;
  href: string;
  external?: boolean;
}

function ActionCard({ title, iconSrc, body, buttonText, href, external }: ActionCardProps) {
  return (
    <article className="flex flex-col rounded-[15px] overflow-hidden shadow-md bg-white border border-[var(--color-gray-200)]">
      {/* Top half — dark navy with icon and title */}
      <div className="bg-[var(--color-primary-dark)] text-white px-6 py-10 flex flex-col items-center text-center gap-4">
        <Image
          src={iconSrc}
          alt=""
          aria-hidden="true"
          width={88}
          height={88}
          className="h-[88px] w-auto"
        />
        <h2 className="text-2xl lg:text-3xl font-bold">{title}</h2>
      </div>
      {/* Bottom half — body text + CTA */}
      <div className="flex-1 flex flex-col px-6 py-8 gap-6 text-center bg-[var(--color-gray-50)]">
        <p className="text-base lg:text-lg text-[var(--color-gray-800)] leading-relaxed flex-1">
          {body}
        </p>
        <div className="flex justify-center">
          {external ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-2.5 text-sm font-bold text-white bg-[var(--color-secondary)] rounded-[var(--radius-md)] shadow-md hover:bg-[var(--color-secondary-dark)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] focus-visible:ring-offset-2"
            >
              {buttonText}
            </a>
          ) : (
            <LinkButton href={href} variant="primary" size="md">
              {buttonText}
            </LinkButton>
          )}
        </div>
      </div>
    </article>
  );
}

export default function GetInvolvedPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Get Involved" },
        ]}
      />

      <h1 className="sr-only">Get Involved</h1>

      {/* ── Hero image ─────────────────────────────────────────────── */}
      <div className="mt-6 rounded-[15px] overflow-hidden">
        <Image
          src="/images/UILC_walking_in_staged07.jpg"
          alt="Utah Independent Living Center members walking into the building."
          width={1486}
          height={660}
          className="w-full h-auto object-cover"
          priority
        />
      </div>

      {/* ── Tagline ────────────────────────────────────────────────── */}
      <p className="text-2xl lg:text-3xl font-bold text-center text-[var(--color-gray-900)] max-w-4xl mx-auto mt-12">
        Whether you donate, sponsor, or volunteer your time, you make it
        possible for people across Salt Lake, Summit, and Tooele counties to
        live without limits.
      </p>

      {/* ── Three action cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <ActionCard
          title="Donate"
          iconSrc={donateIcon}
          body="Every dollar goes directly toward keeping our services available and cost-free to anyone in our community with disabilities who needs them."
          buttonText="Donate Now"
          href={DONATE_URL}
          external
        />
        <ActionCard
          title="Volunteer"
          iconSrc={volunteerIcon}
          body="Volunteers are at the heart of our community. Whether you have a few hours or a few days a month, there's a meaningful way to contribute."
          buttonText="See Volunteer Roles"
          href="#volunteer-events"
        />
        <ActionCard
          title="Sponsorship"
          iconSrc={sponsorshipIcon}
          body="Community businesses and organizations that sponsor UILC help us expand our reach and deepen our impact. In return, we're proud to recognize your support and share your commitment to inclusion."
          buttonText="Become a Sponsor"
          href="/contact"
        />
      </div>

      {/* ── Volunteer events list ──────────────────────────────────── */}
      <section
        id="volunteer-events"
        className="scroll-mt-24 mt-20 pt-16 border-t border-[var(--color-gray-200)]"
      >
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Volunteer Roles
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-secondary)] mb-8" />

        {[
          {
            title: "Volunteer at Events and Fundraisers",
            body: "We host events throughout the year and need volunteers for setup, registration, and participant support. Join us at our next event and help create a welcoming space.",
          },
          {
            title: "Volunteer for Staff Resources and Support",
            body: "Help our staff with administrative tasks, outreach efforts, and day-to-day operations. Your support strengthens the services UILC provides to the community.",
          },
          {
            title: "Volunteer to be a Speaker",
            body: "Share your expertise at classes and workshops focused on disability rights, independent living, and inclusive community practices.",
          },
          {
            title: "Community Outreach Volunteer",
            body: "Assist with outreach efforts, share UILC resources, and help connect people with programs that support independent living.",
          },
        ].map((role) => (
          <div
            key={role.title}
            className="border-t border-[var(--color-gray-300)] py-6 md:py-8 md:flex md:items-center md:justify-between md:gap-8"
          >
            <div className="md:flex-1">
              <h3 className="text-2xl font-bold text-[var(--color-gray-900)] mb-2">
                {role.title}
              </h3>
              <p className="text-[var(--color-gray-600)] leading-relaxed">
                {role.body}
              </p>
            </div>
            <div className="mt-4 md:mt-0 md:shrink-0">
              <LinkButton href="mailto:hjuarez@uilc.org" variant="primary">
                RSVP/Sign up
              </LinkButton>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
