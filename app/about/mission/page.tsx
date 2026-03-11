/**
 * EXAMPLE PAGE: Our Mission & History
 *
 * This page demonstrates how to compose shared components into a real page.
 * Use this as a reference when building your team's pages.
 *
 * Components used:
 *   - Breadcrumb  (navigation context)
 *   - Card        (content grouping)
 *   - Badge       (labels/tags)
 *   - Accordion   (expandable content)
 *   - Button      (calls to action)
 *   - LinkButton  (navigation CTAs)
 *   - Tabs        (tabbed content)
 *   - Alert       (callout messages)
 *   - ContactInfo (contact details)
 *
 * Route: /about/mission
 * Team: LEARN
 */

import Breadcrumb from "@/components/shared/Breadcrumb";
import Card from "@/components/shared/Card";
import Badge from "@/components/shared/Badge";
import Accordion from "@/components/shared/Accordion";
import Button from "@/components/shared/Button";
import LinkButton from "@/components/shared/LinkButton";
import Tabs from "@/components/shared/Tabs";
import Alert from "@/components/shared/Alert";
import ContactInfo from "@/components/shared/ContactInfo";

// -- Page metadata (Next.js App Router pattern) --
// This sets the browser tab title to "Our Mission & History | UILC"
// because layout.tsx uses the template "%s | UILC"
export const metadata = {
  title: "Our Mission & History",
  description:
    "Learn about UILC's mission to empower people with disabilities and our history of service in Utah.",
};

export default function MissionPage() {
  // -- Data for components --
  // In a real page, this might come from a CMS or API.
  // For now, define it directly in the component.

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Our Mission & History" }, // last item = current page, no href
  ];

  const historyItems = [
    {
      title: "1982 — Founded",
      content: (
        <p>
          UILC was established to serve people with disabilities in the Salt Lake
          Valley, providing independent living skills training and advocacy.
        </p>
      ),
    },
    {
      title: "1995 — Expanded Services",
      content: (
        <p>
          Added assistive technology services, housing assistance, and the
          equipment loan program to meet growing community needs.
        </p>
      ),
    },
    {
      title: "2010 — Statewide Advocacy",
      content: (
        <p>
          Became a leading voice in disability rights legislation in Utah,
          working with state legislators on accessibility and housing policy.
        </p>
      ),
    },
    {
      title: "Today — Serving Three Counties",
      content: (
        <p>
          UILC now serves Salt Lake, Tooele, and Summit counties with over a
          dozen programs and services, helping hundreds of people each year live
          independently.
        </p>
      ),
    },
  ];

  const impactTabs = [
    {
      label: "By the Numbers",
      content: (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card variant="bordered">
            <p className="text-3xl font-bold text-[var(--color-primary)]">
              500+
            </p>
            <p className="text-sm text-[var(--color-gray-600)]">
              People served annually
            </p>
          </Card>
          <Card variant="bordered">
            <p className="text-3xl font-bold text-[var(--color-primary)]">
              13
            </p>
            <p className="text-sm text-[var(--color-gray-600)]">
              Programs &amp; services
            </p>
          </Card>
          <Card variant="bordered">
            <p className="text-3xl font-bold text-[var(--color-primary)]">3</p>
            <p className="text-sm text-[var(--color-gray-600)]">
              Counties served
            </p>
          </Card>
        </div>
      ),
    },
    {
      label: "Our Values",
      content: (
        <ul className="space-y-2 text-[var(--color-gray-700)]">
          <li className="flex items-start gap-2">
            <Badge variant="primary">Core</Badge>
            <span>
              <strong>Independence</strong> — Every person deserves the tools and
              support to live on their own terms.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Badge variant="primary">Core</Badge>
            <span>
              <strong>Accessibility</strong> — Services and information must be
              available to everyone, regardless of ability.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Badge variant="primary">Core</Badge>
            <span>
              <strong>Advocacy</strong> — We stand with our community to fight for
              rights and policy change.
            </span>
          </li>
        </ul>
      ),
    },
    {
      label: "Service Areas",
      content: (
        <div className="flex flex-wrap gap-2">
          <Badge variant="success">Salt Lake County</Badge>
          <Badge variant="success">Tooele County</Badge>
          <Badge variant="success">Summit County</Badge>
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* ── Breadcrumb ── */}
      <Breadcrumb items={breadcrumbItems} />

      {/* ── Page Header ── */}
      <div>
        <h1 className="text-4xl sm:text-5xl font-bold text-[var(--color-gray-900)]">
          Our Mission &amp; History
        </h1>
        <p className="mt-4 text-lg text-[var(--color-gray-600)]">
          Empowering people with disabilities to live independently and
          participate fully in their communities since 1982.
        </p>
      </div>

      {/* ── Mission Statement (Card + Alert) ── */}
      <Card variant="elevated">
        <h2 className="text-2xl font-bold text-[var(--color-gray-900)] mb-4">
          Our Mission
        </h2>
        <p className="text-[var(--color-gray-700)] leading-relaxed">
          The Utah Independent Living Center empowers people with disabilities to
          live independently and participate fully in their communities. We
          provide skills training, assistive technology, advocacy, and peer
          support — all driven by the belief that every person has the right to
          direct their own life.
        </p>

        <Alert variant="info" className="mt-4">
          UILC is one of over 400 Centers for Independent Living across the
          United States, part of a national network established by the
          Rehabilitation Act.
        </Alert>
      </Card>

      {/* ── History Timeline (Accordion) ── */}
      <div>
        <h2 className="text-2xl font-bold text-[var(--color-gray-900)] mb-4">
          Our History
        </h2>
        <Accordion items={historyItems} />
      </div>

      {/* ── Impact (Tabs) ── */}
      <div>
        <h2 className="text-2xl font-bold text-[var(--color-gray-900)] mb-4">
          Our Impact
        </h2>
        <Tabs tabs={impactTabs} />
      </div>

      {/* ── Call to Action (Buttons + LinkButton) ── */}
      <Card variant="bordered">
        <h2 className="text-2xl font-bold text-[var(--color-gray-900)] mb-2">
          Get Involved
        </h2>
        <p className="text-[var(--color-gray-600)] mb-4">
          Want to support our mission? There are many ways to help.
        </p>
        <div className="flex flex-wrap gap-3">
          <LinkButton href="/get-involved" variant="primary">
            Volunteer or Partner
          </LinkButton>
          <LinkButton href="/donate" variant="secondary">
            Make a Donation
          </LinkButton>
          <LinkButton href="/contact" variant="outline">
            Contact Us
          </LinkButton>
        </div>
      </Card>

      {/* ── Contact Info ── */}
      <div>
        <h2 className="text-2xl font-bold text-[var(--color-gray-900)] mb-4">
          Reach Us
        </h2>
        <ContactInfo variant="compact" />
      </div>
    </div>
  );
}
