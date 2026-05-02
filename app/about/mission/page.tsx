/**
 * Our Mission & History
 *
 * This page demonstrates how to compose shared components into a real page.
 * Use this as a reference when building your team's pages.
 * 
 * Route: /about/mission
 * Team: LEARN
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import LinkButton from "@/components/shared/LinkButton";
import Card from "@/components/shared/Card";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Mission & History",
  description:
    "Learn about UILC's mission to empower people with disabilities and our history of service in Utah.",
};

export default function MissionPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">

      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Mission & History" },
        ]}
      />

      <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
        <h1 className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
          Mission & History
        </h1>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr_220px] mt-8">
        <div className="relative w-full h-56 md:h-72 rounded-xl overflow-hidden">
          <Image
            src="/images/uilc-utah-banner.jpg"
            alt="UILC staff and community members"
            fill
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-3">
          <LinkButton href="/contact" variant="primary" size="md" className="w-full">
            Main Office (SLC)
          </LinkButton>
          <LinkButton href="/about/team" variant="primary" size="md" className="w-full">
            Staff Members
          </LinkButton>
          <LinkButton href="/about/board" variant="primary" size="md" className="w-full">
            Board of Directors
          </LinkButton>
          <LinkButton href="/donate" variant="primary" size="md" className="w-full">
            Donate
          </LinkButton>
          <LinkButton href="/contact" variant="primary" size="md" className="w-full">
            Tooele Office
          </LinkButton>
        </div>

      </div>

      <section className="mt-10">
        <header className="border-b-[3px] border-[var(--color-secondary-light)] pb-2 mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
            OUR STORY
          </h2>
        </header>
        <div className="rounded-2xl bg-[var(--color-gray-300)]/10 border border-[var(--color-gray-300)]/20 p-6 md:p-8">
          <h3 className="text-2xl font-semibold text-[var(--color-gray-900)] mb-6">
            Rooted in community. Driven by belief.
          </h3>
          <Card>
            <p className="leading-relaxed">
              The Utah Independent Living Center (UILC) is built on the idea
              that people with disabilities should have the freedom to make
              their own choices and fully participate in their communities. As
              one of six Centers for Independent Living in Utah and part of a
              nationwide network of 400+ organizations authorized by the
              Rehabilitation Act of 1973, UILC is part of a larger movement
              focused on independence, access, and inclusion. The organization
              is disability-led and peer-driven, meaning the people closest to
              the experience help shape the support, advocacy, and services
              provided to the community.
            </p>
          </Card>
          <div className="grid gap-4 md:grid-cols-3 mt-4">
            <div className="rounded-xl bg-[var(--color-primary-dark)] text-white p-5">
              <strong className="text-2xl font-black block mb-2">1981</strong>
              <p className="text-sm leading-relaxed opacity-80">
                UILC was founded as a community-based independent living center.
              </p>
            </div>
            <div className="rounded-xl bg-[var(--color-primary-dark)] text-white p-5">
              <strong className="text-2xl font-black block mb-2">1982</strong>
              <p className="text-sm leading-relaxed opacity-80">
                UILC opened its doors and began serving Salt Lake, Summit, and Tooele Counties.
              </p>
            </div>
            <div className="rounded-xl bg-[var(--color-primary-dark)] text-white p-5">
              <strong className="text-2xl font-black block mb-2">Today</strong>
              <p className="text-sm leading-relaxed opacity-80">
                UILC continues to provide free services, advocacy, peer support, and community connection.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <header className="border-b-[3px] border-[var(--color-secondary-light)] pb-2 mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
            OUR MISSION
          </h2>
        </header>
        <div className="rounded-2xl bg-[var(--color-gray-400)]/10 border border-[var(--color-gray-400)]/20 p-6 md:p-8">
          <h3 className="text-2xl font-semibold text-[var(--color-gray-900)] mb-6">
            Empowering people to live without limits.
          </h3>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <p className="leading-relaxed">
                Our mission is to empower people with disabilities to live
                independently and participate fully in their communities — at no
                cost, without barriers, and without anyone telling them what
                their life should look like.
              </p>
            </Card>
            <Card>
              <p className="leading-relaxed">
                We do this through free services, peer support, skills training,
                advocacy, and community connection. We meet people where they are
                and walk alongside them as they define and pursue their own
                vision of independence.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <header className="border-b-[3px] border-[var(--color-secondary-light)] pb-2 mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
            OUR VISION
          </h2>
        </header>
        <div className="rounded-2xl bg-[var(--color-primary-dark)] px-8 py-8 md:py-10">
          <p className="text-white leading-relaxed">
            A Utah where every person with a disability has the resources,
            support, and opportunity to live fully and independently — on their
            own terms.
          </p>
        </div>
      </section>

      <section className="mt-10">
        <header className="border-b-[3px] border-[var(--color-secondary-light)] pb-2 mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
            OUR VALUES
          </h2>
        </header>
        <div className="rounded-2xl bg-[var(--color-gray-400)]/10 border border-[var(--color-gray-400)]/20 p-6 md:p-8">
          <h3 className="text-2xl font-semibold text-[var(--color-gray-900)] mb-6">
            Guided by the independent living philosophy.
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl bg-[var(--color-primary-dark)]/8 border border-[var(--color-primary-dark)]/15 p-5 flex items-center">
              <p className="text-[var(--color-gray-900)] leading-relaxed text-sm">
                The independent living movement was built by disabled people, for
                disabled people. These core values shape everything we do.
              </p>
            </div>

            <Card>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-2">
                Self-determination
              </p>
              <p className="leading-relaxed text-sm">
                You are the expert on your own life. We support your goals — not ours.
                Every service, every interaction, and every decision at UILC starts with that.
              </p>
            </Card>

            <Card>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-2">
                Disability-led
              </p>
              <p className="leading-relaxed text-sm">
                At least 51% of our staff and board are people with disabilities. This
                isn&apos;t just a federal requirement — it&apos;s who we are. Lived experience
                isn&apos;t a bonus here, it&apos;s the foundation.
              </p>
            </Card>

            <Card>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-2">
                Inclusion
              </p>
              <p className="leading-relaxed text-sm">
                We believe every person belongs fully in their community — not in an
                institution, not on the margins, but right in the middle of everyday life.
              </p>
            </Card>

            <Card>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-2">
                Peer support
              </p>
              <p className="leading-relaxed text-sm">
                Some of the most powerful guidance comes from someone who has been there.
                Peer support is at the heart of everything we do.
              </p>
            </Card>

            <Card>
              <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-2">
                Systems change
              </p>
              <p className="leading-relaxed text-sm">
                We don&apos;t just help individuals navigate barriers — we work to tear those
                barriers down. Through advocacy, public policy, and grassroots organizing,
                we fight for a world that works for everyone.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}