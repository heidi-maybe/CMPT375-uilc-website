"use client";

import React, { useState, ReactNode } from "react";
interface Tab {
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  className?: string;
}

export default function Tabs({ tabs, className = "" }: TabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  function handleKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    if (e.key === "ArrowRight") {
      const next = (index + 1) % tabs.length;
      setActiveIndex(next);
      document.getElementById(`tab-${next}`)?.focus();
    } else if (e.key === "ArrowLeft") {
      const prev = (index - 1 + tabs.length) % tabs.length;
      setActiveIndex(prev);
      document.getElementById(`tab-${prev}`)?.focus();
    }
  }

  return (
    <div className={`w-full ${className}`}>
      {/* Tab List */}
      <div role="tablist" className="flex overflow-x-auto border-b border-gray-200">
        {tabs.map((tab, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={index}
              id={`tab-${index}`}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${index}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`px-3 py-3 sm:px-4 text-sm font-medium whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${isActive
                ? "border-b-2 border-[var(--color-primary)] text-[var(--color-primary)]"
                : "text-[var(--color-gray-500)] hover:text-[var(--color-gray-900)]"
                }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panel */}
      <div
        id={`panel-${activeIndex}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeIndex}`}
        className="py-4"
      >
        {tabs[activeIndex].content}
      </div>
    </div>
  );
}
