"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Navigation from "./Navigation";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="shadow-md">
      {/* Top Bar — Contact Us, Logo, Search, Donate */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">

            {/* Left — Contact Us */}
            <div className="flex items-center">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 pl-4 pr-2 py-2 text-sm font-bold text-white bg-[var(--color-primary)] rounded-full hover:bg-[var(--color-primary-light)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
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
            <Link href="/" className="flex items-center gap-3 absolute left-1/2 -translate-x-1/2">
              <Image
                src="/images/current-logo.png"
                alt="UILC Logo"
                width={52}
                height={52}
                className="rounded-sm"
              />
              <div className="hidden sm:block">
                <div className="text-3xl font-bold text-[var(--color-primary)]">UILC</div>
                <div className="text-xs text-[var(--color-gray-600)]">Utah Independent Living Center</div>
              </div>
            </Link>

            {/* Right — Search + Donate */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Search"
                className="p-2 text-[var(--color-gray-600)] hover:text-[var(--color-primary)] transition-colors"
                onClick={() => {}}
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
                </svg>
              </button>

              {/* Donate */}
              <a
                href="https://uilc.networkforgood.com/projects/264990-utah-independent-living-center"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3 text-sm sm:text-base font-bold text-white bg-[var(--color-secondary)] rounded-[var(--radius-md)] shadow-md hover:bg-[var(--color-secondary-dark)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-secondary)] focus-visible:ring-offset-2"
              >
                DONATE
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-white">
        <div className="max-w-[76rem] mx-auto px-4 sm:px-6 lg:px-8 border-t-4 border-[var(--color-primary)]">
          <div className="flex items-center justify-between h-14">

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1 flex-1">
              <Navigation />
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="md:hidden inline-flex items-center justify-center p-3 rounded-md text-[var(--color-gray-900)] hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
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
            <div className="md:hidden pb-4">
              <Navigation mobile onNavigate={() => setMobileMenuOpen(false)} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
}