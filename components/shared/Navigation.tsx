"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavigationProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

interface NavLink {
  label: string;
  href: string;
}

interface NavItemWithDropdown {
  label: string;
  href: string;
  children: NavLink[];
}

type NavEntry = NavLink | NavItemWithDropdown;

function hasChildren(entry: NavEntry): entry is NavItemWithDropdown {
  return "children" in entry && entry.children.length > 0;
}

const mainNavLinks: NavEntry[] = [
  {
    label: "About Us",
    href: "/about",
    children: [
      { label: "Our Mission & History", href: "/about/mission" },
      { label: "Our Team", href: "/about/team" },
      { label: "Board of Directors", href: "/about/board" },
      { label: "Advocacy", href: "/about/advocacy" },
      { label: "Newsletter", href: "/about/newsletter" },

    ],
  },
  {
    label: "Programs & Services",
    href: "/programs",
    children: [
      { label: "Overview", href: "/programs" },
      { label: "Request Services", href: "/request-services" },
    ],
  },
  { label: "Equipment Loans", href: "/equipment-loans" },
  {
    label: "Get Involved",
    href: "/get-involved",
    children: [
      { label: "Overview", href: "/get-involved" },
      { label: "Donate", href: "/donate" },
      { label: "Volunteer Roles", href: "/get-involved#volunteer-events" },
      { label: "Sponsorship", href: "/contact" },
    ],
  },
  { label: "Voices & Stories", href: "/voices" },
  { label: "Calendar", href: "/calendar" },
];

export const utilityNavLinks: NavLink[] = [
  { label: "Calendar", href: "/calendar" },
  { label: "Contact Us", href: "/contact" },
  { label: "Donate", href: "/donate" },
  { label: "Equipment Loans", href: "/equipment-loans" },
];

function DropdownItem({
  item,
  linkStyles,
  pathname,
  onNavigate,
}: {
  item: NavItemWithDropdown;
  linkStyles: string;
  pathname: string;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  const isActive =
    pathname === item.href || pathname.startsWith(item.href + "/");

  // Close on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open]);

  return (
    <li ref={dropdownRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`${linkStyles} inline-flex items-center gap-1 ${isActive
            ? "bg-[var(--color-primary-light)] text-white"
            : "text-[var(--color-gray-900)] hover:bg-gray-100 hover:text-[var(--color-primary)]"
          }`}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {item.label}
        <svg
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {open && (
        <ul
          role="menu"
          className="absolute left-0 top-full mt-1 w-56 rounded-md bg-white shadow-lg ring-1 ring-black/10 z-50"
        >
          {item.children.map((child) => {
            const childActive = pathname === child.href;
            return (
              <li key={child.href} role="none">
                <Link
                  href={child.href}
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    onNavigate?.();
                  }}
                  className={`block px-4 py-2 text-sm transition-colors ${childActive
                      ? "bg-gray-100 text-[var(--color-primary)]"
                      : "text-gray-700 hover:bg-gray-100 hover:text-[var(--color-primary)]"
                    }`}
                  aria-current={childActive ? "page" : undefined}
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}

function MobileDropdownItem({
  item,
  linkStyles,
  pathname,
  onNavigate,
}: {
  item: NavItemWithDropdown;
  linkStyles: string;
  pathname: string;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);

  const isActive =
    pathname === item.href || pathname.startsWith(item.href + "/");

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`${linkStyles} w-full text-left inline-flex items-center justify-between ${isActive
            ? "bg-gray-100 text-[var(--color-primary)]"
            : "text-[var(--color-gray-900)] hover:bg-gray-100 hover:text-[var(--color-primary)]"
          }`}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {item.label}
        <svg
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      {open && (
        <ul role="menu" className="ml-4 mt-1 flex flex-col gap-1">
          {item.children.map((child) => {
            const childActive = pathname === child.href;
            return (
              <li key={child.href} role="none">
                <Link
                  href={child.href}
                  role="menuitem"
                  onClick={onNavigate}
                  className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${childActive
                      ? "bg-gray-100 text-[var(--color-primary)]"
                      : "text-[var(--color-gray-700)] hover:bg-gray-100 hover:text-[var(--color-primary)]"
                    }`}
                  aria-current={childActive ? "page" : undefined}
                >
                  {child.label}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </li>
  );
}

export default function Navigation({
  mobile = false,
  onNavigate,
}: NavigationProps) {
  const pathname = usePathname();

  const baseStyles = mobile
    ? "flex flex-col gap-1"
    : "flex items-center justify-between w-full flex-wrap gap-x-4 gap-y-1";

  const linkStyles = mobile
    ? "block px-3 py-2 rounded-md text-base font-medium transition-colors"
    : "px-3 py-2 rounded-md text-base font-bold transition-colors";

  return (
    <nav aria-label="Main navigation" className={!mobile ? "mx-auto" : ""}>
      <ul className={baseStyles}>
        {mainNavLinks.map((entry) => {
          if (hasChildren(entry)) {
            return mobile ? (
              <MobileDropdownItem
                key={entry.href}
                item={entry}
                linkStyles={linkStyles}
                pathname={pathname}
                onNavigate={onNavigate}
              />
            ) : (
              <DropdownItem
                key={entry.href}
                item={entry}
                linkStyles={linkStyles}
                pathname={pathname}
                onNavigate={onNavigate}
              />
            );
          }

          const isActive =
            pathname === entry.href ||
            (entry.href !== "/" && pathname.startsWith(entry.href));

          return (
            <li key={entry.href}>
              <Link
                href={entry.href}
                onClick={onNavigate}
                className={`${linkStyles} ${isActive
                    ? "bg-gray-100 text-[var(--color-primary)]"
                    : "text-[var(--color-gray-900)] hover:bg-gray-100 hover:text-[var(--color-primary)]"
                  }`}
                aria-current={isActive ? "page" : undefined}
              >
                {entry.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
