import { ReactNode } from "react";

interface MyComponentProps {
  label: string;
  variant?: "a" | "b" ;
  error?: string;
  required?:boolean;
  options: { value: string; label: string }[];
  placeholder?: string;
  className?: string;
}

const variantStyles = {
  a: "bg-[var(--color-primary)] text-[var(--color-white)]",
  b: "bg-[var(--color-secondary)] text-[var(--color-black)]",
};

export default function Select({
  label = "Select an option",
  variant = "a",
  error,
  required = false,
  options = [],
  placeholder,
  className
}: MyComponentProps) {
  const star = <span className="text-[var(--color-error)]">*</span>;

  return (
    <div className={`flex flex-col gap-1.5 font-body ${className}`}>
        
      <label className = {`text-sm font-medium text-[var(--color-black)]`}>
        {label} {required && star}
      </label>
      
      
      <select
      className={`w-full border rounded-md p-2 ${variantStyles[variant]}`} >
        <option value="" disabled selected>{placeholder}</option>
          {!placeholder && options.map((opt) => (
        <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
      </select>

      {error && (
        <p className = {`text-xs font-medium mt-1 text-[var(--color-error)]`}>
          {error}
        </p>
      )}
    </div>
  );
}
