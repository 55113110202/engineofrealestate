import { NextRequest, NextResponse } from 'next/server';

/**
 * Verify reCAPTCHA token with Google
 * This is a utility function that can be used by other API routes
 */
export async function verifyCaptcha(token: string): Promise<{ success: boolean; error?: string }> {
  const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY?.trim();

  if (!RECAPTCHA_SECRET_KEY) {
    console.error('[API] RECAPTCHA_SECRET_KEY is not configured');
    return { success: false, error: 'CAPTCHA verification is not configured' };
  }

  if (!token || !token.trim()) {
    console.error('[API] CAPTCHA token is missing or empty');
    return { success: false, error: 'CAPTCHA token is required' };
  }

  try {
    // Verify CAPTCHA with Google
    const verifyUrl = 'https://www.google.com/recaptcha/api/siteverify';
    
    const requestBody = `secret=${encodeURIComponent(RECAPTCHA_SECRET_KEY)}&response=${encodeURIComponent(token.trim())}`;
    
    const response = await fetch(verifyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: requestBody,
    });

    const data = await response.json();
    
    // Log for debugging (remove in production if needed)
    if (!data.success) {
      console.error('[API] CAPTCHA verification failed:', {
        errorCodes: data['error-codes'],
        hostname: data.hostname,
        score: data.score,
        action: data.action,
      });
    }

    if (data.success) {
      return { success: true };
    }

    // Handle specific error codes
    const errorCodes = data['error-codes'] || [];
    let errorMessage = 'CAPTCHA verification failed. Please try again.';
    
    if (errorCodes.includes('invalid-input-response')) {
      errorMessage = 'Invalid CAPTCHA token. Please try again.';
    } else if (errorCodes.includes('invalid-input-secret')) {
      errorMessage = 'CAPTCHA configuration error. Please contact support.';
    } else if (errorCodes.includes('timeout-or-duplicate')) {
      errorMessage = 'CAPTCHA token expired. Please try again.';
    } else if (errorCodes.includes('missing-input-response')) {
      errorMessage = 'CAPTCHA token is missing. Please try again.';
    } else if (errorCodes.includes('bad-request')) {
      errorMessage = 'Invalid CAPTCHA request. Please try again.';
    } else if (errorCodes.length > 0) {
      errorMessage = `CAPTCHA verification failed: ${errorCodes.join(', ')}`;
    }
    
    return { success: false, error: errorMessage };
  } catch (error: any) {
    console.error('[API] Verify CAPTCHA Error:', error);
    return { success: false, error: 'Failed to verify CAPTCHA' };
  }
}

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json();

    const result = await verifyCaptcha(token);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'CAPTCHA verified successfully',
      });
    }

    return NextResponse.json(
      { success: false, error: result.error || 'CAPTCHA verification failed' },
      { status: 400 }
    );
  } catch (error: any) {
    console.error('[API] Verify CAPTCHA Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

