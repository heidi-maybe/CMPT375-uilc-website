import Breadcrumb from "@/components/shared/Breadcrumb";

export default function BreadcrumbTestPage() {
  return (
    <div className="p-8 space-y-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold">Breadcrumb Component Test</h1>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Basic Usage</h2>
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Help", href: "/help" },
            { label: "Services" },
          ]}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Different Depths</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500 mb-2">Single item (current page only):</p>
            <Breadcrumb items={[{ label: "Home" }]} />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Two levels:</p>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Contact" },
              ]}
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">Four levels:</p>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Learn", href: "/learn" },
                { label: "Events", href: "/learn/events" },
                { label: "Spring Workshop" },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Edge Cases</h2>
        <div className="space-y-4">
          <div>
            <p className="text-sm text-gray-500 mb-2">Long labels:</p>
            <Breadcrumb
              items={[
                { label: "Home", href: "/" },
                { label: "Help and Community Services", href: "/help/services" },
                { label: "Emergency Housing and Financial Support Resources" },
              ]}
            />
          </div>

          <div>
            <p className="text-sm text-gray-500 mb-2">className passthrough:</p>
            <Breadcrumb
              className="p-3 rounded-[var(--radius-md)] bg-[var(--color-gray-50)]"
              items={[
                { label: "Home", href: "/" },
                { label: "Support", href: "/support" },
                { label: "Staff" },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}