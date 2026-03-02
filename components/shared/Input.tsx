import { InputHTMLAttributes } from "react";

// STEP 1: Define props interface

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  //label field
  label: string;
  //optional error field
  error?: string;
}


//STEP 2: Component function
 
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


//STEP 3: Define styles

// input styles
// const baseStyles =
//   "w-full px-4 py-2 border rounded-md focus:outline-none  disabled:opacity-50 ";
const baseStyles =
  "w-full px-4 py-2 border rounded-md focus:outline-none  disabled:bg-gray-100 disabled:cursor-not-allowed";


// normal border
const normalStyles =
  "border-gray-300 focus:border-blue-500";

// error border
const errorStyles =
  "border-red-500 focus:border-red-500";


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
        className={`${baseStyles} ${
          error ? errorStyles : normalStyles
        } ${className}`}
        {...props}
      />

      {/* Error Message */}
      {error && (
        <p className="text-sm text-[var(--color-error)]">
          {error}
        </p>
      )}
    </div>
  );
}