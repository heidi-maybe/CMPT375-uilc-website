/**
 * ALERT COMPONENT TEST PAGE
 *
 * This page demonstrates all Alert variants and props for visual testing.
 * 
 * To view: run `npm run dev` and visit http://localhost:3000/test/alert
 */

import Alert from "@/components/shared/Alert";

export default function AlertTestPage() {
  return (
    <div className="p-8 space-y-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Alert Component Test</h1>

      {/* --- Variants --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Variants</h2>
        <div className="space-y-2">
          <Alert variant="info">This is an info alert.</Alert>
          <Alert variant="success">This is a success alert.</Alert>
          <Alert variant="warning">This is a warning alert.</Alert>
          <Alert variant="error">This is an error alert.</Alert>
        </div>
      </section>

      {/* --- Edge cases --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Edge Cases</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500 mb-2">Long text:</p>
            <Alert variant="info">
              This is an info alert with a really long message to test wrapping and layout. 
              It should still look readable and the left border should remain visible.
            </Alert>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">With className passthrough:</p>
            <Alert variant="success" className="w-full text-center">
              Full width success alert via className passthrough
            </Alert>
          </div>
        </div>
      </section>
    </div>
  );
}