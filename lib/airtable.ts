// src/lib/airtable.ts
// Server-side only — never import this in a "use client" file.
// This module wraps the Airtable REST API for the Equipment Loan Bank.

import Airtable, { FieldSet, Records } from 'airtable';

// Represents one equipment item as it appears on the website.
// This type is decoupled from Airtable's raw field names so the
// rest of the app doesn't depend on Airtable's column naming.
export interface EquipmentRecord {
  id: string;
  name: string;
  category: string;
  available: boolean;
  condition: 'Good' | 'Fair' | 'Needs Repair';
  description: string;
  loanStatus: 'Available' | 'Checked Out' | 'Reserved';
  imageUrl?: string;
}

// Valid statuses that staff can set via the update endpoint.
// Using a union type prevents arbitrary strings from being sent to Airtable.
export type LoanStatus = 'Available' | 'Checked Out' | 'Reserved';

// Creates a scoped Airtable base client. Called per-request because
// Next.js API routes are stateless serverless functions.
function getBase() {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;

  if (!apiKey || !baseId) {
    throw new Error(
      'Missing AIRTABLE_API_KEY or AIRTABLE_BASE_ID. ' +
      'Check your .env.local file.'
    );
  }

  return new Airtable({ apiKey }).base(baseId);
}

// Returns the table name, defaulting to "Equipment" if not set.
function getTableName(): string {
  return process.env.AIRTABLE_TABLE_NAME || 'Equipment';
}

// Maps a raw Airtable record to our typed EquipmentRecord.
// This isolates the rest of the app from Airtable's field naming.
function mapRecord(record: { id: string; fields: FieldSet }): EquipmentRecord {
  return {
    id: record.id,
    name: (record.fields['Name'] as string) ?? 'Unknown',
    category: (record.fields['Category'] as string) ?? 'Uncategorized',
    available: (record.fields['Available'] as boolean) ?? false,
    condition: (record.fields['Condition'] as EquipmentRecord['condition']) ?? 'Good',
    description: (record.fields['Description'] as string) ?? '',
    loanStatus: (record.fields['Loan Status'] as LoanStatus) ?? 'Available',
    imageUrl: record.fields['Image URL'] as string | undefined,
  };
}

// Fetches all available equipment, sorted alphabetically.
// Returns an empty array on error so the UI can show a graceful empty state.
export async function getAvailableEquipment(): Promise<EquipmentRecord[]> {
  try {
    const base = getBase();
    const records: Records<FieldSet> = await base(getTableName())
      .select({
        filterByFormula: '{Available} = TRUE()',
        sort: [{ field: 'Name', direction: 'asc' }],
      })
      .all();

    return records.map(mapRecord);
  } catch (error) {
    console.error('[Airtable] Failed to fetch equipment:', error);
    return [];
  }
}

// Fetches ALL equipment (including checked-out items) for the staff view.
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

// Updates the loan status of a single equipment record in Airtable.
// Returns the updated record, or null if the update failed.
export async function updateLoanStatus(
  recordId: string,
  status: LoanStatus
): Promise<EquipmentRecord | null> {
  try {
    const base = getBase();
    const updated = await base(getTableName()).update(recordId, {
      'Loan Status': status,
      'Available': status === 'Available',
    });

    return mapRecord({ id: updated.id, fields: updated.fields });
  } catch (error) {
    console.error('[Airtable] Failed to update loan status:', error);
    return null;
  }
}
