import { NextRequest, NextResponse } from 'next/server';
import { isAuthenticated, getSessionFromRequest } from './auth';
import { checkRateLimit, rateLimitResponse, RATE_LIMITS, getClientIP } from './rate-limit';

export function requireAuth(request: NextRequest): NextResponse | null {
  if (!isAuthenticated(request)) {
    return NextResponse.json(
      { success: false, error: 'Authentication required' },
      { status: 401 }
    );
  }
  return null;
}

export function requireAdminAuth(request: NextRequest): NextResponse | null {
  const session = getSessionFromRequest(request);
  
  if (!session) {
    return NextResponse.json(
      { success: false, error: 'Authentication required' },
      { status: 401 }
    );
  }

  const adminMobiles = (process.env.ADMIN_MOBILE_NUMBERS || '').split(',').map(m => m.trim());
  
  if (!adminMobiles.includes(session.mobile)) {
    return NextResponse.json(
      { success: false, error: 'Admin access required' },
      { status: 403 }
    );
  }

  return null;
}

export function applyRateLimit(
  request: NextRequest,
  limitType: keyof typeof RATE_LIMITS,
  keyPrefix?: string
): NextResponse | null {
  const ip = getClientIP(request);
  const key = `${keyPrefix || limitType}:${ip}`;
  const config = RATE_LIMITS[limitType];
  const result = checkRateLimit(key, config);

  if (!result.allowed) {
    return rateLimitResponse(result.resetIn);
  }

  return null;
}

export function sanitizeErrorForClient(error: Error | unknown): string {
  if (process.env.NODE_ENV === 'development') {
    return error instanceof Error ? error.message : 'Unknown error';
  }
  return 'An error occurred. Please try again later.';
}

export function createSecureErrorResponse(
  error: unknown,
  statusCode: number = 500
): NextResponse {
  const message = sanitizeErrorForClient(error);
  
  if (error instanceof Error) {
    console.error('[API Error]', {
      message: error.message,
      stack: error.stack,
      timestamp: new Date().toISOString(),
    });
  }

  return NextResponse.json(
    { success: false, error: message },
    { status: statusCode }
  );
}

export function logSecurely(level: 'info' | 'warn' | 'error', message: string, data?: Record<string, unknown>): void {
  const sanitizedData = data ? sanitizeLogData(data) : undefined;
  
  const logEntry = {
    level,
    message,
    data: sanitizedData,
    timestamp: new Date().toISOString(),
  };

  switch (level) {
    case 'error':
      console.error(JSON.stringify(logEntry));
      break;
    case 'warn':
      console.warn(JSON.stringify(logEntry));
      break;
    default:
      console.log(JSON.stringify(logEntry));
  }
}

function sanitizeLogData(data: Record<string, unknown>): Record<string, unknown> {
  const sensitiveKeys = ['mobile', 'phone', 'email', 'password', 'otp', 'token', 'secret', 'key', 'api_key'];
  const sanitized: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(data)) {
    const lowerKey = key.toLowerCase();
    const isSensitive = sensitiveKeys.some(sk => lowerKey.includes(sk));

    if (isSensitive && typeof value === 'string') {
      sanitized[key] = maskValue(value);
    } else if (typeof value === 'object' && value !== null) {
      sanitized[key] = sanitizeLogData(value as Record<string, unknown>);
    } else {
      sanitized[key] = value;
    }
  }

  return sanitized;
}

function maskValue(value: string): string {
  if (value.length <= 4) return '****';
  return value.substring(0, 2) + '****' + value.substring(value.length - 2);
}
