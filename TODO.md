# Appwrite Configuration Update - TODO

## Tasks:
- [x] Update `src/lib/appwrite.ts` - Change fallback values to new IDs ✅
- [x] Create `.env` file - With all new Appwrite credentials ✅
- [x] Update `src/app/api/get-collection-schema/route.ts` - Update fallback values ✅
- [x] Update `docs/DEPLOYMENT_TROUBLESHOOTING.md` - No changes needed (uses placeholders)
- [x] Update `docs/SECURITY_AUDIT_28122025.md` - Update example database ID ✅
- [x] Update `docs/SECURITY_AUDIT_2812.md` - Update collection IDs ✅
- [x] Update Pica Email recipient to mohands.blr@gmail.com ✅
- [x] Simplify Google Rating to hardcoded values ✅
- [x] Remove git references (.git folder) ✅
- [x] Add MSG91 OTP fallback mechanism ✅

## New Configuration:
- **Endpoint:** `https://fra.cloud.appwrite.io/v1`
- **Project ID:** `697657fc0030bd97785c`
- **Database ID:** `6976581d000631f6e0ac`
- **Database Name:** `make-my-shelters`

## Collections:
| Collection | ID |
|------------|-----|
| property_listings | `69765961dbf13d704ddc` |
| owner_details | `697659d10da18a01d5e5` |
| private_address | `697659d3b1e8668fdbdd` |
| property_seo | `697659d54f7cf9ed32ed` |
| service_seeker | `69765efc05b594b8a0f8` |

## Recent Updates:

### MSG91 OTP Fallback Mechanism ✅
- Updated `src/app/api/send-otp/route.ts` - Falls back to no authentication if MSG91 fails
- Updated `src/app/api/verify-otp/route.ts` - Skips OTP verification in fallback mode
- Updated `src/app/api/verify-otp-quick/route.ts` - Skips OTP verification in fallback mode
- Updated `src/app/api/verify-otp-service-seeker/route.ts` - Skips OTP verification in fallback mode

**Behavior:** If MSG91 API fails to send OTP, the system gracefully proceeds without authentication, allowing users to submit properties and seek services without interruption.

## Status: COMPLETE ✅
