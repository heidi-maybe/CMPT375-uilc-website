import Link from "next/link";

const SOCIAL_LINKS = [
  { label: "Facebook", href: "https://www.facebook.com/UtahIndependentLiving/", icon: FacebookIcon },
  { label: "Instagram", href: "https://www.instagram.com/utahindependentliving/", icon: InstagramIcon },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/utah-independent-living-center", icon: LinkedInIcon },
] as const;

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary-dark)] text-white">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x md:divide-white/30 gap-y-10">

          {/* Tooele Office */}
          <div className="flex flex-col items-center text-center md:px-8">
            <h2 className="text-2xl lg:text-3xl font-bold mb-6">Tooele Office</h2>
            <address className="not-italic space-y-4 text-base lg:text-lg flex-1">
              <p>
                Phone:{" "}
                <a href="tel:4358437353" className="hover:underline">
                  (435) 843-7353
                </a>
              </p>
              <p>
                Address: 52 North Main Street
                <br />
                Tooele, Utah 84074
              </p>
            </address>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center px-8 py-2 text-base font-bold text-white bg-[var(--color-secondary)] border-2 border-white rounded-[20px] shadow-md hover:bg-[var(--color-secondary-dark)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary-dark)]"
            >
              More Info
            </Link>
          </div>

          {/* Main Office */}
          <div className="flex flex-col items-center text-center md:px-8">
            <h2 className="text-2xl lg:text-3xl font-bold mb-6">Main Office</h2>
            <address className="not-italic space-y-4 text-base lg:text-lg flex-1">
              <p>
                Phone:{" "}
                <a href="tel:8014665565" className="hover:underline">
                  (801) 466-5565
                </a>
              </p>
              <p>
                Address: 3445 South Main Street
                <br />
                Salt Lake City, UT 84115
              </p>
            </address>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center px-8 py-2 text-base font-bold text-white bg-[var(--color-secondary)] border-2 border-white rounded-[20px] shadow-md hover:bg-[var(--color-secondary-dark)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary-dark)]"
            >
              More Info
            </Link>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center text-center md:px-8">
            <h2 className="text-2xl lg:text-3xl font-bold mb-6">Social Media</h2>
            <ul className="flex items-center justify-center gap-6 flex-1">
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex items-center justify-center w-12 h-12 rounded-full border-2 border-white text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary-dark)]"
                  >
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
            <Link
              href="/about/newsletter"
              className="mt-8 inline-flex items-center px-8 py-2 text-base font-bold text-white bg-[var(--color-primary-light)] border-2 border-white rounded-[20px] shadow-md hover:bg-[var(--color-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary-dark)]"
            >
              Newsletter
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/30 text-center text-sm text-white/70">
          <p>
            &copy; {new Date().getFullYear()} Utah Independent Living Center.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ── Inline social icons (avoid extra asset files) ────────────────────── */

function FacebookIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.99 22 12z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}
