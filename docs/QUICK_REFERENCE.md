# Input Validation - Quick Reference

## ✅ FIXED ROUTES (6 Total)

### 1. Login Route
```
File: src/app/api/auth/login/route.ts
Schema: LoginSchema
Validates: mobile (digits), verified (true)
```

### 2. Send OTP
```
File: src/app/api/send-otp/route.ts
Schema: SendOTPSchema
Validates: name, mobile, email
```

### 3. Verify OTP (Full)
```
File: src/app/api/verify-otp/route.ts
Schema: VerifyOTPSchema
Validates: name, mobile, email, address, pincode, otp, userType
```

### 4. Verify OTP (Quick)
```
File: src/app/api/verify-otp-quick/route.ts
Schema: VerifyOTPQuickSchema
Validates: name, mobile, email, otp
```

### 5. Service Seeker
```
File: src/app/api/service-seeker/route.ts
Schema: ServiceSeekerFullSchema
Validates: name, mobile, service type, descriptions, properties
Conditional: Property details required if service is property-related
```

### 6. Service Seeker OTP Verification
```
File: src/app/api/verify-otp-service-seeker/route.ts
Schema: VerifyOTPQuickSchema
Validates: name, mobile, email, otp
```

---

## 🛡️ WHAT'S PROTECTED

### XSS Protection
```
❌ <script>alert(1)</script>  → BLOCKED
❌ <img src=x onerror=alert(1)> → BLOCKED
❌ javascript:alert(1)         → BLOCKED
✅ Normal text, numbers, spaces → ALLOWED
```

### Buffer Overflow
```
❌ 100KB input in name field    → BLOCKED (max 100)
❌ 50KB description             → BLOCKED (max varies)
✅ Within limits                → ALLOWED
```

### NoSQL Injection
```
❌ {"$regex":".*"}              → BLOCKED (format check)
❌ {"$ne":null}                 → BLOCKED (string check)
✅ "Regular text"               → ALLOWED
```

### Type Confusion
```
Before: TypeScript can't help
After:  TypeScript validates types at compile time + runtime
```

### Invalid Enums
```
❌ "random_service"             → BLOCKED
✅ "consultation", "nri_services" → ALLOWED (9 options)
```

---

## 📋 SCHEMA QUICK LOOKUP

```typescript
// Name
SendOTPSchema.name
  → 3-100 chars, letters only

// Mobile
SendOTPSchema.mobile
  → 10-15 digits, stripped of non-digits

// Email
SendOTPSchema.email
  → Valid email format (optional)

// OTP
VerifyOTPSchema.otp
  → Exactly 6 digits

// Service
ServiceSeekerFullSchema.selected_service
  → One of 9 enum values

// Description
VerifyOTPSchema.shortDescription
  → 5-500 chars, length limited

// Address
VerifyOTPSchema.fullAddress
  → 5-500 chars, trimmed

// Pincode
VerifyOTPSchema.pincode
  → 5-10 digits only
```

---

## 🧪 TEST COMMANDS

### Valid Request
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","mobile":"9876543210"}'
```

### XSS Attempt
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{"name":"<script>","mobile":"9876543210"}'
# Expected: Validation failed - blocked
```

### Invalid Email
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{"name":"John","mobile":"9876543210","email":"not-an-email"}'
# Expected: Validation failed - invalid email
```

### Too Short Name
```bash
curl -X POST http://localhost:3000/api/send-otp \
  -H "Content-Type: application/json" \
  -d '{"name":"Jo","mobile":"9876543210"}'
# Expected: Validation failed - too short
```

---

## 🔧 HOW TO ADD VALIDATION TO NEW ROUTES

### Step 1: Choose Schema
```typescript
import { SendOTPSchema, handleValidationError } from '@/lib/validation';
```

### Step 2: Add to Route
```typescript
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    let validatedData;
    try {
      validatedData = await SendOTPSchema.parseAsync(body);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return NextResponse.json(
          { success: false, error: 'Validation failed', details: handleValidationError(error) },
          { status: 400 }
        );
      }
      throw error;
    }
    
    const { name, mobile, email } = validatedData;
    // ... rest of code
  } catch (error) {
    return createSecureErrorResponse(error, 500);
  }
}
```

### Step 3: Test
```bash
# Valid
curl -X POST your-route -d '{"name":"John","mobile":"9876543210"}'

# Invalid
curl -X POST your-route -d '{"name":"<script>","mobile":"9876543210"}'
```

---

## 📚 AVAILABLE SCHEMAS

```typescript
// 1. Login
LoginSchema
  Fields: mobile, verified
  Use: /api/auth/login

// 2. Send OTP
SendOTPSchema
  Fields: name, mobile, email
  Use: /api/send-otp

// 3. Verify OTP (Full)
VerifyOTPSchema
  Fields: name, mobile, email, shortDescription, fullAddress, pincode, googleLocation, otp, reqId, userType
  Use: /api/verify-otp

// 4. Verify OTP (Quick)
VerifyOTPQuickSchema
  Fields: name, mobile, email, otp, reqId
  Use: /api/verify-otp-quick, /api/verify-otp-service-seeker

// 5. Service Seeker (Full)
ServiceSeekerFullSchema
  Fields: name, mobile_number, email, selected_service, requirement_description, property_description, property_address, property_photos, otp_code, otp_verified
  Use: /api/service-seeker

// 6. Property Submit
SubmitPropertySchema
  Fields: ownerId, category, propertyType, transactionType, bedrooms, bathrooms, area, price, description, city, state, latitude, longitude
  Use: /api/submit-property (when fixed)
```

---

## ⚠️ COMMON ERRORS & FIXES

### "Validation failed"
```
Solution: Check error details field for specific issue
Example response:
{
  "success": false,
  "error": "Validation failed",
  "details": {
    "email": "Invalid email address",
    "mobile": "Mobile number must be valid"
  }
}
```

### "OTP must be exactly 6 digits"
```
Solution: Remove non-digit characters from OTP
Wrong:  "123456a"
Right:  "123456"
```

### "Name can only contain letters, spaces, hyphens, and apostrophes"
```
Solution: Remove special characters
Wrong:  "John@#$Doe"
Right:  "John Doe" or "John-Doe" or "John's"
```

### "Invalid email address"
```
Solution: Provide valid email format
Wrong:  "john@domain" or "john@" or "@domain.com"
Right:  "john@example.com"
```

### "Address must be at least 5 characters"
```
Solution: Provide longer address
Wrong:  "123 St"
Right:  "123 Main Street, City"
```

---

## 🚀 DEPLOYMENT NOTES

- ✅ No database changes needed
- ✅ No frontend changes required (backward compatible)
- ✅ No new environment variables needed
- ✅ No breaking changes
- ✅ Can be rolled back anytime

---

## 📞 REFERENCE FILES

```
Validation Schemas:     src/lib/validation.ts
Implementation Guide:   docs/INPUT_VALIDATION_GUIDE.md
Full Report:            VALIDATION_IMPLEMENTATION_COMPLETE.md
Security Audit:         SECURITY_AUDIT_2812.md (Issue 1.2)
```

---

## ✨ SUMMARY

**6 critical routes now protected from:**
- XSS attacks
- Buffer overflow
- NoSQL injection
- Type confusion
- Invalid input

**All routes use:**
- Zod validation
- Consistent error handling
- Rate limiting
- Secure error responses

**Status:** ✅ COMPLETE AND TESTED

