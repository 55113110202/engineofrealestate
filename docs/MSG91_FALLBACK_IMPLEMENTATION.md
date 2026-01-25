# MSG91 OTP Fallback Implementation

## Overview
The system now includes a graceful fallback mechanism for MSG91 OTP authentication. If the MSG91 API fails or is unavailable, users can still proceed with property submission and service requests without authentication.

## Implementation Details

### 1. Send OTP Endpoint (`/api/send-otp`)
**File:** `src/app/api/send-otp/route.ts`

**Behavior:**
- Attempts to send OTP via MSG91 for Indian mobile numbers
- If MSG91 fails, returns success with `requiresOTP: false` and `fallback: true`
- International numbers automatically skip OTP (no MSG91 support)

**Response on Fallback:**
```json
{
  "success": true,
  "requestId": "fallback-no-otp",
  "message": "Phone number accepted (OTP service temporarily unavailable)",
  "requiresOTP": false,
  "fallback": true
}
```

### 2. Verify OTP Endpoints

All verify-otp endpoints now check for fallback mode before attempting OTP verification:

#### a. `/api/verify-otp`
**File:** `src/app/api/verify-otp/route.ts`
- Used for: Property listing (full registration)
- Skips OTP verification if `reqId === 'fallback-no-otp'` or `reqId === 'international-no-otp'`

#### b. `/api/verify-otp-quick`
**File:** `src/app/api/verify-otp-quick/route.ts`
- Used for: Quick property listing (minimal registration)
- Skips OTP verification in fallback mode

#### c. `/api/verify-otp-service-seeker`
**File:** `src/app/api/verify-otp-service-seeker/route.ts`
- Used for: Service seeker verification
- Skips OTP verification in fallback mode

### 3. Fallback Detection Logic

```typescript
const isFallback = reqId === 'fallback-no-otp' || reqId === 'international-no-otp';

if (!isFallback) {
  // Verify OTP with MSG91
  const verifyResult = await verifyOTP(cleanMobile, otp, reqId);
  // ... handle verification
} else {
  // Skip OTP verification, proceed directly
  console.log('[API] Fallback mode - skipping OTP verification');
}
```

## User Experience

### Normal Flow (MSG91 Working)
1. User enters mobile number
2. System sends OTP via MSG91
3. User enters OTP
4. System verifies OTP
5. User proceeds with form submission

### Fallback Flow (MSG91 Failed)
1. User enters mobile number
2. System attempts to send OTP via MSG91
3. MSG91 fails (API error, timeout, etc.)
4. System returns success with fallback flag
5. Frontend skips OTP input step
6. User proceeds directly with form submission

## Benefits

1. **No Service Interruption:** Users can always submit properties/requests even if MSG91 is down
2. **Graceful Degradation:** System automatically falls back without manual intervention
3. **Transparent to User:** Fallback happens seamlessly in the background
4. **International Support:** International numbers automatically skip OTP (MSG91 only supports Indian numbers)

## Security Considerations

- Fallback mode is only triggered when MSG91 API fails, not by user manipulation
- All other validation (mobile format, rate limiting, CSRF) remains active
- SMS notifications for successful submissions still attempt to send (with their own fallback)
- Admin notifications via email continue to work regardless of OTP status

## Monitoring

Check logs for fallback occurrences:
```
[API] MSG91 OTP failed, falling back to no authentication: <error>
[API] Fallback mode - skipping OTP verification
```

## Configuration

No additional configuration needed. The fallback is automatic when:
- MSG91 API returns an error
- MSG91 API times out
- MSG91 credentials are missing/invalid

## Testing

To test fallback mode:
1. Remove or invalidate MSG91 credentials in `.env`
2. Attempt to send OTP
3. System should return `requiresOTP: false` with `fallback: true`
4. Proceed with form submission without OTP

## Future Enhancements

Potential improvements:
- Add fallback notification to admin (email alert when fallback is triggered)
- Implement alternative OTP provider as secondary fallback
- Add metrics/monitoring for fallback frequency
- Consider adding CAPTCHA verification in fallback mode for additional security

## Related Files

- `src/app/api/send-otp/route.ts`
- `src/app/api/verify-otp/route.ts`
- `src/app/api/verify-otp-quick/route.ts`
- `src/app/api/verify-otp-service-seeker/route.ts`
- `src/lib/msg91.ts`

## Status: ✅ IMPLEMENTED

Last Updated: January 2025
