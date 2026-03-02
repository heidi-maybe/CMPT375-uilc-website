import Tabs from "@/components/shared/Tabs";

export default function TestPage() {
  return (
    <div className="p-8 space-y-4">
      <h1 className="text-2xl font-bold">Testing Tabs</h1>
      <Tabs
        tabs={[
          {
            label: "Services",
            content: <p>Our core services include independent living skills, equipment loans, and advocacy.</p>,
          },
          {
            label: "Eligibility",
            content: <p>Any person with a disability in Salt Lake, Tooele, or Summit County is eligible.</p>,
          },
          {
            label: "Hours",
            content: <p>Monday–Friday, 9:00 AM – 5:00 PM. Closed on federal holidays.</p>,
          },
        ]}
      />
    </div>
  );
}