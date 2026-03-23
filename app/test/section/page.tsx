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

      <Section
          id="primary-example"
          background="primary"
          aria-label="Primary section example"
      >
          <h2 className="text-2xl font-semibold mb-4">
              Light Section
          </h2>
          <p>
              This section uses <code>--color-primary</code> and white text.
          </p>
      </Section>

      <Section
          id="dark-example"
          background="dark"
          aria-label="Dark section example"
      >
          <h2 className="text-2xl font-semibold mb-4">
              Dark Section
          </h2>
          <p>
              This section uses <code>--color-primary-dark</code> and white text.
          </p>
      </Section>
    </main>
  );
}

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

      <Section
          id="primary-example"
          background="primary"
          aria-label="Primary section example"
      >
          <h2 className="text-2xl font-semibold mb-4">
              Light Section
          </h2>
          <p>
              This section uses <code>--color-primary</code> and white text.
          </p>
      </Section>

      <Section
          id="dark-example"
          background="dark"
          aria-label="Dark section example"
      >
          <h2 className="text-2xl font-semibold mb-4">
              Dark Section
          </h2>
          <p>
              This section uses <code>--color-primary-dark</code> and white text.
          </p>
      </Section>
    </main>
  );
}
