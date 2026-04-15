// lib/email.ts
// Server-side only — sends emails via Brevo (Sendinblue) API.
// Uses an API Key (BREVO_API_KEY) stored in environment variables.

export interface EmailPayload {
    to: string;
    from?: string; // Optional: defaults to BREVO_SENDER_EMAIL if not provided
    replyTo?: string;
    subject: string;
    text: string;
}

/**
 * Sends a transactional email using the Brevo REST API.
 * Follows the pattern established in lib/google-calendar.ts.
 */
export async function sendEmail({
    to,
    from,
    replyTo,
    subject,
    text
}: EmailPayload): Promise<{ success: boolean; messageId?: string }> {

    const apiKey = process.env.BREVO_API_KEY;
    const defaultSender = process.env.CONTACT_EMAIL_FROM || 'no-reply@yourdomain.com';

    if (!apiKey) {
        throw new Error('Missing BREVO_API_KEY. Check your .env.local file.');
    }

    try {
        const response = await fetch('https://api.brevo.com/v3/smtp/email', {
            method: 'POST',
            headers: {
                'accept': 'application/json',
                'api-key': apiKey,
                'content-type': 'application/json',
            },
            body: JSON.stringify({
                sender: { email: from || defaultSender },
                to: [{ email: to }],
                replyTo: replyTo ? { email: replyTo } : undefined,
                subject: subject,
                textContent: text,
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error(`[Brevo Email] API error (${response.status}):`, errorData);
            throw new Error(`Brevo API returned ${response.status}: ${errorData.message}`);
        }

        const data = await response.json();

        return {
            success: true,
            messageId: data.messageId
        };

    } catch (error) {
        console.error('[Brevo Email] Failed to send email:', error);
        return { success: false };
    }
}
