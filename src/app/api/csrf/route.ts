import { NextResponse } from 'next/server';
import { getOrCreateCSRFToken } from '@/lib/csrf';

export async function GET() {
  try {
    const token = await getOrCreateCSRFToken();
    return NextResponse.json({ token });
  } catch (error) {
    console.error('[API] CSRF token error:', error);
    return NextResponse.json(
      { error: 'Failed to generate CSRF token' },
      { status: 500 }
    );
  }
}
