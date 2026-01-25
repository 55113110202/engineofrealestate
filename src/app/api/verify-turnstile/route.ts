import { NextRequest, NextResponse } from 'next/server';

/**
 * Verify Cloudflare Turnstile token
 */
export async function verifyTurnstile(token: string): Promise<{ success: boolean; error?: string }> {
  const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY?.trim();

  if (!TURNSTILE_SECRET_KEY) {
    console.error('[API] TURNSTILE_SECRET_KEY is not configured');
    return { success: false, error: 'Turnstile verification is not configured' };
  }

  if (!token || !token.trim()) {
    return { success: false, error: 'Turnstile token is required' };
  }

  try {
    // Verify Turnstile token with Cloudflare
    const verifyUrl = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
    
    const formData = new URLSearchParams();
    formData.append('secret', TURNSTILE_SECRET_KEY);
    formData.append('response', token.trim());
    
    const response = await fetch(verifyUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    });

    const data = await response.json();

    if (data.success) {
      return { success: true };
    }

    // Handle error codes
    const errorCodes = data['error-codes'] || [];
    let errorMessage = 'Verification failed. Please try again.';
    
    if (errorCodes.includes('invalid-input-response')) {
      errorMessage = 'Invalid verification token. Please try again.';
    } else if (errorCodes.includes('invalid-input-secret')) {
      errorMessage = 'Verification configuration error.';
    } else if (errorCodes.includes('timeout-or-duplicate')) {
      errorMessage = 'Verification token expired. Please try again.';
    } else if (errorCodes.includes('missing-input-response')) {
      errorMessage = 'Verification token is missing. Please try again.';
    } else if (errorCodes.length > 0) {
      errorMessage = `Verification failed: ${errorCodes.join(', ')}`;
    }
    
    console.error('[API] Turnstile verification failed:', errorCodes);
    return { success: false, error: errorMessage };
  } catch (error: any) {
    console.error('[API] Verify Turnstile Error:', error);
    return { success: false, error: 'Failed to verify' };
  }
}

export async function POST(request: NextRequest) {
  try {
    const { token } = await request.json();

    const result = await verifyTurnstile(token);

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: 'Verification successful',
      });
    }

    return NextResponse.json(
      { success: false, error: result.error || 'Verification failed' },
      { status: 400 }
    );
  } catch (error: any) {
    console.error('[API] Verify Turnstile Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

