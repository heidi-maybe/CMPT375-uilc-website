"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavigationProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Get Help", href: "/help" },
  { label: "Support Us", href: "/support" },
  { label: "Learn", href: "/learn" },
];

export default function Navigation({
  mobile = false,
  onNavigate,
}: NavigationProps) {
  const pathname = usePathname();

  const baseStyles = mobile
    ? "flex flex-col gap-1"
    : "flex items-center gap-1";

  const linkStyles = mobile
    ? "block px-3 py-2 rounded-md text-base font-medium transition-colors"
    : "px-3 py-2 rounded-md text-sm font-medium transition-colors";

  return (
    <nav aria-label="Main navigation">
      <ul className={baseStyles}>
        {navLinks.map((link) => {
          const isActive =
            pathname === link.href ||
            (link.href !== "/" && pathname.startsWith(link.href));

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onNavigate}
                className={`${linkStyles} ${
                  isActive
                    ? "bg-[var(--color-primary-light)] text-white"
                    : "text-gray-200 hover:bg-[var(--color-primary-light)] hover:text-white"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
