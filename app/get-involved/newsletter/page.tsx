/**
 * Newsletter Page
 * Route: /about/newsletter
 * Team: LEARN
 *
 * Newsletter signup form and archive of latest issues.
 * CTA: newsletter signup form.
 */

import type { Metadata } from "next";
import Breadcrumb from "@/components/shared/Breadcrumb";
import Button from "@/components/shared/Button";
import Image from "next/image";
import { Section } from '@/components/shared/Section';
import { NewsletterForm } from '@/components/support/NewsletterForm';

export const metadata: Metadata = {
  title: "Newsletter",
  description: "Subscribe to the UILC newsletter and browse past issues.",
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
