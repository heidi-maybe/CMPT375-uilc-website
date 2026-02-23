/**
 * Support Page - Main page for the Support team
 *
 * OWNER: Support Team
 * Audience: Staff, volunteers, and those wanting to get involved
 */
export default function SupportPage() {
  return (
    <>
      <section className="py-16 bg-[var(--color-primary)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-center">
            Support UILC
          </h1>
          <p className="text-center text-gray-200 mt-4 max-w-2xl mx-auto">
            Get involved with UILC through volunteering, events, and staff
            resources.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* TODO: Support team - Build out this page */}
          <p className="text-center text-[var(--color-gray-500)]">
            Support team content coming soon. This page will include volunteer
            opportunities, events, and staff resources.
          </p>
        </div>
      </section>
    </>
  );
}
