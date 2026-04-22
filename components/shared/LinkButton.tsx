import Link from "next/link";
import Image from "next/image";
import { AnchorHTMLAttributes, ReactNode } from "react";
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

type Size = "xs" | "sm" | "md" | "lg";

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  external?: boolean;
}

const baseStyles =
  "inline-flex items-center justify-center font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[var(--color-primary)] text-white rounded-[var(--radius-md)] hover:bg-[var(--color-primary-light)] focus-visible:ring-[var(--color-primary)]",
  secondary:
    "bg-[var(--color-secondary)] text-white rounded-[var(--radius-md)] hover:opacity-90 focus-visible:ring-[var(--color-secondary)]",
  outline:
    "border border-[var(--color-gray-200)] text-[var(--color-primary)] rounded-[var(--radius-md)] hover:bg-[var(--color-gray-50)] focus-visible:ring-[var(--color-primary)]",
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
  xs: "h-6 px-3 text-xs",
  sm: "h-11 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

const fixedSizeStyles: Partial<Record<Variant, string>> = {
  header: "h-14 px-10 text-xl",
  headerContact: "h-12 pl-10 pr-18 text-xl",
  homepage: "h-14 px-7 text-xl",
  homepageHeader: "h-9 px-6 text-base",
  footer: "h-8 px-6 text-sm",
  footerAccent: "h-9 px-5 text-base",
};

export default function LinkButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  ...props
}: LinkButtonProps) {
  const sizing = fixedSizeStyles[variant] ?? sizeStyles[size];
  const groupClass = variant === "headerContact" ? " group" : "";

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}${groupClass}`}
      {...props}
    >
      {children}
      {variant === "headerContact" && (
        <span className="absolute -right-5 flex items-center justify-center w-15 h-15 rounded-full bg-white border-[5px] border-[var(--color-primary-light)] group-hover:border-[var(--color-primary)] transition-colors">
          <Image src={phoneSvg} alt="" width={30} height={30} aria-hidden="true" />
        </span>
      )}
    </Link>
  );
}
