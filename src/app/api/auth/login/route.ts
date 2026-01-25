import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { setSessionCookie } from '@/lib/auth';
import { applyRateLimit, createSecureErrorResponse } from '@/lib/security';
import { LoginSchema, handleValidationError } from '@/lib/validation';

export async function POST(request: NextRequest) {
  const rateLimitError = applyRateLimit(request, 'OTP_VERIFY', 'auth-login');
  if (rateLimitError) return rateLimitError;

  try {
    const body = await request.json();

    // Validate input
    let validatedData;
    try {
      validatedData = await LoginSchema.parseAsync(body);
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

    const { mobile, verified } = validatedData;

    await setSessionCookie(mobile);

    return NextResponse.json({
      success: true,
      message: 'Login successful',
    });
  } catch (error) {
    console.error('[API] Auth login error:', error);
    return createSecureErrorResponse(error, 500);
  }
}
