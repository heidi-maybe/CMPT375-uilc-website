import Card from "@/components/shared/Card";
import Infocard from "@/components/shared/Infocard";



export default function InfocardTestPage() {
  return (
    <div className="p-8 space-y-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Info Card Component Test</h1>

      {/* --- Variants --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Variants</h2>
        <div className="flex gap-4 flex-wrap">
          <Card variant="default">This is default</Card>
          <Card variant="bordered">This is bordered</Card>
          <Card variant="elevated">This is elevated</Card>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">infoCard</h2>
        <div className="flex gap-4">
          <Infocard
            title="Advocacy"
          > Individuals learn how to communicate and negotiate with agencies, service
            providers, employers and others in order to obtain needed benefits,
            services or accommodations
          </Infocard>

          <Infocard
            title="Assistive Technology"
          > Individuals learn how to communicate and negotiate with agencies, service
            providers, employers and others in order to obtain needed benefits,
            services or accommodations blah blah blah blah blah blahblah blah blah blah 
            blah blahblah blah blah blah blah blahblah blah blah blah blah blah
            blah blah blah blah blah blah blah blah blah blah blah blah
            blah blah blah blah blah blah blah blah blah blah blah blah 
          </Infocard>

        </div>
      </section>

    </div>
  );
}