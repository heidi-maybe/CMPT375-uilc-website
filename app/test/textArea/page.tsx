import Textarea from "@/components/shared/Textarea";

export default function TextAreaTestPage() {
  return (
    <div className="p-8 space-y-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Textarea Component Test</h1>

      {/* --- Variants --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Variants</h2>
        <div className="flex gap-4 flex-wrap">
          <Textarea label="Default" placeholder="Type something..." />
          <Textarea label="With error" error="This field is required" placeholder="Type something..." />
          <Textarea label="Required textarea" required placeholder="Type something..." />
        </div>
      </section>

      {/* --- Rows and Column changing --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Sizes</h2>
        <div className="flex items-center gap-4 flex-wrap">
          <Textarea label="1 rows and 1 cols" rows={1} cols={1} placeholder="Type something..." />
          <Textarea label="50 rows and 50 cols" rows={50} cols={50} placeholder="Type something..." />
        </div>
      </section>

      {/* --- Disabled state --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Disabled</h2>
        <div className="flex gap-4 flex-wrap">
          <Textarea label="Normal Disabled" disabled placeholder="Type something..." />
          <Textarea label="Error Disabled" error="This field is required" disabled placeholder="Type something..." />
        </div>
      </section>

      

      {/* --- Edge cases --- */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Edge Cases</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500 mb-2">Long text:</p>
            <Textarea label="SUPER LONG LABEL THAT MIGHT CAUSE ISSUES WITH LAYOUT OR OVERFLOW  dfgdfgdgdgdfgdfgdfgdfgdgdfgdfgdfdgdfdgdfgdfgdfdgdfgdfdgdfgdgdgdgdfgdfgdgdfgdgdfgdfdgdfgdgdgdfgdfgdgdgdggdgdgdfgdfgdfgdfdgdgdgdgdgdfgdgdfgdgdgdfgdfgdfgdfgdfgdgdfgdfdgdfdgdfdgdfgdfdgdfgdf" placeholder="Type something..." />
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-2">With className passthrough:</p>
            
          </div>
        </div>
      </section>
    </div>
  );
}