import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support the Utah Independent Living Center with a secure online donation.",
};

const DONATE_URL =
  "https://uilc.networkforgood.com/projects/264990-utah-independent-living-center";

export default function DonatePage() {
  return (
    <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-8">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Donate" },
        ]}
      />

      <header className="mt-6 border-b-[5px] border-[var(--color-primary-dark)] pb-3">
        <h1 className="text-4xl md:text-5xl font-black text-[var(--color-gray-900)]">
          Donate
        </h1>
      </header>

      <p className="mt-6 max-w-3xl text-lg text-[var(--color-gray-700)] leading-relaxed">
        Your support helps the Utah Independent Living Center empower people
        with disabilities to live independently, access resources, and stay
        connected to their community.
      </p>

      <section className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_0.9fr]">
        <div className="border rounded-2xl border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-gray-900">
            Make a secure donation
          </h2>

          <p className="mt-4 text-gray-700 leading-7">
            Donations are processed through UILC’s secure Network for Good
            donation page. Clicking the button below will open the donation form
            in a new tab, where you can complete your gift safely.
          </p>

          <div className="mt-8">
            <a
              href={DONATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[var(--color-primary)] px-6 py-3 text-base font-semibold text-white transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 rounded-2xl"
            >
              Donate Now
            </a>
          </div>
        </div>

        <aside className=" rounded-2xl bg-gray-50 border border-gray-200 p-8">
          <h2 className="text-xl font-semibold text-gray-900">
            Why give?
          </h2>

          <ul className="mt-5 space-y-4 text-gray-700 leading-7">
            <li>
              Support independent living services and community-based programs.
            </li>
            <li>
              Help expand access to advocacy, skills training, and support.
            </li>
            <li>
              Invest in dignity, choice, and inclusion for people with
              disabilities.
            </li>
          </ul>
        </aside>
      </section>
    </main>
  );
}