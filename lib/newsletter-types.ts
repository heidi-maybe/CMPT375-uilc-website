// lib/newsletter-types.ts
// Types shared between the newsletter form component and API route.

export const INTEREST_OPTIONS = [
  { value: 'events', label: 'Events & Workshops' },
  { value: 'services', label: 'Services & Programs' },
  { value: 'advocacy', label: 'Advocacy & Policy' },
  { value: 'volunteer', label: 'Volunteer Opportunities' },
  { value: 'general', label: 'General Updates' },
] as const;

export type InterestArea = typeof INTEREST_OPTIONS[number]['value'];

export interface NewsletterFormData {
  email: string;
  firstName?: string;
  lastName?: string;
  interests: InterestArea[];
}

export interface NewsletterSubmissionResult {
  success: boolean;
  message: string;
}