"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navigation from "./Navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="shadow-md">
      {/* Top Bar — Contact, Logo, Donate */}
      <div className="bg-white">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">

            {/* Left zone */}
            <div className="flex items-center gap-3 flex-1 min-w-0 justify-start">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 pl-4 pr-2 py-2 text-sm font-bold text-white bg-[var(--color-primary)] rounded-full hover:bg-[var(--color-primary-light)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 whitespace-nowrap"
              >
                Contact Us
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border-2 border-white bg-[var(--color-primary)]">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
                  </svg>
                </span>
              </Link>
            </div>

            {/* Center — Logo */}
            <Link
              href="/"
              aria-label="Utah Independent Living Center — Home"
              className="flex items-center shrink-0"
            >
              {/* Horizontal lockup on sm+ — full wordmark + Utah graphic */}
              <Image
                src="/images/uilc-logo-horizontal.svg"
                alt="Utah Independent Living Center"
                width={432}
                height={152}
                priority
                className="hidden sm:block h-12 md:h-14 w-auto"
              />
              {/* Compact mark on mobile — just the Utah graphic */}
              <Image
                src="/images/uilc-logo-mark.svg"
                alt="Utah Independent Living Center"
                width={288}
                height={368}
                priority
                className="sm:hidden h-12 w-auto"
              />
            </Link>

            {/* Right zone — Donate (search hidden until backlog item ships) */}
            <div className="flex items-center gap-3 flex-1 min-w-0 justify-end">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base font-bold text-white bg-[var(--color-secondary)] rounded-[var(--radius-md)] shadow-md hover:bg-[var(--color-secondary-dark)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] focus-visible:ring-offset-2 whitespace-nowrap"
              >
                DONATE
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-white">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 border-t-4 border-[var(--color-primary)]">
          <div className="flex items-center justify-between h-14">

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center flex-1">
              <Navigation />
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center p-3 rounded-md text-[var(--color-gray-900)] hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4">
              <Navigation mobile onNavigate={() => setMobileMenuOpen(false)} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
