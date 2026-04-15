// lib/airtable.ts
// Server-side only — never import this in a "use client" file.
// Wraps the Airtable REST API for the Equipment Loan Bank.

import Airtable, { FieldSet, Records } from 'airtable';

// ── Types aligned with the Equipment Loan Bank DDL ──

export type EquipmentCategory =
  | 'Mobility'
  | 'Hearing'
  | 'Vision'
  | 'Daily Living'
  | 'Communication'
  | 'Ramps & Access'
  | 'Other';

export type EquipmentStatus =
  | 'Available'
  | 'Checked Out'
  | 'Reserved'
  | 'Maintenance'
  | 'Decommissioned';

export type EquipmentCondition =
  | 'New'
  | 'Good'
  | 'Fair'
  | 'Poor'
  | 'Broken';

export type EquipmentOffice = 'SLC' | 'Tooele';

export interface EquipmentRecord {
  id: string;
  name: string;
  category: EquipmentCategory;
  description: string;
  imageUrl?: string;
  available: boolean;
  status: EquipmentStatus;
  condition: EquipmentCondition;
  office?: EquipmentOffice;
}

// ── Airtable client ──

function getBase() {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!apiKey || !baseId) {
    throw new Error(
      'Missing AIRTABLE_API_KEY or AIRTABLE_BASE_ID. Check your .env.local file.'
    );
  }

  return new Airtable({ apiKey }).base(baseId);
}

function getTableName(): string {
  return process.env.AIRTABLE_TABLE_NAME || 'Equipment';
}

// Maps an Airtable record to our typed EquipmentRecord.
// Airtable field names must match the column names in the base exactly.
function mapRecord(record: { id: string; fields: FieldSet }): EquipmentRecord {
  return {
    id: record.id,
    name: (record.fields['Name'] as string) ?? 'Unknown',
    category: (record.fields['Category'] as EquipmentCategory) ?? 'Other',
    description: (record.fields['Description'] as string) ?? '',
    imageUrl: extractImageUrl(record.fields['Image']),
    status: (record.fields['Status'] as EquipmentStatus) ?? 'Available',
    available: (record.fields['Status'] as string) === 'Available',
    condition: (record.fields['Condition'] as EquipmentCondition) ?? 'Good',
    office: (record.fields['Office'] as EquipmentOffice) ?? undefined,
  };
}

// Airtable attachment fields return an array of objects with a `url` property.
// This extracts the first image URL, or returns undefined.
function extractImageUrl(field: unknown): string | undefined {
  if (Array.isArray(field) && field.length > 0 && typeof field[0]?.url === 'string') {
    return field[0].url;
  }
  if (typeof field === 'string') {
    return field;
  }
  return undefined;
}

// ── Public queries ──

// Fetches available equipment for the public listing page.
export async function getAvailableEquipment(): Promise<EquipmentRecord[]> {
  try {
    const base = getBase();
    const records: Records<FieldSet> = await base(getTableName())
      .select({
        filterByFormula: '{Status} = "Available"',
        sort: [{ field: 'Name', direction: 'asc' }],
      })
      .all();

    return records.map(mapRecord);
  } catch (error) {
    console.error('[Airtable] Failed to fetch equipment:', error);
    return [];
  }
}

// Fetches ALL equipment (staff view — includes checked-out, maintenance, etc.)
export async function getAllEquipment(): Promise<EquipmentRecord[]> {
  try {
    const base = getBase();
    const records = await base(getTableName())
      .select({ sort: [{ field: 'Name', direction: 'asc' }] })
      .all();

    return records.map(mapRecord);
  } catch (error) {
    console.error('[Airtable] Failed to fetch all equipment:', error);
    return [];
  }
}
