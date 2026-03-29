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
import Card from "@/components/shared/Card"
import Image from 'next/image';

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
      <p className="text-lg text-gray-600 mb-8">
        There are many ways to support the Utah Independent Living Center and our community.
      </p>

      {/* ── DONATE ───────────────────────────────────────────────────────────
           TODO: teammate — fill this section out
      ──────────────────────────────────────────────────────────────────────── */}
      <section id="donate" className="scroll-mt-20 py-12 border-b border-[var(--color-gray-200)]">
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2 ">
          Donate
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-6" />
        <div className="bg-black  min-h-[280px] sm:min-h-[480px] flex items-center justify-center mb-12">
          <p className="text-white text-3xl font-semibold">Video</p>
        </div>       
         <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mt-6 mb-2">
          Specific Donations
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-secondary-light)] mb-6" />
        <div className="inline flex">
          <div className="flex flex-wrap gap-6">
            <div><Image src="" alt="donation1" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px] p-0"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
            <div><Image src="" alt="donation2" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
            <div><Image src="" alt="donation3" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
            <div><Image src="" alt="donation4" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
            <div><Image src="" alt="donation5" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
            <div><Image src="" alt="donation6" className="bg-[var(--color-primary-dark)] h-50 w-full shadow-[var(--shadow-lg)]"></Image><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>

          </div>
        </div>
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mt-6 mb-2">
          General Donations
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-secondary-light)] mb-6" />
          <div className="flex flex-wrap gap-6">
            <div><img className="bg-[var(--color-primary-dark)] h-50 w-full"></img><Card variant="elevated" className="rounded-none w-[298.8px]"><p>Individuals learn how to communicate and negotiate with agencies, service providers, employers and others in order to obtain needed benefits, services or accommodations</p></Card></div>
          </div>

      </section>

      {/* ── VOLUNTEER — Tawana's section ───────────────────────────────────── */}
      <section id="volunteer" className="scroll-mt-20 py-12 border-b border-[var(--color-gray-200)]">
        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Volunteer
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-6" />

        {/* Wireframe-style hero image block */}
        <div className="bg-black rounded-[var(--radius-lg)] min-h-[280px] sm:min-h-[360px] flex items-center justify-center mb-12">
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
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              Community Partners
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              Connect with our network of housing partners, service providers, and
              community organizations dedicated to independent living.
            </p>
            <div className="mt-auto pt-2">
              <LinkButton href="/programs" className="text-[var(--color-primary)] font-semibold hover:underline">
                Explore Partners →
              </LinkButton>
            </div>
          </Card>

          <Card variant="bordered" className="h-full flex flex-col">
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              Businesses and Sponsorship
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              Support our mission through corporate partnerships, grants, and
              philanthropic initiatives. Learn about sponsorship opportunities.
            </p>
            <div className="mt-auto pt-2">
              <LinkButton href="/donate" className="text-[var(--color-primary)] font-semibold hover:underline">
                Become a Sponsor →
              </LinkButton>
            </div>
          </Card>
          
          <Card variant="bordered" className="h-full flex flex-col">
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              Nonprofit Collaborations
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              Join us in advocacy efforts, collaborative events, and shared initiatives
              that strengthen independent living across Utah.
            </p>
            <div className="mt-auto pt-2">
              <LinkButton href="/contact" className="text-[var(--color-primary)] font-semibold hover:underline">
                Collaborate With Us →
              </LinkButton>
            </div>
          </Card>
        </div>
      </section>

      {/* ── ADVOCATE — Evan's section ────────────────────────────────────── */}
      <section id="advocate" className="scroll-mt-20 py-12">

        <h2 className="text-3xl font-bold text-[var(--color-gray-900)] mb-2">
          Advocacy
        </h2>
        <div className="w-full h-[3px] bg-[var(--color-primary)] mb-10" />

        {/* Sub-section 1: Advocacy */}
        <div className="mb-16">
          <p className="text-[var(--color-gray-600)] leading-relaxed mb-4">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex 
            sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis 
            convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla 
            lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. 
            Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra 
            inceptos himenaeos.
          </p>
          <p className="text-[var(--color-gray-600)] leading-relaxed mb-4">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae 
            pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean 
            sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa 
            nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. 
            Ad litora torquent per conubia nostra inceptos himenaeos.
          </p>
          <p className="text-[var(--color-gray-600)] leading-relaxed mb-8">
            Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae 
            pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean 
            sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa 
            nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. 
            Ad litora torquent per conubia nostra inceptos himenaeos.
          </p>
          <LinkButton href="/app/about/advocacy" variant="primary">
            Learn More
          </LinkButton>
        </div>
      </section>
    </div>
  );
}