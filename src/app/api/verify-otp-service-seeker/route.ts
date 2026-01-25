import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { verifyOTP } from '@/lib/msg91';
import { applyRateLimit, createSecureErrorResponse } from '@/lib/security';
import { VerifyOTPQuickSchema, handleValidationError } from '@/lib/validation';

export async function POST(request: NextRequest) {
  const rateLimitError = applyRateLimit(request, 'OTP_VERIFY', 'verify-otp-service-seeker');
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

      console.log('[API] Verifying OTP for service seeker...');
      const verifyResult = await verifyOTP(cleanMobile, otp, reqId);

      if (!verifyResult.success) {
        return NextResponse.json(
          { success: false, error: verifyResult.error || 'Invalid OTP' },
          { status: 400 }
        );
      }

      console.log('[API] OTP verified successfully for service seeker');
    } else {
      console.log('[API] Fallback mode - skipping OTP verification for service seeker:', reqId);
    }

    // For service seekers, we just verify OTP - don't save to OWNER_DETAILS
    // The actual service seeker data will be saved when they submit the form
    return NextResponse.json({
      success: true,
      message: 'Phone verified successfully',
    });
  } catch (error: any) {
    console.error('[API] Verify OTP Service Seeker Error:', error);
    return createSecureErrorResponse(error, 500);
  }
}

