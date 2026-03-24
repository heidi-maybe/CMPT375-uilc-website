import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      {/* ── Hero Section (Owner: Lauren) ──
          Full-width background image with dark overlay and mission text.
          Based on UILC wireframe design. */}
      <section className="relative min-h-[400px] sm:min-h-[500px] flex items-center">
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          className="object-cover object-[center_25%]"
          priority
          aria-hidden="true"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-[var(--color-primary-dark)]/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-2xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-snug">
              Assisting people with disabilities to become more independent!
            </h1>
            <p className="mt-4 text-lg sm:text-xl text-gray-100">
              A non-residential agency serving Salt Lake, Summit, and Tooele
              Counties.
            </p>
            <Link
              href="/programs"
              className="inline-flex items-center mt-8 px-8 py-4 text-lg font-bold text-white bg-[var(--color-secondary)] rounded-[var(--radius-md)] shadow-lg hover:bg-[var(--color-secondary-dark)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary-dark)]"
            >
              Get Help
              <svg
                className="ml-2 h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M3 10a.75.75 0 01.75-.75h10.638l-3.96-3.96a.75.75 0 111.06-1.06l5.25 5.25a.75.75 0 010 1.06l-5.25 5.25a.75.75 0 11-1.06-1.06l3.96-3.96H3.75A.75.75 0 013 10z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Get Started Section (Owner: Lauren) ──
          Three pathway cards linking to the main audience areas.
          Icons are inline SVGs for scalability and easy theming. */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-gray-900)] border-b-[3px] border-[var(--color-secondary)] pb-2 inline-block">
              Get Started
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
            {/* I need help */}
            <Link
              href="/programs"
              className="group block rounded-[var(--radius-lg)] bg-[var(--color-primary)] p-8 text-center text-white transition-colors hover:bg-[var(--color-primary-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
            >
              <p className="text-lg font-semibold mb-4">I need help</p>
              <Image
                src="/images/hands.svg"
                alt=""
                width={80}
                height={80}
                className="mx-auto mb-4"
                aria-hidden="true"
              />
              <p className="font-medium text-gray-100">
                Member Resources
                <br />
                &amp; Services
              </p>
            </Link>

            {/* I want to learn */}
            <Link
              href="/about"
              className="group block rounded-[var(--radius-lg)] bg-[var(--color-primary)] p-8 text-center text-white transition-colors hover:bg-[var(--color-primary-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
            >
              <p className="text-lg font-semibold mb-4">I want to learn</p>
              <Image
                src="/images/pencil.svg"
                alt=""
                width={80}
                height={80}
                className="mx-auto mb-4"
                aria-hidden="true"
              />
              <p className="font-medium text-gray-100">
                Donors, Advocates,
                <br />
                Partners
              </p>
            </Link>

            {/* I want to support */}
            <Link
              href="/get-involved"
              className="group block rounded-[var(--radius-lg)] bg-[var(--color-primary)] p-8 text-center text-white transition-colors hover:bg-[var(--color-primary-light)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2"
            >
              <p className="text-lg font-semibold mb-4">I want to support</p>
              <Image
                src="/images/hand-heart.svg"
                alt=""
                width={80}
                height={80}
                className="mx-auto mb-4"
                aria-hidden="true"
              />
              <p className="font-medium text-gray-100">
                Staff &amp; Volunteer
                <br />
                Resources
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Events Calendar Section (Owner: Lauren) ──
          Placeholder for Google Calendar integration.
          Will be replaced with actual calendar embed post-user-testing. */}
      <section className="py-12 sm:py-16 bg-[var(--color-gray-50)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--color-gray-900)] border-b-[3px] border-[var(--color-secondary)] pb-2 inline-block">
              Events Calendar
            </h2>
          </div>

          {/* Calendar placeholder — replace with Google Calendar embed */}
          <div className="bg-white rounded-[var(--radius-lg)] border border-[var(--color-gray-200)] p-8 sm:p-12 text-center">
            <svg
              className="mx-auto h-16 w-16 text-[var(--color-gray-300)] mb-4"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="8"
                y="12"
                width="48"
                height="44"
                rx="4"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path d="M8 24h48" stroke="currentColor" strokeWidth="2.5" />
              <path
                d="M20 8v8M44 8v8"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <rect x="16" y="30" width="8" height="6" rx="1" fill="currentColor" />
              <rect x="28" y="30" width="8" height="6" rx="1" fill="currentColor" />
              <rect x="40" y="30" width="8" height="6" rx="1" fill="currentColor" />
              <rect x="16" y="40" width="8" height="6" rx="1" fill="currentColor" />
              <rect x="28" y="40" width="8" height="6" rx="1" fill="currentColor" />
              <rect x="40" y="40" width="8" height="6" rx="1" fill="currentColor" />
            </svg>
            <p className="text-[var(--color-gray-500)] text-lg mb-2">
              Events calendar coming soon
            </p>
            <p className="text-[var(--color-gray-600)] text-sm">
              Check back for upcoming workshops, training sessions, and community
              events.
            </p>
            <Link
              href="/calendar"
              className="inline-flex items-center mt-6 text-[var(--color-primary)] font-semibold hover:text-[var(--color-primary-light)] transition-colors"
            >
              View Calendar Page
              <svg
                className="ml-2 h-4 w-4"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 3l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
