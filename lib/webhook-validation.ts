// lib/webhook-validation.ts
// Validates webhook signatures to ensure requests are authentically from Bonterra.
// This prevents attackers from forging webhook calls.

import { createHmac, timingSafeEqual } from 'crypto';

// Validates an HMAC-SHA256 webhook signature.
// Returns true if the signature matches, false otherwise.
// Uses timing-safe comparison to prevent timing attacks.
export function validateWebhookSignature(
  payload: string,
  signature: string,
  secret: string
): boolean {
  // The signature header typically looks like: "sha256=<hex digest>"
  const expectedPrefix = 'sha256=';
  if (!signature.startsWith(expectedPrefix)) {
    return false;
  }

  const receivedDigest = signature.slice(expectedPrefix.length);
  const computedDigest = createHmac('sha256', secret)
    .update(payload, 'utf-8')
    .digest('hex');

  // timingSafeEqual prevents timing attacks — always compare in constant time
  try {
    return timingSafeEqual(
      Buffer.from(receivedDigest, 'hex'),
      Buffer.from(computedDigest, 'hex')
    );
  } catch {
    // If buffers are different lengths, timingSafeEqual throws — that means mismatch
    return false;
  }
}