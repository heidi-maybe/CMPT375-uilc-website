import Section from "@/components/shared/Section";

export default function SectionTestPage() {
  return (
    <main className = "min-h-screen">
      <Section
          id="white-example"
          background="white"
          aria-label="White section example"
      >
          <h2 className="text-2xl font-semibold mb-4">
              White Section
          </h2>
          <p>
              This section should be black text on a white background.
          </p>
      </Section>

      <Section
          id="light-example"
          background="light"
          aria-label="Light section example"
      >
          <h2 className="text-2xl font-semibold mb-4">
              Light Section
          </h2>
          <p>
              This section uses <code>--color-gray-50</code> and black text.
          </p>
      </Section>

export default function ButtonTestPage() {
  return (
    <div className="p-8 space-y-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Button Component Test</h1>

      {/* --- Variants --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Variants</h2>
        <div className="flex gap-4 flex-wrap">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>
      </section>

      {/* --- Sizes --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Sizes</h2>
        <div className="flex items-center gap-4 flex-wrap">
          <Button size="sm">Small</Button>
          <Button size="md">Medium (default)</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      {/* --- Disabled state --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Disabled</h2>
        <div className="flex gap-4 flex-wrap">
          <Button variant="primary" disabled>Primary Disabled</Button>
          <Button variant="secondary" disabled>Secondary Disabled</Button>
          <Button variant="outline" disabled>Outline Disabled</Button>
        </div>
      </section>

      {/* --- All combinations --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">All Variant + Size Combinations</h2>
        <div className="space-y-4">
          {(["primary", "secondary", "outline"] as const).map((variant) => (
            <div key={variant} className="flex items-center gap-4 flex-wrap">
              <span className="w-24 text-sm text-gray-500">{variant}:</span>
              <Button variant={variant} size="sm">Small</Button>
              <Button variant={variant} size="md">Medium</Button>
              <Button variant={variant} size="lg">Large</Button>
            </div>
          ))}
        </div>
      </section>

      {/* --- Edge cases --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Edge Cases</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500 mb-2">Long text:</p>
            <Button>This is a button with a really long label to test wrapping</Button>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">With className passthrough:</p>
            <Button className="w-full">Full width via className</Button>
          </div>
        </div>
      </section>
    </div>
  );
}