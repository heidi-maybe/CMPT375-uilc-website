import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  //label field
  label: string;
  //optional error field
  error?: string;
}

export default function Input({
  label,
  error,
  required,
  id,
  className = "",
  ...props
}: InputProps) {

  // This connects <label htmlFor> to <input id>.
  const inputId =
    id ?? label.toLowerCase().replace(/\s+/g, "-");

  const baseStyles =
    "w-full px-4 py-2 border rounded-md focus-visible:outline-none disabled:bg-[var(--color-gray-100)] disabled:cursor-not-allowed";

  // normal border
  const normalStyles =
    "border-[var(--color-gray-300)] focus-visible:border-[var(--color-primary)]";

  // error border
  const errorStyles =
    "border-[var(--color-error)] focus-visible:border-[var(--color-error)]";

  return (
    <div className="flex flex-col gap-1">
      {/* Label */}
      <label
        htmlFor={inputId}
        className="text-sm font-medium text-[var(--color-text)]"
      >
        {label}
        {required && (
          <span className="text-[var(--color-error)]"> *</span>
        )}
      </label>

      {/* Input Field */}
      <input
        id={inputId}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`${baseStyles} ${
          error ? errorStyles : normalStyles
        } ${className}`}
        {...props}
      />

      {/* Error Message */}
      {error && (
        <p id={`${inputId}-error`} className="text-sm text-[var(--color-error)]">
          {error}
        </p>
      )}
    </div>
  );
}
