"use client";

import Textarea from "@/components/shared/Textarea";

export default function TextareaTestPage() {
  return (
    <div className="p-8 space-y-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Textarea Component Test</h1>

      {/* Variants */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Variants</h2>
        <div className="flex gap-4 flex-wrap">
          <Textarea label="Default" placeholder="Type something..." />
          <Textarea label="With error" error="This field is required" placeholder="Type something..." />
          <Textarea label="Required textarea" required placeholder="Type something..." />
        </div>
      </section>

      {/* Row/col sizing */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Sizes</h2>
        <div className="flex items-start gap-4 flex-wrap">
          <Textarea label="Small (1 row, 20 cols)" rows={1} cols={20} placeholder="Type something..." />
          <Textarea label="Large (8 rows, 50 cols)" rows={8} cols={50} placeholder="Type something..." />
        </div>
      </section>

      {/* Disabled */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Disabled</h2>
        <div className="flex gap-4 flex-wrap">
          <Textarea label="Normal Disabled" disabled placeholder="Can't type here" />
          <Textarea label="Error Disabled" error="This field is required" disabled placeholder="Can't type here" />
        </div>
      </section>
    </div>
  );
}
