import Infocard from "@/components/shared/Infocard";

export default function InfocardTestPage() {
  return (
    <div className="p-8 space-y-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Infocard Component Test</h1>

      {/* Default with fallback icon */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Default (fallback icon)</h2>
        <Infocard title="Advocacy">
          We advocate for the rights of people with disabilities at local,
          state, and federal levels.
        </Infocard>
      </section>

      {/* Custom icon */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Custom Icon</h2>
        <Infocard
          title="Housing"
          iconSrc="/images/advocacyIcon.svg"
          iconAlt="Housing assistance icon"
        >
          Our housing program helps people find and maintain accessible,
          affordable housing in their communities.
        </Infocard>
      </section>

      {/* Multiple cards in a grid */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Card Grid</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Infocard title="Skills Training">
            Independent living skills training for daily life.
          </Infocard>
          <Infocard title="Peer Support">
            Connect with others who share similar experiences.
          </Infocard>
          <Infocard title="Technology">
            Assistive technology assessments and equipment loans.
          </Infocard>
        </div>
      </section>
    </div>
  );
}
