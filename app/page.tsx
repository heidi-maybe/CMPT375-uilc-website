import Button from "@/components/shared/Button";
import HelpSection from "@/components/help/HelpSection";
import SupportSection from "@/components/support/SupportSection";
import LearnSection from "@/components/learn/LearnSection";

export default function HomePage() {
  return (
    <>
      {/* ── Hero Section (Owner: Lauren) ──
          This uses plain HTML + Tailwind instead of shared components.
          <section> is the semantic HTML element for a thematic section.
          Tailwind utility classes handle all the styling inline. */}
      <section className="py-20 sm:py-28 bg-[var(--color-primary)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold mb-6">
              Empowering Independence for All
            </h1>
            <p className="text-lg sm:text-xl text-gray-200 mb-8">
              Utah Independent Living Center helps people with disabilities live
              independently and participate fully in their communities across Salt
              Lake, Tooele, and Summit counties.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Get Help
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="!border-white !text-white hover:!bg-white hover:!text-[var(--color-primary)]"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Help Team Section (Owner: Help Team) ── */}
      <HelpSection />

      {/* ── Support Team Section (Owner: Support Team) ── */}
      <SupportSection />

      {/* ── Learn Team Section (Owner: Learn Team) ── */}
      <LearnSection />

      {/* ── Call to Action (Owner: Lauren) ── */}
      <section className="py-16 bg-[var(--color-primary)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to Make a Difference?
            </h2>
            <p className="text-gray-200 mb-8">
              Whether you need support, want to volunteer, or would like to
              donate, we&apos;d love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg">
                Donate Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="!border-white !text-white hover:!bg-white hover:!text-[var(--color-primary)]"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
