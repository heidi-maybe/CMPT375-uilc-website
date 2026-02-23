/**
 * LearnSection - Landing page section for the Learn team
 *
 * OWNER: Learn Team
 * This component appears on the landing page and showcases
 * information for donors, legislators, and the public.
 *
 * Uses shared components: Card, Button
 */
import Card from "@/components/shared/Card";
import Button from "@/components/shared/Button";

export default function LearnSection() {
  return (
    <section className="py-16 bg-white" id="learn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[var(--color-gray-900)] mb-4">
          Learn About UILC
        </h2>
        <p className="text-center text-[var(--color-gray-500)] mb-12 max-w-2xl mx-auto">
          Discover who we are, what we do, and how we impact lives across Salt
          Lake, Tooele, and Summit counties.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* TODO: Learn team - Replace placeholder cards with real content */}
          <Card variant="bordered">
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              About Us
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              Learn about our mission, history, and the communities we serve.
            </p>
            <Button variant="outline" size="sm">
              Our Story
            </Button>
          </Card>

          <Card variant="bordered">
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              Impact &amp; Reports
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              See the impact of our programs through data and success stories.
            </p>
            <Button variant="outline" size="sm">
              View Reports
            </Button>
          </Card>

          <Card variant="bordered">
            <h3 className="text-xl font-semibold text-[var(--color-primary)] mb-3">
              Donate
            </h3>
            <p className="text-[var(--color-gray-600)] mb-4">
              Help us continue empowering independence for people with
              disabilities in Utah.
            </p>
            <Button variant="secondary" size="sm">
              Make a Donation
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
}
