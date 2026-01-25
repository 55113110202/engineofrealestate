import { NextResponse } from 'next/server';
import { getSessionFromCookie } from '@/lib/auth';

export async function GET() {
  try {
    const session = await getSessionFromCookie();

    if (!session) {
      return NextResponse.json({
        authenticated: false,
        mobile: null,
      });
    }

    return NextResponse.json({
      authenticated: true,
      mobile: session.mobile,
    });
  } catch (error) {
    console.error('[API] Session check error:', error);
    return NextResponse.json({
      authenticated: false,
      mobile: null,
    });
  }
}
