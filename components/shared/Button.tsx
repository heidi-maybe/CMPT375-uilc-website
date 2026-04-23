/**
 * Button — reusable button with multiple visual styles.
 *
 *   <Button>Click Me</Button>                              // primary, md
 *   <Button variant="secondary" size="lg">Big CTA</Button>
 *   <Button variant="outline" disabled>Disabled</Button>
 *   <Button variant="rounded" size="lg">Hero CTA</Button>
 *   <Button variant="headerContact">Contact Us</Button>    // adds phone icon
 *
 * For navigation, prefer <LinkButton href="...">; renders an <a> for a11y.
 */

import { ButtonHTMLAttributes, ReactNode } from "react";
import Image from "next/image";
import phoneSvg from "@/images/phone.svg";

type Variant =
  | "primary"
  | "secondary"
  | "outline"
  | "light"
  | "rounded"
  | "header"
  | "headerContact"
  | "homepage"
  | "homepageHeader"
  | "footer"
  | "footerAccent";

type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

const baseStyles =
  "inline-flex items-center justify-center font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[var(--color-primary)] text-white rounded-[var(--radius-md)] hover:bg-[var(--color-primary-light)] focus-visible:ring-[var(--color-primary)]",
  secondary:
    "bg-[var(--color-secondary)] text-white rounded-[var(--radius-md)] hover:bg-[var(--color-secondary-dark)] focus-visible:ring-[var(--color-secondary)]",
  outline:
    "border-2 border-[var(--color-primary)] text-[var(--color-primary)] rounded-[var(--radius-md)] hover:bg-[var(--color-primary)] hover:text-white focus-visible:ring-[var(--color-primary)]",
  light:
    "bg-[var(--color-primary-light)] text-white rounded-[var(--radius-md)] hover:bg-[#3b72bf] focus-visible:ring-[var(--color-primary)]",
  rounded:
    "bg-[var(--color-primary-light)] text-white rounded-full outline outline-white outline-[3px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] hover:bg-[#3b72bf] focus-visible:ring-[var(--color-primary)]",
  header:
    "bg-[var(--color-primary-light)] text-white rounded-[20px] hover:bg-[var(--color-primary)] focus-visible:ring-[var(--color-primary)]",
  headerContact:
    "relative bg-[var(--color-primary-light)] text-white rounded-[15px] hover:bg-[var(--color-primary)] focus-visible:ring-[var(--color-primary)]",
  homepage:
    "bg-[var(--color-primary-light)] text-white rounded-[13px] hover:bg-[var(--color-primary)] focus-visible:ring-[var(--color-primary)]",
  homepageHeader:
    "bg-[var(--color-primary-light)] text-white border-2 border-white rounded-full hover:bg-[var(--color-primary)] focus-visible:ring-[var(--color-primary)]",
  footer:
    "bg-[var(--color-secondary)] text-white border-2 border-white rounded-[20px] hover:bg-[var(--color-secondary-dark)] focus-visible:ring-[var(--color-secondary)]",
  footerAccent:
    "bg-[var(--color-primary-light)] text-white border-2 border-white rounded-[20px] hover:bg-[var(--color-primary)] focus-visible:ring-[var(--color-primary)]",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2.5 text-sm",
  md: "px-5 py-3 text-base",
  lg: "px-7 py-3.5 text-lg",
};

// Variants that bake in their own h-/px-/text- — `size` is ignored for these.
const fixedSizeStyles: Partial<Record<Variant, string>> = {
  header: "h-14 px-10 text-xl",
  headerContact: "h-12 pl-10 pr-18 text-xl",
  homepage: "h-14 px-7 text-xl",
  homepageHeader: "h-9 px-6 text-base",
  footer: "h-8 px-6 text-sm",
  footerAccent: "h-9 px-5 text-base",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const sizing = fixedSizeStyles[variant] ?? sizeStyles[size];
  const groupClass = variant === "headerContact" ? " group" : "";

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizing} ${className}${groupClass}`}
      {...props}
    >
      {children}
      {variant === "headerContact" && (
        <span className="absolute -right-5 flex items-center justify-center w-15 h-15 rounded-full bg-white border-[5px] border-[var(--color-primary-light)] group-hover:border-[var(--color-primary)] transition-colors">
          <Image src={phoneSvg} alt="" width={30} height={30} aria-hidden="true" />
        </span>
      )}
    </button>
  );
}
