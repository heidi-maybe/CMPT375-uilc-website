// app/api/webhooks/bonterra/route.ts
// Receives webhook events from Bonterra when donations are completed.
// On donation.completed: adds the donor to the Brevo newsletter list.

import { NextRequest, NextResponse } from 'next/server';
import { validateWebhookSignature } from '@/lib/webhook-validation';
import { addBrevoContact } from '@/lib/brevo';

// Expected shape of the Bonterra webhook payload.
// Update this when you receive actual webhook documentation.
interface BonterraDonationEvent {
  event: string;
  timestamp: string;
  data: {
    donation_id: string;
    amount_cents: number;
    currency: string;
    donor: {
      email: string;
      first_name: string;
      last_name: string;
    };
    recurring: boolean;
    campaign: string;
  };
}

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.BONTERRA_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error('[Webhook] Missing BONTERRA_WEBHOOK_SECRET');
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
  }

  // Step 1: Read the raw body for signature validation.
  // We need the raw string, not the parsed JSON, to compute the HMAC.
  const rawBody = await request.text();
  const signature = request.headers.get('x-bonterra-signature') || '';

  // Step 2: Validate the webhook signature
  if (!validateWebhookSignature(rawBody, signature, webhookSecret)) {
    console.warn('[Webhook] Invalid signature — rejecting request');
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  // Step 3: Parse and process the event
  try {
    const event: BonterraDonationEvent = JSON.parse(rawBody);

    // Only process donation.completed events
    if (event.event !== 'donation.completed') {
      // Acknowledge other events without processing
      return NextResponse.json({ received: true });
    }

    const { donor } = event.data;

    // Step 4: Add donor to Brevo newsletter list
    const donorListId = Number(process.env.BREVO_DONOR_LIST_ID);
    if (!donorListId) {
      console.error('[Webhook] Missing BREVO_DONOR_LIST_ID');
      return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
    }

    const contactId = await addBrevoContact({
      email: donor.email,
      firstName: donor.first_name,
      lastName: donor.last_name,
      source: 'donation',
      listIds: [donorListId],
    });

    if (contactId !== null) {
      console.info(
        `[Webhook] Donor synced to newsletter: donation=${event.data.donation_id}, brevo_contact=${contactId}`
      );
    } else {
      // Log the failure but still acknowledge the webhook.
      // Brevo sync failure shouldn't cause Bonterra to retry the webhook.
      console.error(
        `[Webhook] Failed to sync donor to newsletter: donation=${event.data.donation_id}`
      );
    }

    // Always return 200 to acknowledge receipt — Bonterra may retry on non-200
    return NextResponse.json({ received: true, synced: contactId !== null });
  } catch (error) {
    console.error('[Webhook] Error processing Bonterra event:', error);
    return NextResponse.json({ error: 'Processing error' }, { status: 500 });
  }
}