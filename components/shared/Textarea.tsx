import { useId } from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export default function Textarea({ children, label, error, className = "", ...props }: TextareaProps) {

//base styles all textAreas share
const baseStyles =
     "w-full px-4 py-2  border-2 rounded-md focus-visible:outline-none  disabled:bg-gray-100 disabled:cursor-not-allowed text-wrap";
//style for normal textAreas (without error)
const normalStyles =
  "border-gray-200 focus-visible:border-[var(--color-primary)]";
//style for textAreas with error property
const errorStyles = 
    "border-[var(--color-error)] focus-visible:border-[var(--color-error)]";

  

const textAreaId = useId() ;
   return(
    
//label element with styling and htmlFor attribute linking to textarea with id. 
//if reuired will show red asterisk

//text area element uses styles based on passed properties
    <label className = "text-[var(--color-gray-700)] wrap-anywhere"  htmlFor={textAreaId}>
        {label} {props.required && <span className="text-red-500">*</span>}
        <br/>
    
        <textarea aria-invalid={!!error} aria-describedby={error ? `${textAreaId}-error` : undefined} rows={4} className={`${baseStyles} ${error ? errorStyles : normalStyles} ${className}`}
        {...props}
         id={textAreaId}>

        </textarea>
        {error && <p id={`${textAreaId}-error`} className="text-sm text-[var(--color-error)] ">{error}</p>}
    </label>
   )
}