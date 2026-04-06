// __tests__/fixtures/bonterra.ts
export const mockDonationEvent = {
  event: 'donation.completed',
  timestamp: '2026-03-30T15:00:00Z',
  data: {
    donation_id: 'don_test_001',
    amount_cents: 5000,
    currency: 'USD',
    donor: {
      email: 'test@example.com',
      first_name: 'Test',
      last_name: 'Donor',
    },
    recurring: false,
    campaign: 'general-fund',
  },
};

export const mockNonDonationEvent = {
  event: 'contact.updated',
  timestamp: '2026-03-30T15:00:00Z',
  data: { contact_id: 'con_001' },
};