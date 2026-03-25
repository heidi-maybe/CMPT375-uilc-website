/**
 * EXAMPLE TEST PAGE — Use this as a reference for your own test page!
 *
 * This page demonstrates how to test a component by rendering every
 * variant, size, and state so you can visually verify it works correctly.
 *
 * Your test page should:
 *   1. Import your component
 *   2. Show every variant/prop combination
 *   3. Test edge cases (long text, disabled, empty, etc.)
 *   4. Live at app/test/your-component/page.tsx
 *
 * To view: run `npm run dev` and visit http://localhost:3000/test/button
 */

import Button from "@/components/shared/Button";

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
