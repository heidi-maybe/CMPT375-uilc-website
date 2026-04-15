/**
 * Newsletter Page
 * Route: /about/newsletter
 * Redirects to /get-involved/newsletter — kept for backward compatibility.
 */

import { redirect } from 'next/navigation';

export default function NewsletterPage() {
  redirect('/get-involved/newsletter');
}