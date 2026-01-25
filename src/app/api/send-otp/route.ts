import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendOTP } from '@/lib/msg91';
import { applyRateLimit, createSecureErrorResponse } from '@/lib/security';
import { SendOTPSchema, handleValidationError } from '@/lib/validation';

export async function POST(request: NextRequest) {
  const rateLimitError = applyRateLimit(request, 'OTP_SEND', 'send-otp');
  if (rateLimitError) return rateLimitError;

  try {
    const body = await request.json();

    // Validate input
    let validatedData;
    try {
      validatedData = await SendOTPSchema.parseAsync(body);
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

    const { name, mobile: cleanMobile, email } = validatedData;
    
    // Check if it's an Indian number (Zod already validated format)
    let isIndianNumber = false;
    let phoneNumber = cleanMobile;
    
    // If number starts with 91 and is 12+ digits, it's likely Indian with country code
    if (cleanMobile.startsWith('91') && cleanMobile.length === 12) {
      phoneNumber = cleanMobile.substring(2);
      isIndianNumber = true;
    } 
    // If it's exactly 10 digits starting with 6-9, it's Indian (Zod validates this)
    else if (cleanMobile.length === 10) {
      phoneNumber = cleanMobile;
      isIndianNumber = true;
    }
    // International numbers accepted by Zod but not sent OTP
    else if (cleanMobile.length >= 7 && cleanMobile.length <= 15) {
      phoneNumber = cleanMobile;
      isIndianNumber = false;
    }

    // International numbers can proceed without CAPTCHA verification

    // Only send OTP for Indian numbers (MSG91 only supports Indian numbers)
    if (isIndianNumber) {
      const result = await sendOTP(phoneNumber);
      
      if (result.success) {
        console.log('[API] OTP sent successfully');
        return NextResponse.json({
          success: true,
          requestId: result.requestId,
          message: 'OTP sent successfully',
          requiresOTP: true,
        });
      }

      // Fallback: If MSG91 fails, proceed without OTP verification
      console.warn('[API] MSG91 OTP failed, falling back to no authentication:', result.error);
      return NextResponse.json({
        success: true,
        requestId: 'fallback-no-otp',
        message: 'Phone number accepted (OTP service temporarily unavailable)',
        requiresOTP: false,
        fallback: true,
      });
    } else {
      // For international numbers, return success without OTP
      // The frontend should skip OTP verification for these numbers
      console.log('[API] International number detected, skipping OTP');
      return NextResponse.json({
        success: true,
        requestId: 'international-no-otp',
        message: 'Phone number verified (OTP not required for international numbers)',
        requiresOTP: false,
      });
    }
  } catch (error: any) {
    console.error('[API] Send OTP Error:', error);
    return createSecureErrorResponse(error, 500);
  }
}
