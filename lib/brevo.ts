// lib/brevo.ts
// Server-side only — wraps the Brevo REST API for contact management.
// Used by the Bonterra webhook handler and the newsletter signup form.

interface BrevoContact {
  email: string;
  firstName?: string;
  lastName?: string;
  source: string;
  listIds: number[];
}

// Adds a contact to a Brevo list. If the contact already exists, their
// attributes are updated (updateEnabled: true).
// Returns the contact ID on success, or null on failure.
export async function addBrevoContact(contact: BrevoContact): Promise<number | null> {
  const apiKey = process.env.BREVO_API_KEY;

  if (!apiKey) {
    throw new Error('Missing BREVO_API_KEY environment variable.');
  }

  try {
    const response = await fetch('https://api.brevo.com/v3/contacts', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: contact.email,
        attributes: {
          FIRSTNAME: contact.firstName || '',
          LASTNAME: contact.lastName || '',
          SOURCE: contact.source,
        },
        listIds: contact.listIds,
        updateEnabled: true, // Update existing contacts rather than erroring on duplicates
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`[Brevo] Failed to add contact (${response.status}):`, errorBody);
      return null;
    }

    const result = await response.json();
    return result.id;
  } catch (error) {
    console.error('[Brevo] Error adding contact:', error);
    return null;
  }
}