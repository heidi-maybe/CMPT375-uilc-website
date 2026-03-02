// 1. Import types you need
import { ReactNode } from "react";

// 2. Define a TypeScript interface for props
interface MyComponentProps {
  children: ReactNode;        // If wrapping content
  variant?: "a" | "b" | "c"; // If multiple visual styles
  className?: string;         // Always include for customization
}

// 3. Map variants to Tailwind class strings
const variantStyles = {
  a: "bg-white border",
  b: "bg-blue-50",
  c: "bg-gray-100",
};

// 4. Export the component function with defaults
export default function MyComponent({
  children,
  variant = "a",
  className = "",
}: MyComponentProps) {
  return (
    <div className={`base-styles ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  );
}
