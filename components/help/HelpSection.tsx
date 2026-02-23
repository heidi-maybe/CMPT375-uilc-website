/**
 * HelpSection - Landing page section for the Help team
 *
 * OWNER: Help Team
 * This component appears on the landing page and showcases
 * services available to members/people with disabilities.
 *
 * Uses shared components: Card, Button
 */
import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";

export default function HelpSection() {
  return (
    <section className="py-16 bg-white" id="help">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[var(--color-gray-900)] mb-4">
          How We Can Help
        </h2>
        <p className="text-center text-[var(--color-gray-500)] mb-12 max-w-2xl mx-auto">
          We provide a range of services to support people with disabilities in
          living independently.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* TODO: Help team - Replace placeholder cards with real services */}
          <Card variant="bordered">
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              Independent Living Skills
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              Learn essential skills for daily living, from cooking to managing
              finances.
            </p>
            <Button variant="outline" size="sm">
              Learn More
            </Button>
          </Card>

          <Card variant="bordered">
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              Equipment Loan Bank
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              Borrow assistive equipment like wheelchairs, walkers, and daily
              living aids at no cost.
            </p>
            <Button variant="outline" size="sm">
              Browse Equipment
            </Button>
          </Card>

          <Card variant="bordered">
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              Advocacy &amp; Support
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              Get help navigating systems, understanding your rights, and
              advocating for yourself.
            </p>
            <Button variant="outline" size="sm">
              Get Started
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
