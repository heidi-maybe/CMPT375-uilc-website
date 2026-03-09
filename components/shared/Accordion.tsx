"use client";

import { ReactNode, useState, useId } from "react";

interface AccordionItem {
  title: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}


const variantStyles = {
  primary:
    "bg-[var(--color-primary)] text-white border-[var(--color-primary)] hover:bg-[var(--color-primary-light)]",
  secondary:
    "bg-[var(--color-secondary)] text-white border-[var(--color-secondary)] hover:bg-[var(--color-secondary-light)]",
  outline:
    "bg-transparent text-[var(--color-primary)] border-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white",
};

export default function Accordion({ 
  items, 
  variant = "primary", 
  className = "" 
}: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const id = useId();

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const groupStyle = "w-full border-[var(--color-gray-200)] rounded-[var(--radius-md)] overflow-hidden divide-y divide-black/10";
  const rowStyle = "flex w-full items-center justify-between p-4 text-left font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const arrowStyle = "w-5 h-5 transition-transform duration-300";
  const itemStyle = "bg-[var(--color-gray-50)] text-[var(--color-gray-600)]";

  return (
    <div 
    className={` ${groupStyle} ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const titleId = `${id}-title-${index}`;
        const panelId = `${id}-panel-${index}`;

        return (
          <div key={item.title} className="flex flex-col">
            <button
              type="button"
              id={titleId}
              onClick={() => handleToggle(index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className={` ${rowStyle} ${variantStyles[variant]}`}
            >
              <span>{item.title}</span>
              {/* Arrow logic */}
              <svg
                aria-hidden="true"
                className={`${arrowStyle} ${isOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${itemStyle} ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
              id={panelId}
              role="region"
              aria-labelledby={titleId}
              hidden={!isOpen}
            >
              <div className="overflow-hidden">
                <div className="p-4 pt-0 mt-4 opacity-90">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
