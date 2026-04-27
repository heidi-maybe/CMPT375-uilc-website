// components/help/EquipmentCard.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Badge from '@/components/shared/Badge';
import Button from '@/components/shared/Button';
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
      <article className="flex flex-col rounded-[var(--radius-xl)] border border-[var(--color-gray-200)] bg-white shadow-[var(--shadow-sm)] transition-shadow hover:shadow-[var(--shadow-lg)]">
        {/* ── Content ── */}
        <div className="flex flex-1 flex-col px-5 pb-5 pt-5">
          {/* Name + Condition */}
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-lg font-bold text-[var(--color-gray-900)]">
              {item.name}
            </h2>
            <Badge variant={conditionVariant[item.condition]}>
              {item.condition}
            </Badge>
          </div>

          {/* Category & Office */}
          <div className="mt-1 flex items-center gap-2 text-sm text-[var(--color-gray-500)]">
            <span>{item.category}</span>
            {item.office && (
              <>
                <span aria-hidden="true" className="text-[var(--color-gray-300)]">
                  &middot;
                </span>
                <span>{item.office}</span>
              </>
            )}
          </div>

          {/* Description */}
          {item.description && (
            <p className="mt-3 mb-3 line-clamp-3 text-sm leading-relaxed text-[var(--color-gray-600)]">
              {item.description}
            </p>
          )}

          {/* Divider pushes button to bottom */}
          <hr className="my-4 mt-auto border-[var(--color-gray-200)]" />

          {/* Action */}
          {item.available ? (
            <Button
              variant="primary"
              size="sm"
              className="w-full"
              onClick={() => setIsModalOpen(true)}
            >
              Checkout
            </Button>
          ) : (
            <p className="py-2 text-center text-sm font-medium text-[var(--color-gray-400)]">
              Currently unavailable &mdash; call to inquire
            </p>
          )}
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