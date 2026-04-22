// components/help/EquipmentCard.tsx
'use client';

import Card from '@/components/shared/Card';
import Badge from '@/components/shared/Badge';
import type { EquipmentRecord, EquipmentCondition } from '@/lib/airtable';

interface EquipmentCardProps {
  item: EquipmentRecord;
}

const conditionVariant: Record<EquipmentCondition, 'success' | 'default' | 'warning' | 'error'> = {
  'New': 'success',
  'Good': 'success',
  'Fair': 'default',
  'Poor': 'warning',
  'Broken': 'error',
};

export function EquipmentCard({ item }: EquipmentCardProps) {
  return (
    <Card variant="bordered" className="flex flex-col gap-3 p-4">
      {item.imageUrl && (
        <img
          src={item.imageUrl}
          alt={`Photo of ${item.name}`}
          className="h-48 w-full rounded object-cover"
        />
      )}
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-lg font-semibold">{item.name}</h2>
        <Badge variant={conditionVariant[item.condition]}>
          {item.condition}
        </Badge>
      </div>
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <span>{item.category}</span>
        {item.office && (
          <>
            <span className="text-gray-300">|</span>
            <span>{item.office}</span>
          </>
        )}
      </div>
      {item.description && (
        <p className="text-sm text-gray-700">{item.description}</p>
      )}
    </Card>
  );
}
