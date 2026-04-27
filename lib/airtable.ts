// lib/airtable.ts
// Server-side only — never import this in a "use client" file.
// Calls the Airtable REST API directly via fetch. Avoids the `airtable`
// npm package (CommonJS, bundling pain on Vercel serverless). Anything
// that touches process.env or makes network calls stays out of the
// client bundle.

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

// ── Internal helpers ──

interface AirtableAttachment {
  url: string;
}

interface AirtableRecord {
  id: string;
  fields: Record<string, unknown>;
}

interface AirtableListResponse {
  records: AirtableRecord[];
  offset?: string;
}

function getConfig() {
  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME || 'Equipment';

  if (!apiKey || !baseId) {
    throw new Error(
      'Missing AIRTABLE_API_KEY or AIRTABLE_BASE_ID. Check your environment variables.'
    );
  }

  return { apiKey, baseId, tableName };
}

function mapRecord(record: AirtableRecord): EquipmentRecord {
  const fields = record.fields;
  return {
    id: record.id,
    name: (fields['Name'] as string) ?? 'Unknown',
    category: (fields['Category'] as EquipmentCategory) ?? 'Other',
    description: (fields['Description'] as string) ?? '',
    imageUrl: extractImageUrl(fields['Image']),
    status: (fields['Status'] as EquipmentStatus) ?? 'Available',
    available: (fields['Status'] as string) === 'Available',
    condition: (fields['Condition'] as EquipmentCondition) ?? 'Good',
    office: (fields['Office'] as EquipmentOffice) ?? undefined,
  };
}

// Airtable attachment fields return an array of objects with a `url` property.
function extractImageUrl(field: unknown): string | undefined {
  if (
    Array.isArray(field) &&
    field.length > 0 &&
    typeof (field[0] as AirtableAttachment)?.url === 'string'
  ) {
    return (field[0] as AirtableAttachment).url;
  }
  if (typeof field === 'string') {
    return field;
  }
  return undefined;
}

// Fetches all pages from a list query; Airtable paginates at 100 records.
async function fetchAllRecords(
  config: ReturnType<typeof getConfig>,
  searchParams: URLSearchParams,
): Promise<AirtableRecord[]> {
  const { apiKey, baseId, tableName } = config;
  const records: AirtableRecord[] = [];
  let offset: string | undefined;

  do {
    const url = new URL(
      `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(tableName)}`,
    );
    searchParams.forEach((value, key) => url.searchParams.append(key, value));
    if (offset) url.searchParams.set('offset', offset);

    const res = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${apiKey}` },
      // Server-side cache; keep fresh for ~60s.
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      throw new Error(
        `Airtable API ${res.status}: ${await res.text().catch(() => '<no body>')}`,
      );
    }

    const data = (await res.json()) as AirtableListResponse;
    records.push(...data.records);
    offset = data.offset;
  } while (offset);

  return records;
}

// ── Public queries ──

export async function getAvailableEquipment(): Promise<EquipmentRecord[]> {
  try {
    const config = getConfig();
    const params = new URLSearchParams({
      filterByFormula: '{Status} = "Available"',
    });
    params.append('sort[0][field]', 'Name');
    params.append('sort[0][direction]', 'asc');

    const records = await fetchAllRecords(config, params);
    return records.map(mapRecord);
  } catch (error) {
    console.error('[Airtable] Failed to fetch equipment:', error);
    return [];
  }
}

export async function getAllEquipment(): Promise<EquipmentRecord[]> {
  try {
    const config = getConfig();
    const params = new URLSearchParams();
    params.append('sort[0][field]', 'Name');
    params.append('sort[0][direction]', 'asc');

    const records = await fetchAllRecords(config, params);
    return records.map(mapRecord);
  } catch (error) {
    console.error('[Airtable] Failed to fetch all equipment:', error);
    return [];
  }
}
