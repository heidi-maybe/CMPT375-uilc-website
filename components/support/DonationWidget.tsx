// components/support/DonationWidget.tsx
'use client';

// Embeds the Bonterra donation form via their JavaScript SDK.
// The widget runs in an iframe — payment data never touches our server.

import { useEffect, useRef } from 'react';

interface DonationWidgetProps {
  // The form ID from Bonterra's admin panel.
  // Passed as a prop so it's configurable without code changes.
  formId: string;
}

export function DonationWidget({ formId }: DonationWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    // Guard against double-loading in React Strict Mode (dev only).
    // The Bonterra script attaches itself to the container element on load.
    if (scriptLoadedRef.current) return;

    const script = document.createElement('script');
    script.src = 'https://embed.bonterra.com/giving.js';
    script.async = true;

    script.onerror = () => {
      console.error('[DonationWidget] Failed to load Bonterra embed script.');
    };

    // Append to the container so Bonterra's SDK can find the widget div
    containerRef.current?.appendChild(script);
    scriptLoadedRef.current = true;

    // Cleanup: remove the script if the component unmounts
    return () => {
      script.remove();
      scriptLoadedRef.current = false;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id="bonterra-donation-widget"
      data-form-id={formId}
      role="region"
      aria-label="Donation form"
    >
      {/* Fallback content shown while the widget loads or if JS is disabled */}
      <noscript>
        <p>
          JavaScript is required to use the online donation form. You can also
          donate by calling <a href="tel:8014665900">(801) 466-5900</a>.
        </p>
      </noscript>
    </div>
  );
}