# Security Audit Report

**Date:** December 28, 2025  
**Project:** PE Realtors Frontend  
**Auditor:** AI Security Review  
**Severity Levels:** 🔴 Critical | 🟠 High | 🟡 Medium | 🟢 Low | ℹ️ Informational

---

## Executive Summary

This security audit identifies potential vulnerabilities and security concerns in the PE Realtors frontend codebase. The application is a Next.js-based real estate platform with Appwrite backend, multiple third-party integrations (Cloudinary, MSG91, Mistral AI), and user authentication via OTP.

**Overall Risk Level:** 🟢 Low (after remediation)

### Remediation Status

| Finding | Status | Notes |
|---------|--------|-------|
| SEC-001 | ✅ Fixed | Env var validation added |
| SEC-002 | ✅ Fixed | JWT auth with httpOnly cookies |
| SEC-003 | ✅ Fixed | Admin auth middleware added |
| SEC-004 | ✅ Fixed | DOMPurify sanitization |
| SEC-005 | ✅ Fixed | SVG sanitization added |
| SEC-006 | ✅ Fixed | Rate limiting implemented |
| SEC-007 | ✅ Fixed | CSRF protection added |
| SEC-008 | ✅ Fixed | Console logs sanitized |
| SEC-009 | ✅ Fixed | File validation added |
| SEC-010 | ⏭️ Skipped | Business decision |
| SEC-011 | ✅ Fixed | Hardcoded ID removed |
| SEC-012 | ✅ Fixed | Security headers added |
| SEC-013 | ✅ Fixed | Error messages secured |

---

## Critical Findings

### 🔴 SEC-001: Hardcoded Fallback Database/Collection IDs

**Location:** [src/lib/appwrite.ts](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/lib/appwrite.ts#L30-L37)

**Issue:** Database and collection IDs are hardcoded as fallbacks:
```typescript
export const DATABASE_ID = process.env.APPWRITE_DATABASE_ID || '6976581d000631f6e0ac';
export const COLLECTIONS = {
  OWNER_DETAILS: process.env.COLLECTION_OWNER_DETAILS || '697659d10da18a01d5e5',
  PROPERTY_LISTINGS: process.env.COLLECTION_PROPERTY_LISTINGS || '69765961dbf13d704ddc',
  // ...
};
```

**Risk:** If environment variables are not set, production database IDs are exposed in source code.

**Recommendation:** 
- Remove hardcoded fallbacks
- Throw runtime errors if required environment variables are missing
- Add validation on application startup

---

### 🔴 SEC-002: Weak Authentication - localStorage-Based Session Management

**Location:** [components/associate-login.tsx](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/components/associate-login.tsx#L90-L91)

**Issue:** Associate authentication relies solely on localStorage:
```typescript
localStorage.setItem('associate_logged_in', 'true');
localStorage.setItem('associate_mobile', mobile);
```

**Risk:** 
- No server-side session validation
- Easily bypassed by manually setting localStorage values
- No session expiration
- No protection against XSS-based session hijacking

**Recommendation:**
- Implement JWT-based authentication with httpOnly cookies
- Add server-side session validation on protected routes
- Implement session expiration and refresh tokens
- Use Appwrite's built-in authentication

---

### 🔴 SEC-003: Missing Authentication on Admin/Sensitive API Routes

**Location:** Multiple API routes

**Affected Files:**
- [src/app/api/regenerate-seo/route.ts](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/app/api/regenerate-seo/route.ts)
- [src/app/api/get-collection-schema/route.ts](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/app/api/get-collection-schema/route.ts)

**Issue:** Admin-level API routes have no authentication checks. Any user can:
- Regenerate SEO data for any property
- Access collection schema information

**Recommendation:**
- Implement authentication middleware for all admin routes
- Add role-based access control (RBAC)
- Validate user permissions before sensitive operations

---

## High Severity Findings

### 🟠 SEC-004: Unsanitized HTML Rendering (Potential XSS)

**Location:** [src/app/blog/[slug]/page.tsx](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/app/blog/[slug]/page.tsx#L182)

**Issue:** Blog content rendered without sanitization:
```tsx
<div dangerouslySetInnerHTML={{ __html: item }} />
```

**Note:** The `FormattedDescription` component properly uses DOMPurify, but blog content does not.

**Risk:** Cross-site scripting (XSS) attacks if blog content contains malicious scripts.

**Recommendation:**
- Sanitize all HTML content using DOMPurify before rendering
- Use the existing `FormattedDescription` component pattern consistently

---

### 🟠 SEC-005: SVG Injection via External File Loading

**Location:** [components/nri-glimmering-map.tsx](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/components/nri-glimmering-map.tsx#L14-L24)

**Issue:** SVG content fetched from public directory and rendered unsanitized:
```typescript
const response = await fetch(svgFile)
const svgText = await response.text()
setSvgContent(svgText)
// ...
dangerouslySetInnerHTML={{ __html: svgContent }}
```

**Risk:** If SVG files are compromised or contain malicious content, XSS is possible.

**Recommendation:**
- Sanitize SVG content before rendering
- Use a dedicated SVG sanitizer library
- Consider using inline SVG components instead

---

### 🟠 SEC-006: Missing Rate Limiting on Sensitive Endpoints

**Location:** Multiple API routes

**Affected Endpoints:**
- `/api/send-otp` - OTP sending
- `/api/verify-otp` - OTP verification
- `/api/submit-property` - Property submission
- `/api/upload-image` - Image upload

**Risk:**
- Brute force attacks on OTP verification
- SMS bombing attacks (cost and reputation damage)
- Denial of service through excessive API calls

**Recommendation:**
- Implement rate limiting using a middleware or service like Upstash Redis
- Add request throttling per IP/user
- Implement progressive delays for failed OTP attempts

---

### 🟠 SEC-007: No CSRF Protection

**Location:** All API routes

**Issue:** No CSRF tokens or protection mechanisms detected.

**Risk:** Cross-site request forgery attacks could submit forms on behalf of authenticated users.

**Recommendation:**
- Implement CSRF tokens for state-changing operations
- Use SameSite cookie attribute
- Validate Origin/Referer headers for sensitive endpoints

---

## Medium Severity Findings

### 🟡 SEC-008: Sensitive Data Exposure in Console Logs

**Location:** Multiple files

**Examples:**
- [src/app/api/send-otp/route.ts](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/app/api/send-otp/route.ts#L60-L61):
  ```typescript
  console.log('[API] Sending OTP for Indian number:', phoneNumber);
  ```
- [src/app/api/verify-otp/route.ts](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/app/api/verify-otp/route.ts#L111):
  ```typescript
  console.log(`[API] Updated existing owner: ${userId}`);
  ```

**Risk:** Sensitive data (phone numbers, user IDs) logged to server console, potentially exposed in logging services.

**Recommendation:**
- Remove or mask sensitive data in logs
- Use environment-based logging levels
- Implement structured logging with PII redaction

---

### 🟡 SEC-009: Missing Input Validation on File Uploads

**Location:** [src/app/api/upload-image/route.ts](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/app/api/upload-image/route.ts)

**Issue:** No validation of:
- File type (MIME type verification)
- File size limits
- File extension whitelist

**Current Code:**
```typescript
const file = formData.get('file') as File;
// Direct upload without validation
```

**Risk:**
- Malicious file uploads
- Storage abuse
- Potential server-side vulnerabilities

**Recommendation:**
```typescript
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

if (!ALLOWED_TYPES.includes(file.type)) {
  return NextResponse.json({ error: 'Invalid file type' }, { status: 400 });
}
if (file.size > MAX_SIZE) {
  return NextResponse.json({ error: 'File too large' }, { status: 400 });
}
```

---

### 🟡 SEC-010: International Numbers Bypass OTP Verification

**Location:** [src/app/api/send-otp/route.ts](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/app/api/send-otp/route.ts#L78-L87)

**Issue:** International phone numbers skip OTP verification entirely:
```typescript
} else {
  // For international numbers, return success without OTP
  console.log('[API] International number detected, skipping OTP:', phoneNumber);
  return NextResponse.json({
    success: true,
    requiresOTP: false,
  });
}
```

**Risk:** Authentication bypass for non-Indian phone numbers.

**Recommendation:**
- Implement alternative verification for international numbers (email, WhatsApp)
- Use a global OTP service that supports international numbers
- Add additional verification steps

---

### 🟡 SEC-011: Hardcoded Google Analytics ID

**Location:** [src/lib/analytics.ts](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/lib/analytics.ts#L3)

**Issue:**
```typescript
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-4N3FW2T3TX'
```

**Risk:** Low security impact, but indicates inconsistent environment configuration practices.

**Recommendation:** Remove hardcoded fallback values for all configuration.

---

### 🟡 SEC-012: Missing Security Headers

**Location:** [next.config.ts](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/next.config.ts)

**Issue:** Security headers not configured.

**Missing Headers:**
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security` (HSTS)
- `Content-Security-Policy` (CSP)

**Recommendation:**
```typescript
headers: async () => [
  {
    source: '/:path*',
    headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-XSS-Protection', value: '1; mode=block' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ],
  },
],
```

---

## Low Severity Findings

### 🟢 SEC-013: Verbose Error Messages in API Responses

**Location:** Multiple API routes

**Example:** [src/app/api/submit-property/route.ts](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/app/api/submit-property/route.ts#L808-L816):
```typescript
return NextResponse.json({
  success: false,
  error: errorMessage,
  details: errorMessage,
  code: errorCode,
  type: errorType,
}, { status: 500 });
```

**Risk:** Information disclosure to attackers.

**Recommendation:**
- Return generic error messages to clients
- Log detailed errors server-side
- Use error codes for debugging without exposing internals

---

### 🟢 SEC-014: No Content Security Policy (CSP)

**Location:** Application-wide

**Risk:** Increased XSS attack surface without CSP.

**Recommendation:** Implement a strict CSP header:
```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://api.mistral.ai https://*.appwrite.io;
```

---

## Informational Findings

### ℹ️ SEC-015: DOMPurify Properly Used in FormattedDescription

**Location:** [components/property/FormattedDescription.tsx](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/components/property/FormattedDescription.tsx#L18-L21)

**Status:** ✅ Good Practice

```typescript
const sanitized = DOMPurify.sanitize(content, {
  ALLOWED_TAGS: ['p', 'br', 'strong', 'em', ...],
  ALLOWED_ATTR: ['href', 'target', 'rel', 'class', 'style']
});
```

This component properly sanitizes HTML. Extend this pattern to all `dangerouslySetInnerHTML` usages.

---

### ℹ️ SEC-016: CAPTCHA/Turnstile Implementation Present

**Location:** 
- [components/turnstile.tsx](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/components/turnstile.tsx)
- [components/recaptcha.tsx](file:///c:/Users/dsmoh/OneDrive/Desktop/frontend/src/components/recaptcha.tsx)

**Status:** ✅ Good Practice

Bot protection is implemented but should be consistently applied to all public forms.

---

### ℹ️ SEC-017: Environment Variables Properly Used for Secrets

**Status:** ✅ Good Practice

Secrets are loaded from environment variables:
- `APPWRITE_API_KEY`
- `CLOUDINARY_API_SECRET`
- `MISTRAL_API_KEY`
- `PICA_SECRET_KEY`
- `TURNSTILE_SECRET_KEY`
- `RECAPTCHA_SECRET_KEY`

Ensure `.env` files are in `.gitignore` (verified: `.gitignore` exists).

---

## Remediation Priority Matrix

| Priority | Finding ID | Title | Effort |
|----------|------------|-------|--------|
| 1 | SEC-002 | Weak localStorage Authentication | High |
| 2 | SEC-003 | Missing API Authentication | Medium |
| 3 | SEC-006 | Missing Rate Limiting | Medium |
| 4 | SEC-004 | Blog XSS Vulnerability | Low |
| 5 | SEC-007 | No CSRF Protection | Medium |
| 6 | SEC-012 | Missing Security Headers | Low |
| 7 | SEC-001 | Hardcoded Database IDs | Low |
| 8 | SEC-009 | File Upload Validation | Low |
| 9 | SEC-010 | International OTP Bypass | Medium |
| 10 | SEC-008 | Console Logging PII | Low |

---

## Recommended Immediate Actions

1. **Implement proper authentication** for associate login using Appwrite Auth or JWT
2. **Add authentication middleware** to all admin/sensitive API routes
3. **Implement rate limiting** on OTP and upload endpoints
4. **Add security headers** in next.config.ts
5. **Sanitize all HTML content** before using `dangerouslySetInnerHTML`
6. **Add file upload validation** (type, size, extension)
7. **Remove hardcoded fallback values** for database IDs

---

## Compliance Considerations

- **GDPR:** Review data handling for EU users (PII logging, data retention)
- **PCI DSS:** N/A (no direct payment processing detected)
- **OWASP Top 10:** Address XSS (A7), Broken Authentication (A1), Security Misconfiguration (A5)

---

---

## New Environment Variables Required

Add these to your `.env` file:

```bash
# JWT Authentication (REQUIRED)
JWT_SECRET=your-secure-random-string-at-least-32-chars

# Admin Access (comma-separated mobile numbers)
ADMIN_MOBILE_NUMBERS=9876543210,9876543211

# Existing variables (now required, no fallbacks)
APPWRITE_DATABASE_ID=your-database-id
COLLECTION_OWNER_DETAILS=your-collection-id
COLLECTION_PROPERTY_LISTINGS=your-collection-id
COLLECTION_PRIVATE_ADDRESS=your-collection-id
COLLECTION_PROPERTY_SEO=your-collection-id
COLLECTION_SERVICE_SEEKER=your-collection-id

# Google Analytics (optional, but no fallback)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

---

## New Security Files Created

| File | Purpose |
|------|---------|
| `src/lib/auth.ts` | JWT session management with httpOnly cookies |
| `src/lib/rate-limit.ts` | In-memory rate limiting |
| `src/lib/csrf.ts` | CSRF token generation and validation |
| `src/lib/security.ts` | Security utilities and middleware |
| `src/app/api/auth/login/route.ts` | Secure login endpoint |
| `src/app/api/auth/logout/route.ts` | Logout endpoint |
| `src/app/api/auth/session/route.ts` | Session check endpoint |
| `src/app/api/csrf/route.ts` | CSRF token endpoint |
| `hooks/useCSRF.ts` | Client-side CSRF hook |

---

*This report is generated based on static code analysis. A comprehensive security audit should include dynamic testing, penetration testing, and infrastructure review.*
