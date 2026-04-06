// __tests__/lib/webhook-validation.test.ts
import { describe, it, expect } from '@jest/globals';
import { createHmac } from 'crypto';
import { validateWebhookSignature } from '@/lib/webhook-validation';

const SECRET = 'test-webhook-secret-12345';

function signPayload(payload: string): string {
  const digest = createHmac('sha256', SECRET).update(payload, 'utf-8').digest('hex');
  return `sha256=${digest}`;
}

describe('validateWebhookSignature', () => {
  it('returns true for a valid signature', () => {
    const payload = '{"event":"donation.completed"}';
    const signature = signPayload(payload);
    expect(validateWebhookSignature(payload, signature, SECRET)).toBe(true);
  });

  it('returns false for a tampered payload', () => {
    const original = '{"event":"donation.completed"}';
    const tampered = '{"event":"donation.completed","hacked":true}';
    const signature = signPayload(original);
    expect(validateWebhookSignature(tampered, signature, SECRET)).toBe(false);
  });

  it('returns false for a missing sha256= prefix', () => {
    const payload = '{"event":"donation.completed"}';
    const rawDigest = createHmac('sha256', SECRET).update(payload).digest('hex');
    expect(validateWebhookSignature(payload, rawDigest, SECRET)).toBe(false);
  });

  it('returns false for an empty signature', () => {
    expect(validateWebhookSignature('{}', '', SECRET)).toBe(false);
  });
});