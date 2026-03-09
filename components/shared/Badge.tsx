import { ReactNode } from "react";
//2. Define a typescript interface for props
interface BadgeProps {
    children: ReactNode;
    variant?:
    | "default"
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "error";
    className?: string;
}

// 3. Map variants to Tailwind class strings
const variantStyles = {
    default: "bg-[var(--color-gray-200)] text-[var(--color-gray-800)]",
    primary: "bg-[var(--color-primary)] text-[var(--color-white)]",
    secondary: "bg-[var(--color-secondary)] text-[var(--color-white)]",
    success: "bg-[var(--color-success)] text-[var(--color-gray-900)]",
    warning: "bg-[var(--color-warning)] text-[var(--color-gray-900)]",
    error: "bg-[var(--color-error)] text-[var(--color-white)]",
};
const baseStyles =
    "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium";

// 4. Export the component function with defaults

export default function Badge({
    children,
    variant = "default",
    className = "",
}: BadgeProps) {
    return (
        <span className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
            {children}
        </span>
    );
}

