import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import { NewsletterForm } from "@/components/support/NewsletterForm";
// import Section from "@/components/shared/Section"; // restore when uncommenting Archive section below

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Sign up for updates from UILC.",
};

export default function NewsletterPage() {
  return (
    <>
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about" },
            { label: "Newsletter" },
          ]}
        />

        <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
          <h1 className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
            Newsletter
          </h1>
        </header>

        <p className="mt-6 text-[var(--color-gray-900)] leading-relaxed text-lg">
          Sign up for our newsletter to receive updates about UILC services, upcoming events, workshops, and advocacy efforts in Salt Lake, Tooele, and Summit counties.
        </p>

        <div className="mt-8 pb-12">
          <NewsletterForm />
        </div>
      </div>

      {/*
        Archive section hidden until past issues are linked. To re-enable:
        uncomment this block and replace the placeholder list with real
        issue titles + URLs.

        <Section id="learn-more" background="light">
          <header className="border-b-[3px] border-[var(--color-secondary-light)] pb-2 mb-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
              Archive Latest Issues
            </h2>
          </header>
          <ul className="space-y-2 text-[#0066CC]">
             <li>• <a href="#" className="hover:underline">Placeholder Issue</a></li>
             <li>• <a href="#" className="hover:underline">Placeholder Issue</a></li>
          </ul>
        </Section>
      */}
    </>
  );
}