import React from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  id?: string;
  disabeled: boolean;
  label: string;
  variant: "primary" | "secondary";
  error?: string;
  required?:boolean;
  options: { value: string; label: string }[];
  placeholder?: string;
  className?: string;
}

const variantStyles={
  primary: "bg-[var(--color-primary)] text-[var(--color-white)]",
  secondary: "bg-[var(--color-secondary)] text-[var(--color-black)]",
};

export default function Select({id, label, variant, error, required, options, placeholder, className, disabled, ...props}: SelectProps) {
  const star=<span className="text-[var(--color-error)]">*</span>;
  const selectId=id ?? label.toLowerCase().replace(/\s+/g, "-");
  return (
    
    <div className={`flex flex-col gap-1.5 font-body ${className}`}>
        
      
      <label htmlFor={selectId} className={`text-sm font-medium text-[var(--color-black)]`} >
        {label} {required && star}
      </label>
      
      

      <select
      aria-invalid={!!error}
      aria-describedby={error ? `${selectId}-error` : undefined}
      id ={selectId}
      className={`w-full border rounded-md p-2 ${variantStyles[variant]}`}
      style ={{ outlineColor: error ? "var(--color-error)" : "var(--color-primary)" }}
      disabled={disabled}
      defaultValue = {placeholder ? "": undefined}
      {...props}
      >
        {placeholder && <option value="" disabled >{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
      </select>

      
      {error && (
        <p className={`text-xs font-medium mt-1 text-[var(--color-error)]`}
        id={`${selectId}-error`}
        >
          {error}
        </p>
      )}
    </div>
  );
}


