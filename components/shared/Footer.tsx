import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary-dark)] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Organization Info */}
          <div>
            <h2 className="text-white text-lg font-bold mb-4">
              Utah Independent Living Center
            </h2>
            <p className="text-sm leading-relaxed">
              Empowering people with disabilities to live independently and
              participate fully in their communities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-white text-lg font-bold mb-4">Quick Links</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/programs"
                  className="hover:text-white transition-colors"
                >
                  Programs & Services
                </Link>
              </li>
              <li>
                <Link
                  href="/get-involved"
                  className="hover:text-white transition-colors"
                >
                  Get Involved
                </Link>
              </li>
              <li>
                <Link
                  href="/calendar"
                  className="hover:text-white transition-colors"
                >
                  Calendar
                </Link>
              </li>
              <li>
                <Link
                  href="/donate"
                  className="hover:text-white transition-colors"
                >
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-white text-lg font-bold mb-4">Contact Us</h2>
            <address className="text-sm not-italic space-y-2">
              <p>3445 South Main Street</p>
              <p>Salt Lake City, UT 84115</p>
              <p>
                <a
                  href="tel:8014665900"
                  className="hover:text-white transition-colors"
                >
                  (801) 466-5900
                </a>
              </p>
              <p>
                <a
                  href="mailto:info@uilc.org"
                  className="hover:text-white transition-colors"
                >
                  info@uilc.org
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-600 text-center text-sm">
          <p>
            &copy; {new Date().getFullYear()} Utah Independent Living Center.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
