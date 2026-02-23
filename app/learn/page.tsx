/**
 * Learn Page - Main page for the Learn team
 *
 * OWNER: Learn Team
 * Audience: Donors, legislators, general public
 */
export default function LearnPage() {
  return (
    <>
      <section className="py-16 bg-[var(--color-primary)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-center">
            Learn About UILC
          </h1>
          <p className="text-center text-gray-200 mt-4 max-w-2xl mx-auto">
            Discover our mission, impact, and how you can support independent
            living in Utah.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* TODO: Learn team - Build out this page */}
          <p className="text-center text-[var(--color-gray-500)]">
            Learn team content coming soon. This page will include information
            about UILC, impact reports, and donation options.
          </p>
        </div>
      </section>
    </>
  );
}
