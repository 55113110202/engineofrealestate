import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyOTP, sendSuccessSMS } from '@/lib/msg91';
import { createServerClient, DATABASE_ID, COLLECTIONS, NodeID, Query } from '@/lib/appwrite';
import { applyRateLimit, createSecureErrorResponse } from '@/lib/security';
import { VerifyOTPQuickSchema, handleValidationError } from '@/lib/validation';

export async function POST(request: NextRequest) {
  const rateLimitError = applyRateLimit(request, 'OTP_VERIFY', 'verify-otp-quick');
  if (rateLimitError) return rateLimitError;

  try {
    const body = await request.json();

    // Validate input
    let validatedData;
    try {
      validatedData = await VerifyOTPQuickSchema.parseAsync(body);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = handleValidationError(error);
        return NextResponse.json(
          { success: false, error: 'Validation failed', details: errors },
          { status: 400 }
        );
      }
      throw error;
    }

    const { name, mobile: cleanMobile, email, otp, reqId } = validatedData;

    // Check if this is a fallback case (no OTP verification needed)
    const isFallback = reqId === 'fallback-no-otp' || reqId === 'international-no-otp';

    if (!isFallback) {
      // For Indian numbers, OTP is required
      if (!otp) {
        return NextResponse.json(
          { success: false, error: 'OTP is required' },
          { status: 400 }
        );
      }

      console.log('[API] Verifying OTP...');
      const verifyResult = await verifyOTP(cleanMobile, otp, reqId);

      if (!verifyResult.success) {
        return NextResponse.json(
          { success: false, error: verifyResult.error || 'Invalid OTP' },
          { status: 400 }
        );
      }
      console.log('[API] OTP verified. Creating/updating user...');
    } else {
      console.log('[API] Fallback mode - skipping OTP verification for:', reqId);
    }

    const { databases } = createServerClient();

    try {
      // Check if user exists
      const existingOwners = await databases.listDocuments(
        DATABASE_ID,
        COLLECTIONS.OWNER_DETAILS,
        [Query.equal('mobile', cleanMobile)]
      );

      let userId: string;

      if (existingOwners.documents.length > 0) {
        const existingOwner = existingOwners.documents[0];
        userId = existingOwner.$id;

        // Update basic info only
        await databases.updateDocument(
          DATABASE_ID,
          COLLECTIONS.OWNER_DETAILS,
          userId,
          {
            customer_name: name.trim(),
            mobile: cleanMobile,
            email_id: email.trim(),
          }
        );

        console.log(`[API] Updated existing owner: ${userId}`);
      } else {
        // Generate customer ID for new owner
        const allCustomers = await databases.listDocuments(
          DATABASE_ID,
          COLLECTIONS.OWNER_DETAILS,
          [Query.limit(5000)]
        );

        const ownersCount = allCustomers.documents.filter(doc => 
          doc.customer_type && doc.customer_type.startsWith('own')
        ).length;

        const customerId = `own${String(ownersCount + 1).padStart(3, '0')}`;

        // Create new owner with minimal data
        const newOwner = await databases.createDocument(
          DATABASE_ID,
          COLLECTIONS.OWNER_DETAILS,
          NodeID.unique(),
          {
            customer_name: name.trim(),
            mobile: cleanMobile,
            email_id: email.trim(),
            customer_type: customerId,
          }
        );

        userId = newOwner.$id;
        console.log(`[API] Created new owner: ${userId} with customer ID: ${customerId}`);

        // Send success SMS for new registration
        try {
          console.log('[API] Attempting to send registration success SMS to:', cleanMobile);
          const smsResult = await sendSuccessSMS(cleanMobile, {
            name: name.trim(),
          });
          console.log('[API] SMS result:', smsResult);
          if (smsResult.success) {
            console.log('[API] Registration success SMS sent');
          } else {
            console.error('[API] SMS sending failed:', smsResult.error);
          }
        } catch (smsError: any) {
          // Don't fail the request if SMS fails
          console.error('[API] Failed to send registration success SMS:', smsError.message);
        }
      }

      return NextResponse.json({
        success: true,
        userId: userId,
        message: 'Phone verified successfully',
      });
    } catch (dbError: any) {
      console.error('[API] Appwrite Error:', dbError);
      return createSecureErrorResponse(dbError, 500);
    }
  } catch (error: any) {
    console.error('[API] Verify OTP Error:', error);
    return createSecureErrorResponse(error, 500);
  }
}
