// app/api/contact/route.ts
import { NextResponse } from 'next/server';
import { sendEmail } from '@/lib/email';

// Simple in-memory rate limiting (Map<IP, Timestamp>)
const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_MS = 60 * 1000; // 1 minute between submissions per IP

export async function POST(request: Request) {
    try {
        // 1. Basic Rate Limiting
        const ip = request.headers.get('x-forwarded-for') || 'unknown';
        const lastRequest = rateLimitMap.get(ip);
        if (lastRequest && Date.now() - lastRequest < RATE_LIMIT_MS) {
            return NextResponse.json({ error: 'Too many requests. Please wait a moment.' }, { status: 429 });
        }
        rateLimitMap.set(ip, Date.now());

        const body = await request.json();
        const { name, email, message, _honeypot } = body;

        // 2. Honeypot Check (Bot Protection)
        if (_honeypot) {
            console.warn(`[API /contact] Honeypot triggered by IP: ${ip}`);
            return NextResponse.json({ success: true }); // Silent 200
        }

        // 3. Validation & Sanitization
        if (!name || !email || !message) {
            return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json({ error: 'Invalid email format.' }, { status: 400 });
        }

        // Strip HTML tags and enforce length limits
        const cleanName = name.replace(/<[^>]*>?/gm, '').substring(0, 100);
        const cleanEmail = email.replace(/<[^>]*>?/gm, '').substring(0, 100);
        const cleanMessage = message.replace(/<[^>]*>?/gm, '').substring(0, 2000);

        // 4. Send Email
        const result = await sendEmail({
            to: process.env.CONTACT_EMAIL_TO || '', // Where staff receives the mail
            replyTo: cleanEmail, // Allows staff to hit "Reply" directly to the visitor
            subject: `New Website Inquiry from ${cleanName}`,
            text: `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`,
        });

        if (!result.success) {
            throw new Error('Email service failed');
        }

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error('[API /contact] Error:', error);
        return NextResponse.json(
            { error: 'Failed to send message. Please try again later.' },
            { status: 500 }
        );
    }
}
