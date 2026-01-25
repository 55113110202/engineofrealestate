import { NextRequest, NextResponse } from 'next/server';

interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
}

interface RateLimitEntry {
  count: number;
  resetTime: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetTime < now) {
      rateLimitStore.delete(key);
    }
  }
}, 60000);

export function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  const realIP = request.headers.get('x-real-ip');
  if (realIP) {
    return realIP;
  }
  return 'unknown';
}

export function checkRateLimit(
  key: string,
  config: RateLimitConfig
): { allowed: boolean; remaining: number; resetIn: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || entry.resetTime < now) {
    rateLimitStore.set(key, {
      count: 1,
      resetTime: now + config.windowMs,
    });
    return {
      allowed: true,
      remaining: config.maxRequests - 1,
      resetIn: config.windowMs,
    };
  }

  if (entry.count >= config.maxRequests) {
    return {
      allowed: false,
      remaining: 0,
      resetIn: entry.resetTime - now,
    };
  }

  entry.count++;
  return {
    allowed: true,
    remaining: config.maxRequests - entry.count,
    resetIn: entry.resetTime - now,
  };
}

export function rateLimitResponse(resetIn: number): NextResponse {
  return NextResponse.json(
    {
      success: false,
      error: 'Too many requests. Please try again later.',
    },
    {
      status: 429,
      headers: {
        'Retry-After': Math.ceil(resetIn / 1000).toString(),
      },
    }
  );
}

export const RATE_LIMITS = {
  OTP_SEND: { windowMs: 60 * 1000, maxRequests: 3 },
  OTP_VERIFY: { windowMs: 15 * 60 * 1000, maxRequests: 5 },
  UPLOAD: { windowMs: 60 * 1000, maxRequests: 20 },
  SUBMIT: { windowMs: 60 * 1000, maxRequests: 5 },
  GENERAL_API: { windowMs: 60 * 1000, maxRequests: 60 },
};

export function createRateLimitMiddleware(config: RateLimitConfig) {
  return function rateLimitMiddleware(
    request: NextRequest,
    keyPrefix: string = ''
  ): NextResponse | null {
    const ip = getClientIP(request);
    const key = `${keyPrefix}:${ip}`;
    const result = checkRateLimit(key, config);

    if (!result.allowed) {
      return rateLimitResponse(result.resetIn);
    }

    return null;
  };
}
