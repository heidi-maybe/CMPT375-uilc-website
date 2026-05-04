// components/help/EquipmentList.tsx
'use client';

import { useState } from 'react';
import { EquipmentCard } from '@/components/help/EquipmentCard';
import type { EquipmentRecord, EquipmentCategory, EquipmentOffice } from '@/lib/airtable';

const CATEGORIES: EquipmentCategory[] = [
  'Mobility',
  'Hearing',
  'Vision',
  'Daily Living',
  'Communication',
  'Ramps & Access',
  'Other',
];

const OFFICES: EquipmentOffice[] = ['SLC', 'Tooele'];

interface EquipmentListProps {
  equipment: EquipmentRecord[];
}

export function EquipmentList({ equipment }: EquipmentListProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<EquipmentCategory | 'All'>('All');
  const [office, setOffice] = useState<EquipmentOffice | 'All'>('All');

  const filtered = equipment.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (office !== 'All' && item.office !== office) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchesName = item.name.toLowerCase().includes(q);
      const matchesDesc = item.description?.toLowerCase().includes(q) ?? false;
      const matchesCat = item.category.toLowerCase().includes(q);
      if (!matchesName && !matchesDesc && !matchesCat) return false;
    }
    return true;
  });

  const hasActiveFilters = search.trim() || category !== 'All' || office !== 'All';

  function clearAll() {
    setSearch('');
    setCategory('All');
    setOffice('All');
  }

  return (
    <div>
      {/* Filters */}
      <div className="mb-6 flex flex-wrap items-end gap-4">
        {/* Search */}
        <div className="flex w-full flex-col gap-1 sm:w-64">
          <label
            htmlFor="search-filter"
            className="text-sm font-medium text-[var(--color-gray-700)] pl-1"
          >
            Search
          </label>
          <input
            id="search-filter"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search equipment…"
            className="rounded-[var(--radius-md)] border border-[var(--color-gray-200)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          />
        </div>

        {/* Category */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="category-filter"
            className="text-sm font-medium text-[var(--color-gray-700)] pl-1"
          >
            Category
          </label>
          <select
            id="category-filter"
            value={category}
            onChange={(e) => setCategory(e.target.value as EquipmentCategory | 'All')}
            className="rounded-[var(--radius-md)] border border-[var(--color-gray-200)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Office */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="office-filter"
            className="text-sm font-medium text-[var(--color-gray-700)] pl-1"
          >
            Office
          </label>
          <select
            id="office-filter"
            value={office}
            onChange={(e) => setOffice(e.target.value as EquipmentOffice | 'All')}
            className="rounded-[var(--radius-md)] border border-[var(--color-gray-200)] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
          >
            <option value="All">All Offices</option>
            {OFFICES.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </div>

        {/* Clear all */}
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="px-3 py-2 text-sm text-[var(--color-primary)] underline hover:no-underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <p className="text-sm text-[var(--color-gray-500)]">
          No equipment matches the selected filters.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}