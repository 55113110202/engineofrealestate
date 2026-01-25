# Input Validation Implementation Guide

## Overview

This guide provides step-by-step instructions to implement input validation across all API routes using Zod schemas. This addresses **Critical Issue 1.2: Unvalidated User Input**.

---

## What Changed

### Before (Vulnerable)
```typescript
const { name, mobile, email } = await request.json();

if (!name || !mobile) {
  return NextResponse.json(
    { success: false, error: 'Name and mobile number are required' },
    { status: 400 }
  );
}

// ❌ No max length check
// ❌ No format validation  
// ❌ No type safety
const cleanMobile = mobile.replace(/\D/g, '');
```

### After (Secure)
```typescript
import { z } from 'zod';
import { SendOTPSchema, handleValidationError } from '@/lib/validation';

const body = await request.json();

try {
  const validatedData = await SendOTPSchema.parseAsync(body);
} catch (error) {
  if (error instanceof z.ZodError) {
    const errors = handleValidationError(error);
    return NextResponse.json(
      { success: false, error: 'Validation failed', details: errors },
      { status: 400 }
    );
  }
}

// ✅ Type-safe: mobile is guaranteed to be sanitized
const { name, mobile: cleanMobile, email } = validatedData;
```

---

## Schemas Available

All schemas defined in `src/lib/validation.ts`:

### 1. **VerifyOTPSchema** - Verify OTP endpoint
```typescript
VerifyOTPSchema.parse({
  name: "John Doe",              // 3-100 chars, letters/spaces only
  mobile: "9876543210",          // Valid Indian format
  email: "john@example.com",     // Optional, valid email
  shortDescription: "text",      // 5-500 chars
  fullAddress: "123 Main St",    // 5-500 chars
  pincode: "560001",             // 5-10 digits
  googleLocation: "coordinates", // Optional
  otp: "123456",                 // Exactly 6 digits
  reqId: "request-id",           // 1-100 chars
  userType: "owner"              // enum: owner|seeker|services
})
```

### 2. **SendOTPSchema** - Send OTP endpoint
```typescript
SendOTPSchema.parse({
  name: "John Doe",              // 3-100 chars, letters/spaces only
  mobile: "9876543210",          // Valid format
  email: "john@example.com"      // Optional, valid email
})
```

### 3. **LoginSchema** - Login endpoint
```typescript
LoginSchema.parse({
  mobile: "9876543210",          // Valid Indian format
  verified: true                 // Must be true
})
```

### 4. **SubmitPropertySchema** - Property submission
```typescript
SubmitPropertySchema.parse({
  ownerId: "owner_123",
  category: "residential",       // enum: residential|commercial|land
  propertyType: "apartment",
  transactionType: "sale",       // enum: sale|rent|lease
  bedrooms: 3,                   // 0-20
  bathrooms: 2,
  area: "1500 sqft",
  price: 5000000,                // Positive number
  description: "Beautiful apt",  // 10-2000 chars
  city: "Bangalore",
  state: "Karnataka",
  latitude: 12.9716,             // -90 to 90
  longitude: 77.5946             // -180 to 180
})
```

### 5. **ServiceSeekerSchema** - Service request
```typescript
ServiceSeekerSchema.parse({
  name: "John Doe",
  mobile: "9876543210",
  email: "john@example.com",     // Optional
  serviceType: "consultation",   // 2-100 chars
  message: "I need help",        // 10-1000 chars
  pincode: "560001"              // Optional
})
```

---

## Implementation Steps for Each Route

### Template for All API Routes

```typescript
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { applyRateLimit, createSecureErrorResponse } from '@/lib/security';
import { YourSchema, handleValidationError } from '@/lib/validation';

export async function POST(request: NextRequest) {
  // 1. Apply rate limiting
  const rateLimitError = applyRateLimit(request, 'OPERATION_TYPE', 'route-name');
  if (rateLimitError) return rateLimitError;

  try {
    // 2. Parse JSON body
    const body = await request.json();

    // 3. Validate against schema
    let validatedData;
    try {
      validatedData = await YourSchema.parseAsync(body);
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

    // 4. Extract validated data (now type-safe)
    const { field1, field2, field3 } = validatedData;

    // 5. Perform business logic
    // ... your code ...

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    console.error('[API] Route Error:', error);
    return createSecureErrorResponse(error, 500);
  }
}
```

---

## Routes Completed

✅ Fixed:
- `src/app/api/verify-otp/route.ts` - VerifyOTPSchema
- `src/app/api/send-otp/route.ts` - SendOTPSchema

---

## Routes Remaining (Priority Order)

### Priority 1 (Critical) - Do Today
- [ ] `src/app/api/auth/login/route.ts` - LoginSchema
- [ ] `src/app/api/submit-property/route.ts` - SubmitPropertySchema

### Priority 2 (High) - This Week
- [ ] `src/app/api/service-seeker/route.ts` - ServiceSeekerSchema
- [ ] `src/app/api/verify-otp-quick/route.ts` - VerifyOTPSchema
- [ ] `src/app/api/verify-otp-service-seeker/route.ts` - Custom schema needed

### Priority 3 (Medium) - This Month
- [ ] `src/app/api/upload-image/route.ts` - Create schema
- [ ] `src/app/api/get-properties/route.ts` - Create schema (GET validation)
- [ ] `src/app/api/search-properties/route.ts` - Create schema (search params)

### Priority 4 (Low)
- [ ] `src/app/api/create-customer-associate/route.ts`
- [ ] All other API routes

---

## Quick Copy-Paste: Fix Login Route

**File:** `src/app/api/auth/login/route.ts`

```typescript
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
```

---

## Testing Validation

### Test Valid Input
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","mobile":"9876543210"}'
```

**Expected Response:**
```json
{
  "success": true,
  "requestId": "...",
  "message": "OTP sent successfully"
}
```

### Test Invalid Input - Too Short Name
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{"name":"Jo","mobile":"9876543210"}'
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "name": "Name must be at least 3 characters"
  }
}
```

### Test Invalid Input - Invalid Email
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","mobile":"9876543210","email":"invalid-email"}'
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "email": "Invalid email address"
  }
}
```

### Test Invalid Input - Invalid Mobile
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","mobile":"123"}'
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "mobile": "Invalid mobile number format"
  }
}
```

### Test XSS Payload (Blocked)
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{"name":"<script>alert(1)</script>","mobile":"9876543210"}'
```

**Expected Response:**
```json
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "name": "Name can only contain letters, spaces, hyphens, and apostrophes"
  }
}
```

---

## Custom Schemas

For routes not covered, create custom schemas in `src/lib/validation.ts`:

```typescript
// Example: For a new endpoint
export const YourCustomSchema = z.object({
  field1: z
    .string()
    .min(1, 'Field is required')
    .max(100, 'Field too long'),
  
  field2: z
    .number()
    .positive('Must be positive')
    .optional(),
  
  field3: z
    .enum(['option1', 'option2'], {
      errorMap: () => ({ message: 'Invalid option' }),
    }),
});

export type YourCustomInput = z.infer<typeof YourCustomSchema>;
```

---

## Benefits

✅ **Type Safety** - TypeScript knows exact types after validation  
✅ **XSS Protection** - Regex patterns block dangerous characters  
✅ **NoSQL Injection Prevention** - String validation prevents query injection  
✅ **Data Integrity** - Length/format constraints ensure data quality  
✅ **Clear Error Messages** - Users know exactly what went wrong  
✅ **Consistency** - All routes follow same validation pattern  
✅ **Maintainability** - Schemas centralized in one file  

---

## Common Patterns

### Email Validation
```typescript
email: z.string().email('Invalid email').optional(),
```

### Phone Numbers
```typescript
mobile: z.string().regex(/^[6-9]\d{9}$/, 'Invalid mobile number'),
```

### Numbers with Range
```typescript
age: z.number().int().min(18).max(100),
```

### Enum Fields
```typescript
status: z.enum(['active', 'inactive', 'pending']),
```

### Optional with Transform
```typescript
description: z.string().optional().transform(v => v?.trim() || undefined),
```

### Conditional Fields
```typescript
email: z.string().email().optional().or(z.literal('')),
```

---

## Troubleshooting

### Schema Validation Fails
Check that field names in Zod schema match request JSON exactly (case-sensitive).

### Type Errors After Parsing
Ensure you use `z.infer<typeof Schema>` to get TypeScript types:
```typescript
type MyInput = z.infer<typeof MySchema>;
const data: MyInput = await MySchema.parseAsync(body);
```

### Custom Error Messages Not Showing
Use `errorMap` in Zod:
```typescript
userType: z.enum(['owner', 'seeker'], {
  errorMap: () => ({ message: 'Must be owner or seeker' }),
})
```

---

## References

- Zod Documentation: https://zod.dev
- Fixed Routes: `src/app/api/verify-otp/route.ts`, `src/app/api/send-otp/route.ts`
- Validation Schemas: `src/lib/validation.ts`
- Security Audit: `SECURITY_AUDIT_2812.md` (Issue 1.2)

