// components/help/CheckoutModal.tsx
'use client';

import { useEffect, useState } from 'react';

const CHECKOUT_FORM_BASE_URL =
  'https://airtable.com/embed/app2ZX6tVZQLFOMK7/pagbyfnAya6MozYNj/form';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemName: string;
  itemId: string;
}

export function CheckoutModal({ isOpen, onClose, itemName, itemId }: CheckoutModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const formUrl = (() => {
    const today = new Date().toISOString().split('T')[0];
    const params = new URLSearchParams({
      'prefill_Equipment': itemId,
      'prefill_Date Requested': today,
    });
    return `${CHECKOUT_FORM_BASE_URL}?${params.toString()}`;
  })();

  // Wrap onClose to reset loaded state when modal closes
  function handleClose() {
    setIframeLoaded(false);
    onClose();
  }

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]); // eslint-disable-line react-hooks/exhaustive-deps

  // Prevent body scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={handleClose}
      role="presentation"
    >
      {/* Modal panel — stop propagation so clicks inside don't close it */}
      <div
        className="relative flex h-[90vh] w-full max-w-2xl flex-col rounded-lg bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="checkout-modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 id="checkout-modal-title" className="text-xl font-semibold">
            Request Equipment Loan
          </h2>
          <button
            onClick={handleClose}
            aria-label="Close checkout form"
            className="rounded p-1 text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Iframe container */}
        <div className="relative flex-1">
          {/* Loading overlay */}
          {!iframeLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white">
              <svg
                className="h-10 w-10 animate-spin text-[var(--color-primary)]"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              <p className="text-sm font-medium text-[var(--color-gray-500)]">
                Loading form&hellip;
              </p>
            </div>
          )}

          {/* Airtable form iframe */}
          <iframe
            src={formUrl}
            title={`Equipment loan checkout form for ${itemName}`}
            className="h-full w-full rounded-b-lg border-0"
            loading="lazy"
            onLoad={() => setIframeLoaded(true)}
          />
        </div>
      </div>
    </div>
  );
}