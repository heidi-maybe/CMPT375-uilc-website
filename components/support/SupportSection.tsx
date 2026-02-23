/**
 * SupportSection - Landing page section for the Support team
 *
 * OWNER: Support Team
 * This component appears on the landing page and showcases
 * ways to support UILC (volunteering, staff resources).
 *
 * Uses shared components: Card, Button
 */
import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";

export default function SupportSection() {
  return (
    <section className="py-16 bg-[var(--color-gray-50)]" id="support">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[var(--color-gray-900)] mb-4">
          Support Our Mission
        </h2>
        <p className="text-center text-[var(--color-gray-500)] mb-12 max-w-2xl mx-auto">
          Your support helps us serve over 3,000 people with disabilities across
          Utah each year.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* TODO: Support team - Replace placeholder cards with real content */}
          <Card variant="elevated">
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              Volunteer
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              Join our team of dedicated volunteers making a difference in the
              lives of people with disabilities.
            </p>
            <Button variant="secondary" size="sm">
              Get Involved
            </Button>
          </Card>

          <Card variant="elevated">
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              Upcoming Events
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              Attend our workshops, training sessions, and community events.
            </p>
            <Button variant="secondary" size="sm">
              View Events
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
