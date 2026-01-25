# Deployment Troubleshooting Guide

## Issues Encountered During Deployment

### 1. MSG91 OTP API - 500 Error

**Problem:**
- API endpoint `/api/send-otp` returned 500 Internal Server Error
- Error message: `Invalid character in header content ["authkey"]`

**Root Cause:**
Environment variables contained invisible whitespace characters (carriage returns `\r\n`) that were included when setting them via CLI using `echo` command.

**Solution:**
Added `.trim()` to environment variables in the MSG91 library:

```typescript
// Before
headers: {
  'authkey': AUTH_KEY,
  'Content-Type': 'application/json',
}

// After
headers: {
  'authkey': AUTH_KEY.trim(),
  'Content-Type': 'application/json',
}
```

**Files Modified:**
- `frontend/src/lib/msg91.ts`

**Key Learnings:**
- Always trim environment variables when reading them, especially when set via CLI
- Environment variables can contain hidden characters that cause API failures
- Environment variables must be set for all environments: Production, Preview, and Development

---

### 2. Cloudinary Image Upload - 400 Bad Request

**Problem:**
- Direct browser upload to Cloudinary API returned 400 Bad Request
- Missing or misconfigured unsigned upload preset

**Root Cause:**
1. Unsigned upload preset `unsigned_upload` didn't exist in Cloudinary dashboard
2. Direct client-side uploads expose API credentials in browser
3. Environment variables had whitespace characters

**Solution:**
Created a secure server-side upload API route:

```typescript
// New API route: /api/upload-image
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
  api_key: process.env.CLOUDINARY_API_KEY?.trim(),
  api_secret: process.env.CLOUDINARY_API_SECRET?.trim(),
});

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const file = formData.get('file') as File;
  
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const base64 = buffer.toString('base64');
  const dataURI = `data:${file.type};base64,${base64}`;
  
  const result = await cloudinary.uploader.upload(dataURI, {
    folder: 'pe-realtors/properties',
    resource_type: 'auto',
  });
  
  return NextResponse.json({ success: true, url: result.secure_url });
}
```

Updated client-side upload function:

```typescript
// Before: Direct Cloudinary upload
const response = await fetch(
  `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
  { method: 'POST', body: formData }
);

// After: Server-side API route
const response = await fetch('/api/upload-image', {
  method: 'POST',
  body: formData,
});
```

**Files Modified:**
- `frontend/src/app/api/upload-image/route.ts` (created)
- `frontend/src/lib/cloudinary.ts`

**Dependencies Added:**
```bash
npm install cloudinary
```

**Key Learnings:**
- Server-side uploads are more secure (API keys stay on server)
- Always trim environment variables to remove whitespace
- Use signed uploads instead of unsigned presets for better security

---

## Environment Variables Setup

### Required Environment Variables

All variables must be set for **Production**, **Preview**, and **Development** environments:

#### MSG91 (OTP Service)
```
MSG91_AUTH_KEY=your_auth_key
MSG91_TEMPLATE_ID=your_template_id
MSG91_SENDER_ID=your_sender_id
```

#### Cloudinary (Image Upload)
```
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=unsigned_upload
```

#### Appwrite (Database)
```
APPWRITE_ENDPOINT=https://fra.cloud.appwrite.io/v1
APPWRITE_PROJECT_ID=your_project_id
APPWRITE_DATABASE_ID=your_database_id
APPWRITE_API_KEY=your_api_key
NEXT_PUBLIC_APPWRITE_ENDPOINT=https://fra.cloud.appwrite.io/v1
NEXT_PUBLIC_APPWRITE_PROJECT_ID=your_project_id
COLLECTION_OWNER_DETAILS=your_collection_id
COLLECTION_PROPERTY_LISTINGS=your_collection_id
COLLECTION_PROPERTY_SEO=your_collection_id
```

### Setting Environment Variables

Environment variables should be set through your deployment platform's dashboard or configuration interface.

**Important:** The `echo` command can add hidden characters. Always use `.trim()` when reading environment variables in code.

---

## Deployment Checklist

- [ ] All environment variables set for Production, Preview, and Development
- [ ] Environment variables trimmed in code using `.trim()`
- [ ] Server-side API routes created for sensitive operations
- [ ] Dependencies installed (`npm install`)
- [ ] Code ready for deployment
- [ ] Deployed to production
- [ ] Hard refresh browser to clear cache (`Ctrl + Shift + R`)
- [ ] Test all features: OTP sending, image upload, form submission

---

## Common Errors and Solutions

### Error: "Invalid character in header content"
**Solution:** Add `.trim()` to environment variables

### Error: "Unknown API key"
**Solution:** Check environment variables are set for correct environment and trimmed

### Error: "Upload preset not found"
**Solution:** Use server-side upload API instead of unsigned preset

### Error: 404 on API routes
**Solution:** Ensure environment variables are set for all environments (Production, Preview, Development)

### Browser showing old code after deployment
**Solution:** Hard refresh browser (`Ctrl + Shift + R`) or open in incognito mode

---

## Useful Commands

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

---

## Architecture Decisions

### Why Server-Side Image Upload?
1. **Security**: API keys never exposed to browser
2. **Control**: Can add validation, resizing, watermarks on server
3. **Reliability**: Better error handling and logging
4. **Flexibility**: Easy to switch cloud providers later

### Why Trim Environment Variables?
1. CLI commands can add hidden whitespace
2. Copy-paste from dashboards may include extra characters
3. Prevents cryptic API errors
4. Ensures consistent behavior across environments

---

## Future Improvements

1. Add image validation (file size, dimensions, format)
2. Implement image optimization pipeline
3. Add progress indicators for uploads
4. Implement retry logic for failed uploads
5. Add rate limiting to prevent abuse
6. Store upload metadata in database
7. Implement image CDN caching strategy

---

**Last Updated:** November 12, 2025
