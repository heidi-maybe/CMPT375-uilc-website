/**
 * TEST PAGE — LinkButton Component
 * To view: http://localhost:3000/test/link-button
 */

import LinkButton from "@/components/shared/LinkButton";

export default function LinkButtonTestPage() {
  return (
    <div className="p-8 space-y-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">LinkButton Component Test</h1>

      {/* --- Variants --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Variants</h2>
        <div className="flex gap-4 flex-wrap">
          <LinkButton href="/test/link-button" variant="primary">Primary</LinkButton>
          <LinkButton href="/test/link-button" variant="secondary">Secondary</LinkButton>
          <LinkButton href="/test/link-button" variant="outline">Outline</LinkButton>
        </div>
      </section>

      {/* --- Sizes --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Sizes</h2>
        <div className="flex items-center gap-4 flex-wrap">
          <LinkButton href="/test/link-button" size="sm">Small</LinkButton>
          <LinkButton href="/test/link-button" size="md">Medium (default)</LinkButton>
          <LinkButton href="/test/link-button" size="lg">Large</LinkButton>
        </div>
      </section>

      {/* --- External link --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">External Link</h2>
        <p className="text-sm text-gray-500">
          These open in a new tab with <code>target=&quot;_blank&quot;</code> and <code>rel=&quot;noopener noreferrer&quot;</code>.
        </p>
        <div className="flex gap-4 flex-wrap">
          <LinkButton href="https://uilc.org" external variant="primary">Visit UILC.org ↗</LinkButton>
          <LinkButton href="https://uilc.org" external variant="outline">External Outline ↗</LinkButton>
        </div>
      </section>

      {/* --- Internal link --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Internal Link</h2>
        <p className="text-sm text-gray-500">
          These use Next.js client-side navigation (no <code>target</code> or <code>rel</code> added).
        </p>
        <div className="flex gap-4 flex-wrap">
          <LinkButton href="/help/services">View Services</LinkButton>
          <LinkButton href="/learn/donate" variant="secondary" size="lg">Donate Now</LinkButton>
        </div>
      </section>

      {/* --- All combinations --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">All Variant + Size Combinations</h2>
        <div className="space-y-4">
          {(["primary", "secondary", "outline"] as const).map((variant) => (
            <div key={variant} className="flex items-center gap-4 flex-wrap">
              <span className="w-24 text-sm text-gray-500">{variant}:</span>
              <LinkButton href="/test/link-button" variant={variant} size="sm">Small</LinkButton>
              <LinkButton href="/test/link-button" variant={variant} size="md">Medium</LinkButton>
              <LinkButton href="/test/link-button" variant={variant} size="lg">Large</LinkButton>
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
            <LinkButton href="/test/link-button">This is a link button with a really long label to test wrapping</LinkButton>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">With className passthrough (full width):</p>
            <LinkButton href="/test/link-button" className="w-full">Full width via className</LinkButton>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">Renders as an &lt;a&gt; tag (not &lt;button&gt;):</p>
            <LinkButton href="/test/link-button" variant="outline">Inspect me &mdash; I&apos;m an &lt;a&gt; tag</LinkButton>
          </div>
        </div>
      </section>
    </div>
  );
}
