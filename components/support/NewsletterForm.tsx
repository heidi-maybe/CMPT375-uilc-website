// components/support/NewsletterForm.tsx
'use client';

// Newsletter signup form. Can be placed on any page — the Support landing
// page, the footer, or a dedicated newsletter page.

import { useState, type FormEvent } from 'react';
import Input from '@/components/shared/Input';
import Button from '@/components/shared/Button';
import Alert from '@/components/shared/Alert';
import {
  INTEREST_OPTIONS,
  type NewsletterFormData,
  type NewsletterSubmissionResult,
  type InterestArea,
} from '@/lib/newsletter-types';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [interests, setInterests] = useState<InterestArea[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<NewsletterSubmissionResult | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setResult(null);

    const formData: NewsletterFormData = {
      email,
      firstName: firstName || undefined,
      interests: interests.length > 0 ? interests : ['general'],
    };

    try {
      const response = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data: NewsletterSubmissionResult = await response.json();
      setResult(data);

      if (data.success) {
        // Clear the form on success
        setEmail('');
        setFirstName('');
        setInterests([]);
      }
    } catch {
      setResult({
        success: false,
        message: 'Unable to connect. Please try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (result?.success) {
    return (
      <Alert variant="success">
        <p className="font-semibold">You&apos;re signed up!</p>
        <p>{result.message}</p>
      </Alert>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-md flex-col gap-4">
      {result && !result.success && (
        <Alert variant="error">{result.message}</Alert>
      )}

      <Input
        label="Email Address"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your.email@example.com"
      />

      <Input
        label="First Name (optional)"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
      />

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium">
          I&apos;m interested in (optional):
        </legend>
        <div className="flex flex-wrap gap-3">
          {INTEREST_OPTIONS.map((option) => (
            <label key={option.value} className="flex items-center gap-1.5 text-sm">
              <input
                type="checkbox"
                checked={interests.includes(option.value)}
                onChange={(e) => {
                  setInterests((prev) =>
                    e.target.checked
                      ? [...prev, option.value]
                      : prev.filter((i) => i !== option.value)
                  );
                }}
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <Button type="submit" variant="primary" disabled={submitting}>
        {submitting ? 'Subscribing...' : 'Subscribe'}
      </Button>

      <p className="text-xs text-gray-500">
        We respect your privacy. Unsubscribe at any time via the link in any email.
      </p>
    </form>
  );
}