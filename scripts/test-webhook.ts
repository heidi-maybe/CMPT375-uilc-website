// scripts/test-webhook.ts
// Run with: npx tsx scripts/test-webhook.ts
// Sends a simulated Bonterra webhook to the local dev server for testing.

import { createHmac } from 'crypto';

const WEBHOOK_URL = 'http://localhost:3000/api/webhooks/bonterra';
const WEBHOOK_SECRET = process.env.BONTERRA_WEBHOOK_SECRET || 'test-secret';

const payload = JSON.stringify({
  event: 'donation.completed',
  timestamp: new Date().toISOString(),
  data: {
    donation_id: 'don_test_001',
    amount_cents: 2500,
    currency: 'USD',
    donor: {
      email: 'test-donor@example.com',
      first_name: 'Test',
      last_name: 'Donor',
    },
    recurring: false,
    campaign: 'general-fund',
  },
});

const signature =
  'sha256=' +
  createHmac('sha256', WEBHOOK_SECRET).update(payload, 'utf-8').digest('hex');

async function sendTestWebhook() {
  const response = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-bonterra-signature': signature,
    },
    body: payload,
  });

  console.log(`Status: ${response.status}`);
  console.log('Response:', await response.json());
}

sendTestWebhook().catch(console.error);