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

// import Button from "@/components/shared/Button";

// export default function ButtonTestPage() {
//   return (
//     <div className="p-8 space-y-10 max-w-4xl mx-auto">
//       <h1 className="text-3xl font-bold">Button Component Test</h1>

//       {/* --- Variants --- */}
//       <section className="space-y-3">
//         <h2 className="text-xl font-semibold">Variants</h2>
//         <div className="flex gap-4 flex-wrap">
//           <Button variant="primary">Primary</Button>
//           <Button variant="secondary">Secondary</Button>
//           <Button variant="outline">Outline</Button>
//         </div>
//       </section>

//       {/* --- Sizes --- */}
//       <section className="space-y-3">
//         <h2 className="text-xl font-semibold">Sizes</h2>
//         <div className="flex items-center gap-4 flex-wrap">
//           <Button size="sm">Small</Button>
//           <Button size="md">Medium (default)</Button>
//           <Button size="lg">Large</Button>
//         </div>
//       </section>

//       {/* --- Disabled state --- */}
//       <section className="space-y-3">
//         <h2 className="text-xl font-semibold">Disabled</h2>
//         <div className="flex gap-4 flex-wrap">
//           <Button variant="primary" disabled>Primary Disabled</Button>
//           <Button variant="secondary" disabled>Secondary Disabled</Button>
//           <Button variant="outline" disabled>Outline Disabled</Button>
//         </div>
//       </section>

//       {/* --- All combinations --- */}
//       <section className="space-y-3">
//         <h2 className="text-xl font-semibold">All Variant + Size Combinations</h2>
//         <div className="space-y-4">
//           {(["primary", "secondary", "outline"] as const).map((variant) => (
//             <div key={variant} className="flex items-center gap-4 flex-wrap">
//               <span className="w-24 text-sm text-gray-500">{variant}:</span>
//               <Button variant={variant} size="sm">Small</Button>
//               <Button variant={variant} size="md">Medium</Button>
//               <Button variant={variant} size="lg">Large</Button>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* --- Edge cases --- */}
//       <section className="space-y-3">
//         <h2 className="text-xl font-semibold">Edge Cases</h2>
//         <div className="space-y-4">
//           <div>
//             <p className="text-sm text-gray-500 mb-2">Long text:</p>
//             <Button>This is a button with a really long label to test wrapping</Button>
//           </div>
//           <div>
//             <p className="text-sm text-gray-500 mb-2">With className passthrough:</p>
//             <Button className="w-full">Full width via className</Button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }









/**
 * ButtonShowcase.tsx
 * Visual test page for all Button variants and sizes.
 *
 * Usage: drop into your Next.js app at app/dev/buttons/page.tsx
 * (or pages/dev/buttons.tsx for the pages router)
 *
 * CSS variables required (define in globals.css or a parent layout):
 *   --color-primary, --color-primary-light,
 *   --color-secondary, --color-secondary-dark,
 *   --radius-md
 */

"use client";

import Button from "@/components/shared/Button"; // adjust path as needed

// ─── helpers ────────────────────────────────────────────────────────────────

const SECTION_VARIANTS = [
  {
    label: "Primary",
    variant: "primary",
    bg: "bg-white",
    description: "Default CTA — use for the single most important action on the page.",
  },
  {
    label: "Secondary",
    variant: "secondary",
    bg: "bg-white",
    description: "Supporting actions alongside a primary button.",
  },
  {
    label: "Outline",
    variant: "outline",
    bg: "bg-white",
    description: "Lower-weight option; pairs well with primary on a light background.",
  },
  {
    label: "Light",
    variant: "light",
    bg: "bg-white",
    description: "Softer primary-family fill; great inside cards or panels.",
  },
  {
    label: "Rounded",
    variant: "rounded",
    bg: "bg-[var(--color-primary)]",
    description: "Hero sections — full-pill shape with a drop shadow and white outline ring.",
  },
  {
    label: "Header",
    variant: "header",
    bg: "bg-white",
    description: "Fixed-size variant baked for the site header nav.",
    fixedSize: true,
  },
  {
    label: "Header Contact",
    variant: "headerContact",
    bg: "bg-white",
    description: "Header button with an overlapping phone-icon bubble on the right.",
    fixedSize: true,
  },
  {
    label: "Homepage",
    variant: "homepage",
    bg: "bg-white",
    description: "Prominent homepage section CTA with a 13 px radius.",
    fixedSize: true,
  },
  {
    label: "Homepage Header",
    variant: "homepageHeader",
    bg: "bg-[var(--color-primary)]",
    description: "Slim full-pill variant used inside the homepage hero header bar.",
    fixedSize: true,
  },
  {
    label: "Footer",
    variant: "footer",
    bg: "bg-[var(--color-secondary)]",
    description: "Secondary-coloured small button for the site footer.",
    fixedSize: true,
  },
  {
    label: "Footer Accent",
    variant: "footerAccent",
    bg: "bg-[var(--color-secondary)]",
    description: "Primary-light accent button also used in the footer.",
    fixedSize: true,
  },
] as const;

const SIZES = ["sm", "md", "lg"] as const;

// Variants whose sizing is fixed — don't render the size matrix for these.
const FIXED_SIZE_VARIANTS = new Set([
  "header",
  "headerContact",
  "homepage",
  "homepageHeader",
  "footer",
  "footerAccent",
]);

// ─── sub-components ─────────────────────────────────────────────────────────

function SectionLabel({ text }: { text: string }) {
  return (
    <span className="inline-block font-mono text-[10px] uppercase tracking-widest text-slate-400 border border-slate-200 rounded px-2 py-0.5">
      {text}
    </span>
  );
}

function Divider() {
  return <hr className="border-slate-100 my-2" />;
}

// ─── page ────────────────────────────────────────────────────────────────────

export default function ButtonShowcase() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* ── page header ── */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b border-slate-200 px-8 py-4 flex items-center justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
            Design System
          </p>
          <h1 className="text-2xl font-bold text-slate-800 leading-none mt-0.5">
            Button Showcase
          </h1>
        </div>
        <span className="font-mono text-xs text-slate-400">
          {SECTION_VARIANTS.length} variants · 3 sizes
        </span>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-12 space-y-16">

        {/* ── 1. Quick reference grid ── */}
        <section>
          <SectionLabel text="Quick Reference — all variants at a glance" />
          <Divider />
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECTION_VARIANTS.map(({ label, variant, bg }) => (
              <div
                key={variant}
                className={`rounded-2xl p-6 flex flex-col gap-3 ${bg}`}
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  {variant}
                </span>
                
                <Button variant={variant}>{label}</Button>
              </div>
            ))}
          </div>
        </section>

        {/* ── 2. Per-variant deep-dive ── */}
        {SECTION_VARIANTS.map(({ label, variant, bg, description }) => {
          const isFixed = FIXED_SIZE_VARIANTS.has(variant as string);
          return (
            <section key={variant}>
              <div className="flex items-start gap-4 mb-4">
                <div>
                  <SectionLabel text={`variant="${variant}"`} />
                  <h2
                    className={`text-lg font-semibold text-slate-800 mt-1`}
                  >
                    {label}
                  </h2>
                  <p className="text-sm text-slate-500 mt-0.5">{description}</p>
                </div>
              </div>
              <Divider />

              {/* fixed-size variants — just show the button */}
              {isFixed ? (
                <div className={`mt-5 rounded-2xl p-8 flex flex-wrap gap-6 items-center ${bg}`}>
                  <div className="flex flex-col items-start gap-1">
                    <span className="font-mono text-[10px] text-slate-400">
                      default
                    </span>
                 
                    <Button variant={variant}>{label}</Button>
                  </div>
                  <div className="flex flex-col items-start gap-1">
                    <span className="font-mono text-[10px] text-slate-400">
                      disabled
                    </span>
                    
                    <Button variant={variant} disabled>{label}</Button>
                  </div>
                </div>
              ) : (
                /* scalable variants — show all 3 sizes */
                <div className={`mt-5 rounded-2xl overflow-hidden`}>
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="bg-slate-100 text-left">
                        <th className="px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 w-24">
                          size
                        </th>
                        <th className="px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          default
                        </th>
                        <th className="px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          disabled
                        </th>
                        <th className="px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 w-56">
                          class applied
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {SIZES.map((size, i) => (
                        <tr
                          key={size}
                          className={`${bg} ${i < SIZES.length - 1 ? "border-b border-slate-100" : ""}`}
                        >
                          <td className="px-4 py-4 font-mono text-xs text-slate-400">
                            {size}
                          </td>
                          <td className="px-4 py-4">
                           
                            <Button variant={variant} size={size}>{label}</Button>
                          </td>
                          <td className="px-4 py-4">
                            
                            <Button variant={variant} size={size} disabled>{label}</Button>
                          </td>
                          <td className="px-4 py-3 font-mono text-[10px] text-slate-400 leading-relaxed">
                            {size === "sm" && "px-4 py-2.5 text-sm"}
                            {size === "md" && "px-5 py-3 text-base"}
                            {size === "lg" && "px-7 py-3.5 text-lg"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          );
        })}

        {/* ── 3. Interaction states ── */}
        <section>
          <SectionLabel text="Interaction States" />
          <Divider />
          <p className="text-sm text-slate-500 mt-2 mb-6">
            Hover over buttons to confirm transition colours. Keyboard-focus
            (Tab) shows the ring. The disabled column uses{" "}
            <code className="font-mono bg-slate-100 px-1 rounded text-xs">
              opacity-50 pointer-events-none
            </code>
            .
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <Button variant="primary">Hover me</Button>
            <Button variant="secondary">Hover me</Button>
            <Button variant="outline">Hover me</Button>
            <Button variant="light">Hover me</Button>
            <Button variant="primary" disabled>Disabled</Button>
          </div>
        </section>

        {/* ── 4. className override ── */}
        <section>
          <SectionLabel text="className Override" />
          <Divider />
          <p className="text-sm text-slate-500 mt-2 mb-6">
            Extra Tailwind classes passed via{" "}
            <code className="font-mono bg-slate-100 px-1 rounded text-xs">className</code>{" "}
            are appended after the base + variant styles.
          </p>
          <div className="flex flex-wrap gap-4 items-center">
            <Button variant="primary" className="w-48">
              Full-width (w-48)
            </Button>
            <Button variant="outline" className="rounded-full">
              Force pill
            </Button>
            <Button variant="secondary" className="tracking-widest uppercase text-xs">
              Spaced caps
            </Button>
          </div>
        </section>

      </main>

      <footer className="border-t border-slate-200 py-6 px-8 text-center font-mono text-[11px] text-slate-400">
        Button Showcase · design system dev tool · not for production
      </footer>
    </div>
  );
}