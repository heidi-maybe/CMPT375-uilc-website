/**
 * Get Involved Page
 * Route: /get-involved
 * Team: SUPPORT
 *
 * NOT a dropdown. Single scrollable page with sections:
 *   - Donate (#donate)
 *   - Volunteer (#volunteer)
 *   - Partner (#partner)
 *   - Advocate (#advocate)
 *
 * NOTE: The utility nav "Donate" link may point to the #donate section here.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import LinkButton from "@/components/shared/LinkButton";
import Card from "@/components/shared/Card";
import Badge from "@/components/shared/Badge";

export const metadata: Metadata = {
  title: "Get Involved",
  description: "Support the Utah Independent Living Center through donations, volunteering, partnerships, and advocacy.",
};

export default function GetInvolvedPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Get Involved" },
        ]}
      />

      <h1 className="text-3xl font-bold text-[var(--color-primary)] mt-6 mb-4">
        Get Involved
      </h1>
      <p className="text-lg text-[var(--color-gray-600)] mb-8">
        There are many ways to support the Utah Independent Living Center and our community.
      </p>

      {/* ── DONATE ── */}
      <section id="donate" className="scroll-mt-20 py-12 border-b border-[var(--color-gray-200)]">
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Donate
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-6" />

        {/* Video placeholder */}
        <div className="bg-[var(--color-gray-900)] min-h-[280px] sm:min-h-[480px] flex items-center justify-center mb-12 rounded-[var(--radius-lg)]">
          <p className="text-white text-3xl font-semibold">Video</p>
        </div>

        <h3 className="text-3xl font-bold text-[var(--color-gray-900)] mt-6 mb-2">
          Specific Donations
        </h3>
        <div className="w-full h-[3px] bg-[var(--color-secondary-light)] mb-6" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* TODO: Replace placeholders with real donation categories and images */}
          {["Advocacy Services", "Equipment Loans", "Skills Training", "Youth Programs", "Housing Assistance", "Peer Support"].map((label) => (
            <Card key={label} variant="elevated">
              <div className="bg-[var(--color-primary-dark)] h-48 w-full flex items-center justify-center mb-4 rounded-[var(--radius-md)]">
                <p className="text-white text-sm">Image placeholder</p>
              </div>
              <p className="text-[var(--color-gray-700)] text-sm">{label} — Your donation directly supports this program and the people it serves.</p>
            </Card>
          ))}
        </div>

        <h3 className="text-3xl font-bold text-[var(--color-gray-900)] mt-6 mb-2">
          General Donations
        </h3>
        <div className="w-full h-[3px] bg-[var(--color-secondary-light)] mb-6" />
        <Card variant="elevated">
          <div className="bg-[var(--color-primary-dark)] h-48 w-full flex items-center justify-center mb-4 rounded-[var(--radius-md)]">
            <p className="text-white text-sm">Image placeholder</p>
          </div>
          <p className="text-[var(--color-gray-700)] text-sm">
            General donations support UILC&apos;s overall mission and allow us to direct funds
            where they are needed most across all of our programs and services.
          </p>
        </Card>
      </section>

      {/* ── VOLUNTEER — Tawana's section ───────────────────────────────────── */}
      <section id="volunteer" className="scroll-mt-20 py-12 border-b border-[var(--color-gray-200)]">
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Volunteer
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-6" />

        {/* Wireframe-style hero image block */}
        <div className="bg-[var(--color-gray-900)] rounded-[var(--radius-lg)] min-h-[280px] sm:min-h-[360px] flex items-center justify-center mb-12">
          <p className="text-white text-3xl font-semibold">Image</p>
        </div>

        <h3 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Upcoming Volunteer Events
        </h3>
        <div className="w-full h-[3px] bg-[var(--color-secondary)] mb-8" />

        {/* Event row 1 */}
        <div className="border-t border-[var(--color-gray-300)] py-6 md:py-8 md:flex md:items-center md:justify-between md:gap-8">
          <div className="md:flex-1">
            <h4 className="text-2xl font-bold text-[var(--color-gray-900)] mb-2">
              Volunteer at Events and Fundraisers
            </h4>
            <p className="text-[var(--color-gray-600)] leading-relaxed">
              We host events throughout the year and need volunteers for setup, registration,
              and participant support. Join us at our next event and help create a welcoming space.
            </p>
          </div>
          <div className="mt-4 md:mt-0 md:shrink-0">
            <LinkButton href="mailto:hjuarez@uilc.org" variant="primary">
              RSVP/Sign up
            </LinkButton>
          </div>
        </div>

         {/* Event row 2 */}
        <div className="border-t border-[var(--color-gray-300)] py-6 md:py-8 md:flex md:items-center md:justify-between md:gap-8">
          <div className="md:flex-1">
            <h4 className="text-2xl font-bold text-[var(--color-gray-900)] mb-2">
              Volunteer for Staff Resources and Support
            </h4>
            <p className="text-[var(--color-gray-600)] leading-relaxed">
              Help our staff with administrative tasks, outreach efforts, and day-to-day operations.
              Your support strengthens the services UILC provides to the community.
            </p>
          </div>
          <div className="mt-4 md:mt-0 md:shrink-0">
            <LinkButton href="mailto:hjuarez@uilc.org" variant="primary">
              RSVP/Sign up
            </LinkButton>
          </div>
        </div>

        {/* Event row 3 */}
        <div className="border-t border-[var(--color-gray-300)] py-6 md:py-8 md:flex md:items-center md:justify-between md:gap-8">
          <div className="md:flex-1">
            <h4 className="text-2xl font-bold text-[var(--color-gray-900)] mb-2">
              Volunteer to be a Speaker
            </h4>
            <p className="text-[var(--color-gray-600)] leading-relaxed">
              Share your expertise at classes and workshops focused on disability rights,
              independent living, and inclusive community practices.
            </p>
          </div>
          <div className="mt-4 md:mt-0 md:shrink-0">
            <LinkButton href="mailto:hjuarez@uilc.org" variant="primary">
              RSVP/Sign up
            </LinkButton>
          </div>
        </div>

        {/* Event row 4 */}
        <div className="border-t border-[var(--color-gray-300)] py-6 md:py-8 md:flex md:items-center md:justify-between md:gap-8">
          <div className="md:flex-1">
            <h4 className="text-2xl font-bold text-[var(--color-gray-900)] mb-2">
              Community Outreach Volunteer
            </h4>
            <p className="text-[var(--color-gray-600)] leading-relaxed">
              Assist with outreach efforts, share UILC resources, and help connect people
              with programs that support independent living.
            </p>
          </div>
          <div className="mt-4 md:mt-0 md:shrink-0">
            <LinkButton href="mailto:hjuarez@uilc.org" variant="primary">
              RSVP/Sign up
            </LinkButton>
          </div>
        </div>
      </section>


        {/* ── PARTNER — Tawana's section ─────────────────────────────────────── */}
      <section id="partner" className="scroll-mt-20 py-12 border-b border-[var(--color-gray-200)]">
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Partner
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-6" />
        <p className="text-[var(--color-gray-600)] leading-relaxed mb-8">
          Partner with UILC to strengthen independent living in Utah through sponsorship,
          collaboration, and shared advocacy.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          <Card variant="bordered" className="h-full flex flex-col">
            <div className="flex flex-col gap-3 h-full">
              <Badge variant="primary" className="self-start">Community</Badge>
              <h3 className="text-xl font-bold text-[var(--color-gray-900)]">
                Community Partners
              </h3>
              <div className="w-full h-[2px] bg-[var(--color-secondary)]" />
              <p className="text-[var(--color-gray-600)]">
                Connect with our network of housing partners, service providers, and
                community organizations dedicated to independent living.
              </p>
              <div className="mt-auto pt-4">
                <LinkButton href="/programs" variant="primary" size="sm">
                  Explore Partners →
                </LinkButton>
              </div>
            </div>
          </Card>

          <Card variant="bordered" className="h-full flex flex-col">
            <div className="flex flex-col gap-3 h-full">
              <Badge variant="secondary" className="self-start">Sponsorship</Badge>
              <h3 className="text-xl font-bold text-[var(--color-gray-900)]">
                Businesses and Sponsorship
              </h3>
              <div className="w-full h-[2px] bg-[var(--color-secondary)]" />
              <p className="text-[var(--color-gray-600)]">
                Support our mission through corporate partnerships, grants, and
                philanthropic initiatives. Learn about sponsorship opportunities.
              </p>
              <div className="mt-auto pt-4">
                <LinkButton href="/donate" variant="primary" size="sm">
                  Become a Sponsor →
                </LinkButton>
              </div>
            </div>
          </Card>

          <Card variant="bordered" className="h-full flex flex-col">
            <div className="flex flex-col gap-3 h-full">
              <Badge variant="primary" className="self-start">Nonprofit</Badge>
              <h3 className="text-xl font-bold text-[var(--color-gray-900)]">
                Nonprofit Collaborations
              </h3>
              <div className="w-full h-[2px] bg-[var(--color-secondary)]" />
              <p className="text-[var(--color-gray-600)]">
                Join us in advocacy efforts, collaborative events, and shared initiatives
                that strengthen independent living across Utah.
              </p>
              <div className="mt-auto pt-4">
                <LinkButton href="/contact" variant="primary" size="sm">
                  Collaborate With Us →
                </LinkButton>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* ── ADVOCATE — Evan's section ────────────────────────────────────── */}
      <section id="advocate" className="scroll-mt-20 py-12">

        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Advocacy
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-6" />

        <p className="text-[var(--color-gray-600)] leading-relaxed mb-4">
          Advocacy is at the heart of everything UILC does. People with disabilities
          have the right to live, work, and participate fully in their communities, 
          and sometimes that requires speaking up, pushing back, and demanding change.
          UILC supports individuals in finding and using their voice at every level,
          from personal decisions to public policy.
        </p>
        <p className="text-[var(--color-gray-600)] leading-relaxed mb-10">
          Whether you are navigating a housing dispute, fighting for accessible
          transportation, or working to change policy at the state level, there is a
          place for you in this work. No experience is required, just a willingness
          to show up for yourself and your community.
        </p>

        {/* Opportunity cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">

          {/* Legislative Day Volunteer */}
          <Card variant="bordered">
            <div className="flex flex-col gap-3 h-full">
              <Badge variant="primary" className="self-start">Volunteer Opportunity</Badge>
              <h3 className="text-xl font-bold text-[var(--color-gray-900)]">
                Legislative Day Volunteer
              </h3>
              <div className="w-full h-[2px] bg-[var(--color-secondary)]" />
              <p className="text-[var(--color-gray-600)] leading-relaxed">
                Join UILC at the Capitol to advocate for disability rights. Meet with
                legislators, share your story, and help shape the policies that affect
                the lives of people with disabilities in Utah.
              </p>
              <div className="mt-auto pt-4">
                <LinkButton href="/contact" variant="primary" size="sm">
                  Get Involved
                </LinkButton>
              </div>
            </div>
          </Card>

          {/* Community Outreach */}
          <Card variant="bordered">
            <div className="flex flex-col gap-3 h-full">
              <Badge variant="secondary" className="self-start">Community</Badge>
              <h3 className="text-xl font-bold text-[var(--color-gray-900)]">
                Community Outreach
              </h3>
              <div className="w-full h-[2px] bg-[var(--color-secondary)]" />
              <p className="text-[var(--color-gray-600)] leading-relaxed">
                Table at events, health fairs, and community gatherings to spread
                awareness about UILC&apos;s services and connect people with the
                resources and support they need.
              </p>
              <div className="mt-auto pt-4">
                <LinkButton href="/contact" variant="primary" size="sm">
                  Get Involved
                </LinkButton>
              </div>
            </div>
          </Card>

        </div>

        <LinkButton href="/contact" variant="primary">
          Learn More About Advocacy
        </LinkButton>

      </section>
    </div>
  );
}