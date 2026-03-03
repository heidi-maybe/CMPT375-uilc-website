"use client";

import { useState } from "react";
import { ReactNode } from "react";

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

  return (
    <div className={`w-full ${className}`}>
      {/* Tab List */}
      <div role="tablist" className="flex border-b border-gray-200">
        {tabs.map((tab, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={index}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveIndex(index)}
              className={`px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] ${
                isActive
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
      <div role="tabpanel" className="py-4">
        {tabs[activeIndex].content}
      </div>
    </div>
  );
}
