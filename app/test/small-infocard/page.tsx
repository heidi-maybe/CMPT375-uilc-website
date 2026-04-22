import Card from "@/components/shared/Card";
import Infocard from "@/components/shared/Infocard";
import SmallInfocard from "@/components/shared/SmallInfocard";



export default function InfocardTestPage() {
  return (
    <div className="p-8 space-y-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Info Card Component Test</h1>

      {/* --- Variants --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Variants</h2>
        <div className="flex gap-4 flex-wrap">
          <Card variant="default">This is defualt</Card>
          <Card variant="bordered">This is bordered</Card>
          <Card variant="elevated">This is elevated</Card>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">infoCard</h2>
        <div className="flex gap-4">
          <SmallInfocard
            title="Advocacy" buttonText="Link to infocard test page" link="/test/infocard"
          > Your donation helps us keep every service free for people who need it most.
          </SmallInfocard>

          <SmallInfocard
            title="Assistive Technology" buttonText="Link to link button text page" link="/test/link-button"
          > Individuals learn how to communicate and negotiate with agencies, service
            providers, employers and others in order to obtain needed benefits,
            
          </SmallInfocard>

        </div>
      </section>

    </div>
  );
}