// Example: adding to the existing support page or a dedicated newsletter page
// app/about/newsletter/page.tsx (or app/support/newsletter/page.tsx)

import Section from '@/components/shared/Section';
import { NewsletterForm } from '@/components/support/NewsletterForm';
import type { Metadata } from 'next';
import Input from '@/components/shared/Input';
import Button from '@/components/shared/Button';
import Alert from '@/components/shared/Alert';

export const metadata: Metadata = {
  title: 'Newsletter | Utah Independent Living Center',
  description:
    'Subscribe to the UILC newsletter for updates on services, events, workshops, and advocacy.',
};

export default function NewsletterPage() {
  return (
    <Section background="white">
      <h1 className="mb-4 text-3xl font-bold">Stay Connected</h1>
      <p className="mb-8 max-w-2xl text-gray-700">
        Sign up for our newsletter to receive updates about UILC services,
        upcoming events, workshops, and advocacy efforts in Salt Lake, Tooele,
        and Summit counties.
      </p>
      <NewsletterForm />
    </Section>
  );
}