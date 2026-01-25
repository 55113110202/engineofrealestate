import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendContactInquiryEmail } from '@/lib/pica-email';
import { applyRateLimit, createSecureErrorResponse } from '@/lib/security';

// Validation schema for contact inquiry
const ContactInquirySchema = z.object({
    name: z.string()
        .min(2, 'Name must be at least 2 characters')
        .max(100, 'Name must be less than 100 characters')
        .transform(val => val.trim()),
    mobile: z.string()
        .regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number')
        .transform(val => val.trim()),
    propertyId: z.string().optional(),
    propertyTitle: z.string().optional(),
    propertySlug: z.string().optional(),
});

export async function POST(request: NextRequest) {
    // Apply rate limiting
    const rateLimitError = applyRateLimit(request, 'SUBMIT', 'contact-inquiry');
    if (rateLimitError) return rateLimitError;

    try {
        const body = await request.json();

        // Validate input
        let validatedData;
        try {
            validatedData = await ContactInquirySchema.parseAsync(body);
        } catch (error) {
            if (error instanceof z.ZodError) {
                const errors = error.issues.map((e: z.ZodIssue) => ({
                    field: e.path.join('.'),
                    message: e.message,
                }));
                return NextResponse.json(
                    { success: false, error: 'Validation failed', details: errors },
                    { status: 400 }
                );
            }
            throw error;
        }

        const { name, mobile, propertyId, propertyTitle, propertySlug } = validatedData;

        console.log('[API] Contact inquiry received:', { name, mobile, propertyId });

        // Send email notification
        try {
            console.log('[API] Sending contact inquiry email...');
            const emailResult = await sendContactInquiryEmail({
                name,
                mobile,
                propertyId,
                propertyTitle,
                propertySlug,
            });

            console.log('[API] Email result:', emailResult);
            if (emailResult.success) {
                console.log('[API] Contact inquiry email sent successfully');
            } else {
                console.error('[API] Email sending failed:', emailResult.error);
            }
        } catch (emailError: any) {
            // Don't fail the request if email fails - log it
            console.error('[API] Failed to send contact inquiry email:', emailError.message);
        }

        return NextResponse.json({
            success: true,
            message: 'Thank you! We will contact you soon.',
        });
    } catch (error: any) {
        console.error('[API] Contact Inquiry Error:', error);
        return createSecureErrorResponse(error, 500);
    }
}
