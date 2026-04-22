// components/help/CheckoutModal.tsx
'use client';

import { useEffect } from 'react';

const CHECKOUT_FORM_BASE_URL =
  'https://airtable.com/embed/app2ZX6tVZQLFOMK7/pagEpk45EgZkiGLyG/form';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  itemName: string;
  itemId: string;
  condition: string;
}

export function CheckoutModal({ isOpen, onClose, itemName, itemId, condition }: CheckoutModalProps) {
  const formUrl = (() => {
    const today = new Date().toISOString().split('T')[0];
    const params = new URLSearchParams({
      'prefill_Equipment': itemId,
      'prefill_Date Checked Out': today,
      'prefill_Condition at Checkout': condition,
    });
    return `${CHECKOUT_FORM_BASE_URL}?${params.toString()}`;
  })();
  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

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
      onClick={onClose}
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
            onClick={onClose}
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

        {/* Airtable form iframe */}
        <iframe
          src={formUrl}
          title={`Equipment loan checkout form for ${itemName}`}
          className="flex-1 rounded-b-lg border-0"
          loading="lazy"
        />
      </div>
    </div>
  );
}
