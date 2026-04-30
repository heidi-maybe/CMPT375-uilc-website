// components/help/EquipmentCard.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/shared/Button';
import Badge from '@/components/shared/Badge';
import { CheckoutModal } from '@/components/help/CheckoutModal';
import type { EquipmentRecord, EquipmentCondition } from '@/lib/airtable';

interface EquipmentCardProps {
  item: EquipmentRecord;
}

const conditionVariant: Record<
  EquipmentCondition,
  'success' | 'default' | 'warning' | 'error'
> = {
  New: 'success',
  Good: 'success',
  Fair: 'default',
  Poor: 'warning',
  Broken: 'error',
};

export function EquipmentCard({ item }: EquipmentCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  function handleClose() {
    setIsModalOpen(false);
    router.refresh();
  }

  return (
    <>
      <article
        className="flex flex-col overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-accent)] shadow-[var(--shadow-md)] transition-all duration-200 hover:shadow-[var(--shadow-lg)] hover:-translate-y-0.5"
        aria-label={`${item.name} — ${item.condition} condition${item.available ? ', available for checkout' : ', currently unavailable'}`}
      >
        {/* ── Header — navy background ── */}
        {/*    white on primary-light = 6.9:1 contrast (WCAG AA pass) */}
        <div className="bg-[var(--color-primary-dark)] px-5 pt-5 pb-4">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-bold leading-snug text-white">
              {item.name}
            </h2>
            <div className="flex shrink-0 items-center gap-1.5">
              <Badge
                variant={conditionVariant[item.condition]}
                className="!shrink-0 !px-5 !py-1 !text-sm !font-bold"
              >
                {item.condition}
              </Badge>
            </div>
          </div>

          {/* Category & Office */}
          {/*    white on primary-light = 6.9:1 contrast (WCAG AA pass) */}
          <div className="mt-2 flex items-center gap-2 text-sm font-medium text-white">
            <span>{item.category}</span>
            {item.office && (
              <>
                <span aria-hidden="true" className="color-[var(--color-white)] text-xs">
                  ●
                </span>
                <span>{item.office} Office</span>
              </>
            )}
          </div>
        </div>

        {/* ── Body — white background ── */}
        <div className="flex flex-1 flex-col bg-white px-5 pt-4 pb-5">
          {item.description && (
            <p className="line-clamp-3 text-md leading-relaxed text-[var(--color-black)]">
              {item.description}
            </p>
          )}

          <div className="mt-auto pt-4">
            {item.available ? (
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setIsModalOpen(true)}
                aria-label={`Checkout ${item.name}`}
              >
                Checkout
              </Button>
            ) : (
              <p className="rounded-[var(--radius-md)] bg-[var(--color-gray-50)] py-3 text-center text-sm font-semibold text-[var(--color-gray-700)]">
                Currently unavailable &mdash; call to inquire
              </p>
            )}
          </div>
        </div>
      </article>

      <CheckoutModal
        isOpen={isModalOpen}
        onClose={handleClose}
        itemName={item.name}
        itemId={item.id}
      />
    </>
  );
}