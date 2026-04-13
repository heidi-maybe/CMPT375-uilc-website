// components/help/EquipmentCard.tsx
'use client';

// Displays a single equipment item using the shared Card and Badge components.
// This is a presentational component — it receives data as props, no API calls.

import  Card  from '@/components/shared/Card';
import  Badge  from '@/components/shared/Badge';
import type { EquipmentRecord } from '@/lib/airtable';

interface EquipmentCardProps {
  item: EquipmentRecord;
}

export function EquipmentCard({ item }: EquipmentCardProps) {
  // Map condition to badge variant for visual distinction.
  const conditionVariant = {
    'Good': 'default' as const,
    'Fair': 'default' as const,
    'Needs Repair': 'default' as const,
  };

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
        <h3 className="text-lg font-semibold">{item.name}</h3>
        <Badge variant={conditionVariant[item.condition]}>
          {item.condition}
        </Badge>
      </div>
      <p className="text-sm text-gray-600">{item.category}</p>
      {item.description && (
        <p className="text-sm">{item.description}</p>
      )}
    </Card>
  );
}