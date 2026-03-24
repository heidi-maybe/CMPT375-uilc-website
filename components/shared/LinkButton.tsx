import Link from "next/link";
import { ReactNode } from "react";

// 1. Define a TypeScript interface for props
interface LinkButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
}

// 2. Map variants (and sizes) to Tailwind class strings
const baseStyles = "inline-flex items-center justify-center font-medium rounded-[var(--radius-md)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2";

const variantStyles = {
  primary: "bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-light)]",
  secondary: "bg-[var(--color-secondary)] text-white hover:opacity-90",
  outline: "border border-[var(--color-gray-200)] text-[var(--color-primary)] hover:bg-[var(--color-gray-50)]",
};

const sizeStyles = {
  sm: "h-11 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

// 3. Export the component function with defaults
export default function LinkButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    
      {...props}
    >
      {children}
    </Link>
  );
}
