import { ReactNode } from "react";

interface AlertProps {
  children: ReactNode;
  variant: "info" | "success" | "warning" | "error";
  className?: string;
}

const variantStyles = {
  info:    "bg-[var(--color-info-light)] border-l-4 border-[var(--color-info)] text-[var(--color-info)]",
  success: "bg-[var(--color-success-light)] border-l-4 border-[var(--color-success)] text-[var(--color-success)]",
  warning: "bg-[var(--color-warning-light)] border-l-4 border-[var(--color-warning)] text-[var(--color-warning)]",
  error:   "bg-[var(--color-error-light)] border-l-4 border-[var(--color-error)] text-[var(--color-error)]",
};

const roleMap = {
  info: "status",
  success: "status",
  warning: "alert",
  error: "alert",
};

export default function Alert({ children, variant, className = "" }: AlertProps) {
  return (
    <div role={roleMap[variant]} className={`base-styles ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  )
}