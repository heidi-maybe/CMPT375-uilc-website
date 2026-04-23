import type { Metadata } from "next";
import Section from "@/components/shared/Section";
import { NewsletterForm } from "@/components/support/NewsletterForm";

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Sign up for updates from UILC.",
};

export default function AboutPage() {
  return (
    <>
      <header className="w-full max-w-[65%] h-auto border-b-[5px] border-[var(--color-primary-dark)] pb-2 pt-24">
        <h1 className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-4xl md:text-5xl font-black text-[var(--color-gray-900)] inline-block">
          Newsletter
        </h1>
      </header>


      <div className="w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-[var(--color-gray-900)] leading-relaxed text-lg w-full !max-w-none">
            Sign up for our newsletter to receive updates about UILC services, upcoming events, workshops, and advocacy efforts in Salt Lake, Tooele, and Summit counties.
          </p>
        </div>
      </div>


     <div className="w-full px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <NewsletterForm />
        </div>
      </div>


      <Section id="learn-more" background="light">
        <header className="max-w-[65%] border-b-[3px] border-secondary-light pb-2 mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-gray-900)]">
            Archive Latest Issues
          </h2>
        </header>
        <ul className="space-y-2 text-[#0066CC]">
           <li>• <a href="#" className="hover:underline">Placeholder Issue</a></li>
           <li>• <a href="#" className="hover:underline">Placeholder Issue</a></li>
        </ul>
      </Section>
    </>
  );
}