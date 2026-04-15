// app/api/newsletter/subscribe/route.ts
// Adds a contact to the Brevo newsletter list.

import { NextRequest, NextResponse } from 'next/server';
import { addBrevoContact } from '@/lib/brevo';
import type { NewsletterFormData } from '@/lib/newsletter-types';

// Simple email validation regex — catches the most obvious invalid formats.
// Not exhaustive, but Brevo will do its own validation as well.
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const data: NewsletterFormData = await request.json();

    // Validate email
    if (!data.email || !EMAIL_REGEX.test(data.email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    // Sanitize inputs — strip HTML tags
    const sanitizedEmail = data.email.trim().toLowerCase();
    const firstName = data.firstName?.replace(/<[^>]*>/g, '').trim() || '';
    const lastName = data.lastName?.replace(/<[^>]*>/g, '').trim() || '';

    const listId = Number(process.env.BREVO_NEWSLETTER_LIST_ID);
    if (!listId) {
      console.error('[Newsletter] Missing BREVO_NEWSLETTER_LIST_ID');
      return NextResponse.json(
        { success: false, message: 'Newsletter signup is temporarily unavailable.' },
        { status: 500 }
      );
    }

    // Build interest tags as a comma-separated string for Brevo attributes
    const interests = data.interests?.join(',') || 'general';

    const contactId = await addBrevoContact({
      email: sanitizedEmail,
      firstName,
      lastName,
      source: 'website-newsletter',
      listIds: [listId],
    });

    if (contactId === null) {
      return NextResponse.json(
        {
          success: false,
          message: 'We were unable to subscribe you at this time. Please try again later.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        'Thanks for subscribing! Check your email to confirm your subscription.',
    });
  } catch (error) {
    console.error('[Newsletter API] Error:', error);
    return NextResponse.json(
      { success: false, message: 'An unexpected error occurred. Please try again.' },
      { status: 500 }
    );
  }
}