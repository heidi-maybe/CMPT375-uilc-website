/**
 * Help Page - Main page for the Help team
 *
 * OWNER: Help Team
 * Audience: Members / people with disabilities seeking services
 */
export default function HelpPage() {
  return (
    <>
      <section className="py-16 bg-[var(--color-primary)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-center">
            Get Help
          </h1>
          <p className="text-center text-gray-200 mt-4 max-w-2xl mx-auto">
            Utah Independent Living Center provides services and resources to help
            people with disabilities live independently.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* TODO: Help team - Build out this page */}
          <p className="text-center text-[var(--color-gray-500)]">
            Help team content coming soon. This page will include services,
            resources, and contact information for members.
          </p>
        </div>
      </section>
    </>
  );
}
